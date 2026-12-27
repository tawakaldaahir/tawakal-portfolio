insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio', 'portfolio', true, 5242880,
        array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do nothing;

create function private.can_write_folder(path text) returns boolean
language sql stable security definer set search_path = '' as $$
  select case split_part(path, '/', 1)
    when 'projects'     then private.has_permission('projects')
    when 'certificates' then private.has_permission('certificates')
    when 'profile'      then private.has_permission('profile')
    when 'documents'    then private.has_permission('profile')
    else false
  end
$$;

create policy "admin read" on storage.objects for select to authenticated
  using (bucket_id = 'portfolio' and private.can_write_folder(name));

create policy "admin upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio' and private.can_write_folder(name));

create policy "admin update" on storage.objects for update to authenticated
  using (bucket_id = 'portfolio' and private.can_write_folder(name))
  with check (bucket_id = 'portfolio' and private.can_write_folder(name));

create policy "admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio' and private.can_write_folder(name));
