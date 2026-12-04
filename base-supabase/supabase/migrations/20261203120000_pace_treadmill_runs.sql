-- =============================================================================
-- Corrida na esteira
-- -----------------------------------------------------------------------------
-- place = 'street' (rua, com GPS) ou 'treadmill' (esteira).
-- - Esteira com relógio (app Saúde, treino indoor): o relógio mede a
--   distância, então vale como qualquer corrida do relógio (pontos cheios).
-- - Esteira só com o iPhone: o celular estima a distância pelos passos
--   (estimated_m) e o atleta confirma o número do painel da esteira. Vale
--   METADE dos pontos e não pode passar de 30% acima da estimativa dos passos
--   (nem do ritmo humano de sempre). Foto do painel (proof_path) = selo
--   "Comprovada", visível para todo mundo.
-- A equipe e o feed recebem "place" e "proof" para mostrar os selos.
-- =============================================================================

alter table public.runs
  add column if not exists place text not null default 'street',
  add column if not exists estimated_m numeric,
  add column if not exists proof_path text;

alter table public.runs drop constraint if exists runs_place_check;
alter table public.runs add constraint runs_place_check
  check (place in ('street', 'treadmill'));
alter table public.runs drop constraint if exists runs_estimated_m_check;
alter table public.runs add constraint runs_estimated_m_check
  check (estimated_m is null or (estimated_m >= 0 and estimated_m < 200000));
alter table public.runs drop constraint if exists runs_proof_path_check;
alter table public.runs add constraint runs_proof_path_check
  check (proof_path is null or char_length(proof_path) <= 200);

grant insert (place, estimated_m, proof_path) on public.runs to authenticated;
grant select (place, estimated_m, proof_path) on public.runs to authenticated;

create or replace function public.validate_run()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  avg_speed numeric;
  is_phone_treadmill boolean;
begin
  new.user_id := (select auth.uid());
  select tm.team_id into new.team_id
    from public.team_members tm
   where tm.user_id = new.user_id;

  if new.source = 'watch' then
    if new.external_id is null
       or new.finished_at > now() + interval '5 minutes'
       or new.finished_at < new.started_at
       or new.started_at < now() - interval '14 days' then
      raise exception 'watch_run_rejected';
    end if;
    if exists (
      select 1 from public.runs r
       where r.user_id = new.user_id
         and r.started_at < new.finished_at
         and r.finished_at > new.started_at
    ) then
      raise exception 'duplicate_run';
    end if;
    -- O relógio mede a distância: esteira do relógio não tem estimativa nem foto
    new.estimated_m := null;
    new.proof_path := null;
  else
    new.external_id := null;
    new.avg_hr := null;
    new.device_name := null;
  end if;

  is_phone_treadmill := new.source = 'app' and new.place = 'treadmill';
  if is_phone_treadmill then
    -- Esteira não tem percurso; a foto só vale se for da pasta do próprio atleta
    new.route := '[]'::jsonb;
    if new.proof_path is not null
       and split_part(new.proof_path, '/', 1) <> new.user_id::text then
      new.proof_path := null;
    end if;
  else
    if new.source = 'app' then
      new.place := 'street';
    end if;
    new.estimated_m := null;
    new.proof_path := null;
  end if;

  avg_speed := case when new.duration_s > 0 then new.distance_m / new.duration_s else 0 end;

  if new.duration_s < 60 or new.distance_m < 100 or avg_speed > 7
     or (is_phone_treadmill and (
           coalesce(new.estimated_m, 0) <= 0
           or new.distance_m > new.estimated_m * 1.3
         )) then
    new.status := 'invalid';
    new.points := 0;
  else
    new.status := 'valid';
    new.points := public.run_points(new.distance_m);
    -- Esteira só com o iPhone: metade dos pontos
    if is_phone_treadmill then
      new.points := floor(new.points * 0.5);
    end if;
  end if;

  return new;
end;
$$;

create or replace function public.get_team_last_runs()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := public.require_uid();
  my_team uuid;
  last_day date;
begin
  select m.team_id into my_team from public.team_members m where m.user_id = uid;
  if my_team is null then
    return null;
  end if;

  select (max(r.started_at) at time zone 'America/Sao_Paulo')::date into last_day
    from public.runs r
   where r.team_id = my_team and r.status = 'valid';
  if last_day is null then
    return jsonb_build_object('teamId', my_team, 'day', null, 'lastAt', null, 'runs', '[]'::jsonb);
  end if;

  return (
    select jsonb_build_object(
      'teamId', my_team,
      'day', last_day,
      'lastAt', max(r.started_at),
      'runs', jsonb_agg(jsonb_build_object(
        'id', r.id,
        'userId', r.user_id,
        'name', p.name,
        'avatarPath', p.avatar_path,
        'isYou', r.user_id = uid,
        'km', round(r.distance_m / 1000.0, 2),
        'seconds', r.duration_s,
        'points', r.points,
        'startedAt', r.started_at,
        'place', r.place,
        'proof', r.proof_path is not null
      ) order by r.distance_m desc)
    )
    from public.runs r
    join public.profiles p on p.id = r.user_id
    where r.team_id = my_team and r.status = 'valid'
      and (r.started_at at time zone 'America/Sao_Paulo')::date = last_day
  );
