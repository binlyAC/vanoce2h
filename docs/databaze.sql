-- =========================================================
-- VÁNOCE 2H – databáze pro Supabase
-- Celý tenhle soubor zkopíruj do Supabase → SQL Editor → Run.
-- Stačí to udělat jednou.
-- =========================================================

-- 1) PROFILY HRÁČŮ (jméno a příjmení; e-mail a heslo hlídá Supabase sám)
create table if not exists public.profily (
  id        uuid primary key references auth.users(id) on delete cascade,
  jmeno     text not null check (char_length(jmeno) between 1 and 40),
  prijmeni  text not null check (char_length(prijmeni) between 1 and 60),
  vytvoreno timestamptz not null default now()
);

-- 2) VÝSLEDKY – každý hráč může mít za každý den jen jeden výsledek
create table if not exists public.vysledky (
  user_id   uuid not null references public.profily(id) on delete cascade,
  den       int  not null check (den between 1 and 24),
  body      int  not null check (body between 0 and 100),
  vytvoreno timestamptz not null default now(),
  primary key (user_id, den)
);

-- Přístup přes web (konkrétní řádky pak omezují pravidla níže)
grant select on public.profily to authenticated;
grant select, insert on public.vysledky to authenticated;

-- 3) OCHRANA DAT – hráč vidí jen svoje údaje
alter table public.profily  enable row level security;
alter table public.vysledky enable row level security;

drop policy if exists "vlastni profil" on public.profily;
create policy "vlastni profil" on public.profily
  for select using (auth.uid() = id);

drop policy if exists "vlastni vysledky" on public.vysledky;
create policy "vlastni vysledky" on public.vysledky
  for select using (auth.uid() = user_id);

-- Zápis výsledku jen za sebe a jen za okénko, které už je otevřené (podle českého času).
-- Úprava ani mazání výsledků povolené nejsou, takže každé okénko jde zahrát jen jednou.
-- ROK 2026 → pokud bude soutěž jindy, přepiš rok na obou místech.
drop policy if exists "zapis vysledku" on public.vysledky;
create policy "zapis vysledku" on public.vysledky
  for insert with check (
    auth.uid() = user_id
    and (now() at time zone 'Europe/Prague')::date between date '2026-12-01' and date '2026-12-24'
    and den <= extract(day from (now() at time zone 'Europe/Prague'))
  );

-- 4) PO REGISTRACI SE SAMO VYTVOŘÍ ŘÁDEK V PROFILECH
create or replace function public.novy_hrac()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profily (id, jmeno, prijmeni)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data->>'jmeno'), ''), '?'), 40),
    left(coalesce(nullif(trim(new.raw_user_meta_data->>'prijmeni'), ''), '?'), 60)
  );
  return new;
end;
$$;

drop trigger if exists po_registraci on auth.users;
create trigger po_registraci
  after insert on auth.users
  for each row execute function public.novy_hrac();

-- 5) ŽEBŘÍČEK PRO STUPNĚ VÍTĚZŮ (vrací nejvýš 10 hráčů, žádné e-maily)
-- Při stejném počtu bodů vyhrává ten, kdo měl body dřív.
create or replace function public.zebricek(pocet int default 3)
returns table (poradi bigint, jmeno text, prijmeni text, body bigint)
language sql stable security definer set search_path = public as $$
  select row_number() over (order by sum(v.body) desc, max(v.vytvoreno) asc),
         p.jmeno, p.prijmeni, sum(v.body)
  from public.vysledky v
  join public.profily p on p.id = v.user_id
  group by p.id, p.jmeno, p.prijmeni
  order by sum(v.body) desc, max(v.vytvoreno) asc
  limit least(greatest(pocet, 1), 10);
$$;

grant execute on function public.zebricek(int) to anon, authenticated;


-- =========================================================
-- UŽITEČNÉ DOTAZY PRO ORGANIZÁTORA (spouštěj ručně v SQL Editoru)
-- =========================================================

-- Celé pořadí i s e-maily, abys mohl kontaktovat výherce:
-- select p.jmeno, p.prijmeni, u.email, sum(v.body) as body, count(*) as odehranych_dnu
-- from public.vysledky v
-- join public.profily p on p.id = v.user_id
-- join auth.users u on u.id = v.user_id
-- group by p.id, p.jmeno, p.prijmeni, u.email
-- order by body desc, max(v.vytvoreno) asc;

-- Po skončení soutěže smazat všechny hráče a jejich data (GDPR):
-- delete from auth.users;
