-- Optional columns used by the website checkout flow
alter table if exists public.orders
  add column if not exists promo_code text,
  add column if not exists discount_amount numeric;


