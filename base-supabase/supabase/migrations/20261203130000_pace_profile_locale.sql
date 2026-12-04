-- =============================================================================
-- Língua de cada atleta (PACE TEAM em 6 línguas)
-- -----------------------------------------------------------------------------
-- O app grava em profiles.locale a língua escolhida na bandeirinha. Os avisos
-- (push) passam a levar a língua de cada destinatário e os dados crus (nome,
-- km, tempo...), e as Edge Functions montam o texto na língua dele. Os campos
-- antigos em português continuam (as funções já publicadas seguem funcionando).
-- A PACE AI lê a mesma língua para responder.
-- =============================================================================

alter table public.profiles
  add column if not exists locale text not null default 'pt-BR';

alter table public.profiles drop constraint if exists profiles_locale_check;
alter table public.profiles add constraint profiles_locale_check
  check (locale in ('pt-BR', 'en-US', 'es-ES', 'fr-FR', 'de-DE', 'it-IT'));

grant update (locale) on public.profiles to authenticated;

create or replace function public.team_run_push_targets(p_run_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := public.require_uid();
  r public.runs;
  author text;
  distance text;
begin
  update public.runs
     set pushed_at = now()
   where id = p_run_id and user_id = uid and pushed_at is null
     and team_id is not null
     and duration_s >= 30 and distance_m >= 30
     and coalesce(finished_at, created_at) > now() - interval '1 hour'
  returning * into r;
  if r.id is null then
    return jsonb_build_object('recipients', '[]'::jsonb);
  end if;

  select coalesce(nullif(p.name, ''), 'Atleta') into author from public.profiles p where p.id = uid;
  distance := case
    when r.distance_m < 1000 then round(r.distance_m)::int || ' m'
    else public.fmt_km(r.distance_m) || ' km'
  end;

  return jsonb_build_object(
    'runId', r.id,
    'title', author || ' concluiu uma corrida',
    'body', distance || ' em ' || public.fmt_clock(r.duration_s)
      || case when r.status = 'valid' and r.points > 0 then ' · +' || r.points || ' pts para o time' else '' end,
    'author', author,
    'distanceM', round(r.distance_m),
    'durationS', r.duration_s,
    'points', case when r.status = 'valid' then r.points else 0 end,
    'place', r.place,
    'recipients', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'userId', d.user_id, 'token', d.token, 'locale', p.locale
      )), '[]'::jsonb)
        from public.team_members tm
        join public.device_tokens d on d.user_id = tm.user_id
        join public.profiles p on p.id = tm.user_id
       where tm.team_id = r.team_id and tm.user_id <> uid
    )
  );
end;
$$;

create or replace function public.team_game_push_targets(p_game uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := public.require_uid();
  g public.team_games;
  starter text;
begin
  update public.team_games
     set pushed_at = now()
   where id = p_game and started_by = uid and status = 'running' and pushed_at is null
     and running_at > now() - interval '30 minutes'
  returning * into g;
  if g.id is null then
    return jsonb_build_object('recipients', '[]'::jsonb);
  end if;

  select coalesce(nullif(p.name, ''), 'Um colega') into starter
    from public.profiles p where p.id = uid;

  return jsonb_build_object(
    'gameId', g.id,
    'title', 'Você está na roleta da equipe!',
    'starter', starter,
    'recipients', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'userId', d.user_id,
        'token', d.token,
        'locale', p.locale,
        'km', gp.km,
        'paceS', gp.pace_s,
        'body', starter || ' sorteou para você: ' || public.fmt_km(gp.km * 1000)
          || ' km no pace ' || public.fmt_pace(gp.pace_s) || '/km. Toque para correr.'
      )), '[]'::jsonb)
        from public.team_game_players gp
        join public.device_tokens d on d.user_id = gp.user_id
        join public.profiles p on p.id = gp.user_id
       where gp.game_id = g.id and gp.user_id <> uid
         and gp.km is not null and gp.pace_s is not null
    )
  );
end;
$$;

