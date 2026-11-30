-- =============================================================================
-- Bud de cada atleta na bolinha do percurso (versão 1.0.1)
-- -----------------------------------------------------------------------------
-- No mapa ao vivo, no story de compartilhar e na foto de postar, a bolinha de
-- cada um que correu deixa de ser a foto e passa a ser o Bud dele: cor e
-- acessórios grátis, o visual do Buddy Studio (enquanto coberto pelo Team Pro)
-- e a coroa do 1º da equipe. Mesmo cálculo do get_team_online.
--
-- - buddy_look(user): { color, accessories } do atleta, como a equipe vê
-- - run_crew_json: cada corredor ganha "look"
-- - get_team_live_positions: cada colega correndo ganha "look"
-- - get_feed: "authorLook" (posts antigos não guardaram o Bud no post)
-- =============================================================================

create or replace function public.buddy_look(p_user uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'color', case
      -- Visual do Studio (Team Pro)
      when x.is_pro and coalesce(x.studio ->> 'color', '') ~ '^[a-z]{2,20}$' then x.studio ->> 'color'
      -- Cor de pódio só enquanto a equipe estiver nessa posição
      when x.color in ('bronze', 'prata', 'ouro') and (x.team_id is null or x.color is distinct from (
        case public.team_city_position(x.team_id, public.week_start())
          when 1 then 'ouro' when 2 then 'prata' when 3 then 'bronze' end
      )) then coalesce(x.last_free, 'branco')
      else coalesce(x.color, 'branco')
    end,
    'accessories', (
      case
        when x.is_pro and cardinality(public.studio_items(x.studio)) > 0
          then to_jsonb(public.studio_items(x.studio))
        else coalesce(to_jsonb(array_remove(x.equipped, 'coroa')), '[]'::jsonb)
      end
    ) || case
      when x.team_id is not null
       and p_user = public.team_top_member(x.team_id)
       and not coalesce(x.hide_crown, false)
        then '["coroa"]'::jsonb
      else '[]'::jsonb
    end
  )
  from (
    select b.color, b.last_free, b.equipped, b.hide_crown,
           coalesce(b.studio, '{}'::jsonb) as studio,
           m.team_id,
           public.user_has_pro(p_user, m.team_id) as is_pro
      from (select p_user as uid) u
      left join public.buddy_profiles b on b.user_id = u.uid
      left join public.team_members m on m.user_id = u.uid
     limit 1
  ) x;
$$;

revoke execute on function public.buddy_look(uuid) from public, anon, authenticated;

create or replace function public.run_crew_json(p_run public.runs, p_viewer uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with win as (
    select p_run.mode = 'team' and p_run.team_id is not null as together,
           p_run.started_at - interval '10 minutes' as from_at,
           coalesce(p_run.finished_at, p_run.started_at + make_interval(secs => p_run.duration_s))
             + interval '10 minutes' as to_at
  ),
  saved as (
    select distinct on (o.user_id) o.user_id, o.distance_m::float8 as meters, o.duration_s as seconds,
           coalesce(o.route, '[]'::jsonb) as route
      from public.runs o cross join win w
     where w.together and o.team_id = p_run.team_id and o.user_id <> p_run.user_id
       and o.started_at < w.to_at and o.finished_at > w.from_at
     order by o.user_id, o.distance_m desc
  ),
  people as (
    select p_run.user_id as user_id, false as is_live, p_run.distance_m::float8 as meters,
           p_run.duration_s as seconds, coalesce(p_run.route, '[]'::jsonb) as route, 0 as ord
    union all
    select s.user_id, false, s.meters, s.seconds, s.route, 1 from saved s
    union all
    select l.user_id, true, coalesce(l.meters, 0)::float8,
           greatest(0, round(extract(epoch from (l.updated_at - l.started_at))))::int,
           coalesce(l.trail, '[]'::jsonb), 2
      from public.team_live_positions l cross join win w
     where w.together and l.team_id = p_run.team_id and l.user_id <> p_run.user_id
       and l.updated_at > now() - interval '10 minutes'
       and l.started_at < w.to_at
       and not exists (select 1 from saved s where s.user_id = l.user_id)
  ),
  pts as (
    select pe.user_id, pe.ord, (t.e ->> 0)::float8 as lat, (t.e ->> 1)::float8 as lng, t.n,
           jsonb_array_length(pe.route) as total
      from people pe
      cross join lateral jsonb_array_elements(pe.route) with ordinality as t(e, n)
     where jsonb_typeof(t.e) = 'array'
  ),
  origin as (
    select p.lat as lat0, p.lng as lng0 from pts p order by p.ord, p.n limit 1
  ),
  shapes as (
    select p.user_id, jsonb_agg(jsonb_build_array(
             round((p.lat - o.lat0)::numeric, 6),
             round(((p.lng - o.lng0) * cos(radians(o.lat0)))::numeric, 6)
           ) order by p.n) as shape
      from pts p cross join origin o
     where (p.n - 1) % greatest(1, ceil(p.total / 300.0)::int) = 0 or p.n = p.total
     group by p.user_id
  )
  select coalesce(jsonb_agg(jsonb_build_object(
      'userId', pe.user_id,
      'name', coalesce(nullif(pr.name, ''), 'Atleta'),
      'avatarPath', pr.avatar_path,
      'isOwner', pe.ord = 0,
      'isYou', pe.user_id = p_viewer,
      'isLive', pe.is_live,
      'meters', round(pe.meters::numeric, 1),
      'seconds', pe.seconds,
      'shape', coalesce(s.shape, '[]'::jsonb),
      'look', public.buddy_look(pe.user_id)
    ) order by pe.ord, pe.meters desc), '[]'::jsonb)
    from people pe
    join public.profiles pr on pr.id = pe.user_id
    left join shapes s on s.user_id = pe.user_id;
$$;

create or replace function public.get_team_live_positions()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with live as (
    select l.*, p.name, p.avatar_path,
           row_number() over (order by l.meters desc, l.updated_at) as place
      from public.team_live_positions l
      join public.team_members me on me.team_id = l.team_id and me.user_id = (select auth.uid())
      join public.profiles p on p.id = l.user_id
     where l.user_id <> (select auth.uid())
       and l.updated_at > now() - interval '10 minutes'
  )
  select coalesce(jsonb_agg(jsonb_build_object(
    'userId', l.user_id,
    'name', coalesce(nullif(l.name, ''), 'Atleta'),
    'avatarPath', l.avatar_path,
    'lat', l.lat,
    'lng', l.lng,
    'meters', round(l.meters::numeric, 1),
    'trail', case when l.place = 1 then l.trail else '[]'::jsonb end,
    'at', l.updated_at,
    'look', public.buddy_look(l.user_id)
  ) order by l.name), '[]'::jsonb)
  from live l;
$$;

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
