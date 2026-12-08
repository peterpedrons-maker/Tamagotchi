-- Ranking do Fim da Linha: cole tudo no SQL Editor do Supabase e clique em "Run".
-- Cria duas tabelas e três funções. Os jogadores só conseguem ler o placar;
-- gravar passa pelas funções, que conferem nome único e só guardam o melhor recorde.

create table if not exists public.rk_scores(
  owner text not null, board text not null, name text not null,
  score int not null, dif int not null default 1, t int not null default 0,
  at timestamptz not null default now(), primary key(owner, board));
create table if not exists public.rk_names(
  key text primary key, owner text not null unique, name text not null);

alter table public.rk_scores enable row level security;
alter table public.rk_names enable row level security;
drop policy if exists rk_scores_read on public.rk_scores;
create policy rk_scores_read on public.rk_scores for select using (true);
create index if not exists rk_scores_board on public.rk_scores(board, score desc);

-- reserva o apelido (devolve 'ok:<id público>', 'taken' ou 'bad')
create or replace function public.rk_claim(p_secret text, p_name text, p_key text)
returns text language plpgsql security definer set search_path = public as $$
declare o text := md5('fdl:' || coalesce(p_secret,'')); cur text;
begin
  if length(p_secret) < 8 or length(p_name) < 2 or length(p_name) > 14 or p_key !~ '^[a-z0-9]{1,14}$' then return 'bad'; end if;
  select owner into cur from rk_names where key = p_key;
  if cur is not null and cur <> o then return 'taken'; end if;
  delete from rk_names where owner = o and key <> p_key;
  insert into rk_names(key, owner, name) values (p_key, o, p_name)
    on conflict (key) do update set name = excluded.name;
  update rk_scores set name = p_name where owner = o;
  return 'ok:' || o;
end $$;

-- envia recordes: [{"board":"w0","s":1234,"d":1,"t":300}, ...]; guarda só se for maior
create or replace function public.rk_submit(p_secret text, p_rows json)
returns text language plpgsql security definer set search_path = public as $$
declare o text := md5('fdl:' || coalesce(p_secret,'')); n text; r record; c int := 0;
begin
  select name into n from rk_names where owner = o;
  if n is null then return 'noname'; end if;
  for r in select * from json_to_recordset(p_rows) as x(board text, s int, d int, t int) loop
    exit when c >= 40;
    continue when r.board !~ '^(w[0-9]|end|d[0-9]{4}-[0-9]{2}-[0-9]{2})$' or r.s is null or r.s <= 0 or r.s >= 10000000;
    insert into rk_scores(owner, board, name, score, dif, t, at)
      values (o, r.board, n, r.s, least(greatest(coalesce(r.d,1),0),2), greatest(coalesce(r.t,0),0), now())
      on conflict (owner, board) do update set score = excluded.score, dif = excluded.dif, t = excluded.t, at = excluded.at, name = excluded.name
      where rk_scores.score < excluded.score;
    c := c + 1;
  end loop;
  return 'ok:' || o;
end $$;

-- recupera o jogador pelo código
create or replace function public.rk_restore(p_secret text)
returns json language sql security definer set search_path = public as $$
  select case when n.name is null then null else json_build_object(
    'owner', n.owner, 'name', n.name,
    'scores', coalesce((select json_agg(json_build_object('board', board, 's', score, 'd', dif, 't', t)) from rk_scores where owner = n.owner), '[]'::json))
  end
  from (select (select name from rk_names where owner = md5('fdl:' || coalesce(p_secret,''))) as name,
               md5('fdl:' || coalesce(p_secret,'')) as owner) n;
$$;

grant select on public.rk_scores to anon, authenticated;
grant execute on function public.rk_claim(text, text, text) to anon, authenticated;
grant execute on function public.rk_submit(text, json) to anon, authenticated;
grant execute on function public.rk_restore(text) to anon, authenticated;
