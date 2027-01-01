create table if not exists public.product_reviews (
  id uuid primary key default gen_random_uuid(),
  product_id text not null check (char_length(product_id) between 1 and 80),
  rating smallint not null check (rating between 1 and 5),
  display_name text not null default 'عميل'
    check (char_length(btrim(display_name)) between 1 and 40),
  comment text not null
    check (char_length(btrim(comment)) between 5 and 500),
  purchase_confirmed boolean not null default false
    check (purchase_confirmed),
  status text not null default 'approved'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.product_reviews enable row level security;
alter table public.product_reviews alter column status set default 'approved';

revoke all on public.product_reviews from anon, authenticated;
grant select, insert on public.product_reviews to anon, authenticated;

drop policy if exists "Anyone can read approved product reviews" on public.product_reviews;
create policy "Anyone can read approved product reviews"
  on public.product_reviews
  for select
  to anon, authenticated
  using (status = 'approved');

drop policy if exists "Visitors can submit reviews for moderation" on public.product_reviews;
drop policy if exists "Visitors can publish product reviews" on public.product_reviews;
create policy "Visitors can publish product reviews"
  on public.product_reviews
  for insert
  to anon, authenticated
  with check (
    status = 'approved'
    and purchase_confirmed = true
    and rating between 1 and 5
    and char_length(btrim(comment)) between 5 and 500
    and char_length(btrim(display_name)) between 1 and 40
    and char_length(product_id) between 1 and 80
  );
