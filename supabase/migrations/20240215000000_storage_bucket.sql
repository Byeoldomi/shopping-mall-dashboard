-- Create a new bucket 'products'
insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict (id) do nothing;

-- Policy: Give public access to products bucket
create policy "Give public access to products bucket"
  on storage.objects for select
  using ( bucket_id = 'products' );

-- Policy: Allow authenticated uploads to products bucket
create policy "Allow authenticated uploads to products bucket"
  on storage.objects for insert
  to authenticated
  with check ( bucket_id = 'products' );

-- Policy: Allow authenticated update to products bucket
create policy "Allow authenticated updates to products bucket"
  on storage.objects for update
  to authenticated
  using ( bucket_id = 'products' );

-- Policy: Allow authenticated delete to products bucket
create policy "Allow authenticated delete to products bucket"
  on storage.objects for delete
  to authenticated
  using ( bucket_id = 'products' );