create or replace function public.team_game_result_targets(p_game uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := public.require_uid();
  g public.team_games;
  winners text;
  losers text;
begin
  update public.team_games tg
     set result_pushed_at = now()
   where tg.id = p_game and tg.status = 'done' and tg.result_pushed_at is null
     and tg.settled_at > now() - interval '6 hours'
     and exists (
       select 1 from public.team_game_players gp where gp.game_id = tg.id and gp.user_id = uid
     )
  returning * into g;
  if g.id is null then
    return jsonb_build_object('recipients', '[]'::jsonb);
  end if;

  select string_agg(split_part(coalesce(nullif(p.name, ''), 'Atleta'), ' ', 1), ', ' order by gp.slot)
           filter (where gp.status = 'done'),
         string_agg(split_part(coalesce(nullif(p.name, ''), 'Atleta'), ' ', 1), ', ' order by gp.slot)
           filter (where gp.status = 'failed')
    into winners, losers
    from public.team_game_players gp
    join public.profiles p on p.id = gp.user_id
   where gp.game_id = g.id;

  return jsonb_build_object(
    'gameId', g.id,
    'title', 'A roleta da equipe terminou',
    'isSuccess', g.is_success,
    'winners', winners,
    'losers', losers,
    'recipients', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'userId', d.user_id,
        'token', d.token,
        'locale', p.locale,
        'body', case when g.is_success
          then 'Todos cumpriram! Toque para ver o resultado.'
          else concat_ws(' ', 'Cumpriu: ' || winners || '.', 'Não cumpriu: ' || losers || '.', 'Toque para ver.')
        end
      )), '[]'::jsonb)
        from public.team_game_players gp
        join public.device_tokens d on d.user_id = gp.user_id
        join public.profiles p on p.id = gp.user_id
       where gp.game_id = g.id and gp.user_id <> uid
    )
  );
end;
$$;

create or replace function public.buddy_ping_online(p_notify boolean default true)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := public.require_uid();
  my_team uuid;
  my_name text;
  recipients jsonb;
begin
  select tm.team_id into my_team from public.team_members tm where tm.user_id = uid;
  select p.name into my_name from public.profiles p where p.id = uid;

  if my_team is null then
    return jsonb_build_object('userId', uid, 'name', coalesce(my_name, ''), 'teamId', null, 'recipients', '[]'::jsonb);
  end if;

  insert into public.team_presence_pings (user_id, team_id) values (uid, my_team);

  if not p_notify then
    return jsonb_build_object('userId', uid, 'name', coalesce(my_name, ''), 'teamId', my_team, 'recipients', '[]'::jsonb);
  end if;

  with mates as (
    select distinct tm.user_id
      from public.team_members tm
      join public.device_tokens d on d.user_id = tm.user_id
     where tm.team_id = my_team and tm.user_id <> uid
  ),
  sent as (
    insert into public.buddy_notify_throttle as t (from_user, to_user, last_sent_at)
    select uid, m.user_id, now() from mates m
    on conflict (from_user, to_user)
    do update set last_sent_at = excluded.last_sent_at
     where t.last_sent_at < now() - interval '2 hours'
    returning t.to_user
  )
  select coalesce(jsonb_agg(jsonb_build_object(
    'userId', s.to_user,
    'name', p.name,
    'token', d.token,
    'locale', p.locale
  ) order by p.name), '[]'::jsonb)
  into recipients
  from sent s
  join public.profiles p on p.id = s.to_user
  join public.device_tokens d on d.user_id = s.to_user;

  return jsonb_build_object('userId', uid, 'name', coalesce(my_name, ''), 'teamId', my_team, 'recipients', recipients);
end;
$$;

create or replace function public.team_run_start_targets()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := public.require_uid();
  my_team uuid;
  my_name text;
  recipients jsonb;
begin
  select tm.team_id into my_team from public.team_members tm where tm.user_id = uid;
  if my_team is null then
    return jsonb_build_object('recipients', '[]'::jsonb);
  end if;
  select coalesce(nullif(p.name, ''), 'Seu colega') into my_name from public.profiles p where p.id = uid;

  with mates as (
    select distinct tm.user_id
      from public.team_members tm
      join public.device_tokens d on d.user_id = tm.user_id
     where tm.team_id = my_team and tm.user_id <> uid
       and not exists (
         select 1 from public.team_live_positions l
          where l.user_id = tm.user_id and l.updated_at > now() - interval '2 minutes'
       )
  ),
  sent as (
    insert into public.team_run_start_throttle as t (to_user, last_sent_at)
    select m.user_id, now() from mates m
    on conflict (to_user)
    do update set last_sent_at = excluded.last_sent_at
     where t.last_sent_at < now() - interval '45 minutes'
    returning t.to_user
  )
  select coalesce(jsonb_agg(jsonb_build_object(
    'userId', s.to_user, 'token', d.token, 'locale', p.locale
  )), '[]'::jsonb)
    into recipients
    from sent s
    join public.device_tokens d on d.user_id = s.to_user
    join public.profiles p on p.id = s.to_user;

  return jsonb_build_object('name', my_name, 'recipients', recipients);
end;
$$;
