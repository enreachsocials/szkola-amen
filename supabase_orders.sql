-- Uruchom raz w Supabase SQL Editor
-- Tworzy tabelę zamówień ze sklepu Amen!

create table if not exists public.orders (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  customer_name   text not null,
  customer_email  text not null,
  product_id      text not null,
  product_name    text not null,
  amount          integer not null,  -- PLN (nie grosze)
  status          text not null default 'pending'
                    check (status in ('pending', 'paid', 'cancelled')),
  p24_token       text
);

-- Tylko zalogowany admin może czytać zamówienia
alter table public.orders enable row level security;

drop policy if exists orders_admin on public.orders;
create policy orders_admin on public.orders
  for all to authenticated
  using (auth.jwt() ->> 'email' = 'kontakt.amen@gmail.com')
  with check (auth.jwt() ->> 'email' = 'kontakt.amen@gmail.com');

-- Service role (używany przez API) omija RLS automatycznie
-- Anonimowy użytkownik nie widzi niczego
revoke all on public.orders from anon;
grant select, insert, update on public.orders to authenticated;