end;
$$;

create or replace function public.get_team_runs(p_limit integer default 40)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid := public.require_uid();
  my_team uuid;
begin
  select m.team_id into my_team from public.team_members m where m.user_id = uid;
  if my_team is null then
    return '[]'::jsonb;
  end if;

  return (
    select coalesce(jsonb_agg(x.item order by x.started_at desc), '[]'::jsonb)
    from (
      select r.started_at, jsonb_build_object(
        'id', r.id,
        'userId', r.user_id,
        'name', coalesce(nullif(p.name, ''), 'Atleta'),
        'avatarPath', p.avatar_path,
        'isYou', r.user_id = uid,
        'startedAt', r.started_at,
        'seconds', r.duration_s,
        'km', round(r.distance_m / 1000.0, 3),
        'points', r.points,
        'status', r.status,
        'mode', r.mode,
        'route', public.visible_route(r, uid),
        'place', r.place,
        'proof', r.proof_path is not null
      ) as item
      from public.runs r
      join public.profiles p on p.id = r.user_id
      where r.team_id = my_team
      order by r.started_at desc
      limit least(greatest(p_limit, 1), 100)
    ) x
  );
end;
$$;

-- Feed: a corrida do post diz se foi na esteira e se tem a foto do painel
create or replace function public.get_feed(p_limit integer default 30)
returns jsonb
language sql
security definer
set search_path = ''
as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', f.id,
    'authorId', f.user_id,
    'name', f.author,
    'avatarPath', f.avatar_path,
    'authorLook', public.buddy_look(f.user_id),
    'team', coalesce(f.team_name, ''),
    'teamId', f.team_id,
    'teamLogo', f.team_logo,
    'teamRank', f.team_rank,
    'scope', f.scope,
    'imagePath', f.image_path,
    'sample', f.sample,
    'seconds', coalesce(f.run_seconds, f.seconds),
    'km', coalesce(f.run_km, f.km),
    'route', f.route,
    'crew', coalesce(f.art_crew, '[]'::jsonb),
    'runId', f.run_id,
    'runCrew', f.run_crew,
    'runPlace', f.run_place,
    'runProof', f.run_proof,
    'layers', f.layers,
    'caption', f.caption,
    'createdAt', f.created_at,
    'likes', f.likes,
    'isLiked', f.is_liked,
    'isMine', f.user_id = (select auth.uid())
  ) order by f.created_at desc), '[]'::jsonb)
  from (
    select po.*,
           p.name as author,
           p.avatar_path,
           t.name as team_name,
           t.logo_url as team_logo,
           case when t.id is not null then public.team_city_position(t.id, public.week_start()) end as team_rank,
           r.duration_s as run_seconds,
           round(r.distance_m / 1000.0, 3) as run_km,
           coalesce(r.place, 'street') as run_place,
           r.proof_path is not null as run_proof,
           case
             when po.art_route is not null then po.art_route
             when r.id is null or r.user_id <> po.user_id then '[]'::jsonb
             else public.route_shape(r.route)
           end as route,
           case
             when r.id is not null and r.mode = 'team' then public.run_crew_json(r, (select auth.uid()))
           end as run_crew,
           (select count(*) from public.post_likes l where l.post_id = po.id) as likes,
           exists (select 1 from public.post_likes l where l.post_id = po.id and l.user_id = (select auth.uid())) as is_liked
      from public.posts po
      join public.profiles p on p.id = po.user_id
      left join public.teams t on t.id = po.team_id
      left join public.runs r on r.id = po.run_id
     where not exists (
             select 1 from public.user_blocks b
              where (b.blocker_id = (select auth.uid()) and b.blocked_id = po.user_id)
                 or (b.blocker_id = po.user_id and b.blocked_id = (select auth.uid()))
           )
       and not exists (
             select 1 from public.post_reports rp
              where rp.post_id = po.id and rp.reporter_id = (select auth.uid())
           )
       and (
             po.user_id = (select auth.uid())
             or (select count(*) from public.post_reports rp where rp.post_id = po.id) < 3
           )
     order by po.created_at desc
     limit least(greatest(p_limit, 1), 100)
  ) f;
$$;
