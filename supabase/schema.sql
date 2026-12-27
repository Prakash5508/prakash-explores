-- Prakash Explores Supabase schema.
-- Safe for a new project and non-destructive for compatible existing objects:
-- existing tables, functions, and buckets are validated, never replaced.

do $site_content_table$
declare
  invalid_columns boolean;
begin
  if to_regclass('public.site_content') is null then
    create table public.site_content (
      id text not null,
      content jsonb not null,
      updated_at timestamptz not null default now(),
      constraint site_content_pkey primary key (id),
      constraint site_content_id_check check (id = 'main'),
      constraint site_content_content_check
        check (jsonb_typeof(content) = 'object')
    );
  end if;

  select exists (
    select 1
    from (
      values
        ('id', 'text'),
        ('content', 'jsonb'),
        ('updated_at', 'timestamptz')
    ) as expected(column_name, udt_name)
    left join information_schema.columns actual
      on actual.table_schema = 'public'
      and actual.table_name = 'site_content'
      and actual.column_name = expected.column_name
    where actual.column_name is null
      or actual.udt_name <> expected.udt_name
      or actual.is_nullable <> 'NO'
  ) or (
    select count(*)
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'site_content'
  ) <> 3
  into invalid_columns;

  if invalid_columns then
    raise exception
      'public.site_content exists with an incompatible column layout; no changes were made to that table.';
  end if;

  if not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'site_content'
      and column_name = 'updated_at'
      and column_default is not null
  ) then
    raise exception
      'public.site_content.updated_at has no default; inspect the existing table before continuing.';
  end if;

  if not exists (
    select 1
    from pg_constraint
    where conrelid = 'public.site_content'::regclass
      and conname = 'site_content_pkey'
      and contype = 'p'
      and pg_get_constraintdef(oid) = 'PRIMARY KEY (id)'
  ) or not exists (
    select 1
    from pg_constraint
    where conrelid = 'public.site_content'::regclass
      and conname = 'site_content_id_check'
      and contype = 'c'
      and position('id' in pg_get_constraintdef(oid)) > 0
      and position('main' in pg_get_constraintdef(oid)) > 0
  ) or not exists (
    select 1
    from pg_constraint
    where conrelid = 'public.site_content'::regclass
      and conname = 'site_content_content_check'
      and contype = 'c'
      and position('jsonb_typeof(content)' in pg_get_constraintdef(oid)) > 0
      and position('object' in pg_get_constraintdef(oid)) > 0
  ) then
    raise exception
      'public.site_content is missing an expected primary-key or content check constraint; inspect it before continuing.';
  end if;
end;
$site_content_table$;

alter table public.site_content enable row level security;
revoke all privileges on table public.site_content from public, anon, authenticated;
grant select, insert, update, delete on table public.site_content to service_role;

-- Public pages read content through the Next.js server using service_role.
-- RLS intentionally has no anon/authenticated policies: public clients cannot
-- read or modify the database table directly.

do $login_rate_limits_table$
declare
  invalid_columns boolean;
begin
  if to_regclass('public.admin_login_rate_limits') is null then
    create table public.admin_login_rate_limits (
      ip_hash text not null,
      window_started_at timestamptz not null,
      attempt_count integer not null,
      constraint admin_login_rate_limits_pkey primary key (ip_hash),
      constraint admin_login_rate_limits_ip_hash_check
        check (ip_hash ~ '^[a-f0-9]{64}$'),
      constraint admin_login_rate_limits_attempt_count_check
        check (attempt_count between 1 and 5)
    );
  end if;

  select exists (
    select 1
    from (
      values
        ('ip_hash', 'text'),
        ('window_started_at', 'timestamptz'),
        ('attempt_count', 'int4')
    ) as expected(column_name, udt_name)
    left join information_schema.columns actual
      on actual.table_schema = 'public'
      and actual.table_name = 'admin_login_rate_limits'
      and actual.column_name = expected.column_name
    where actual.column_name is null
      or actual.udt_name <> expected.udt_name
      or actual.is_nullable <> 'NO'
  ) or (
    select count(*)
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'admin_login_rate_limits'
  ) <> 3
  into invalid_columns;

  if invalid_columns then
    raise exception
      'public.admin_login_rate_limits exists with an incompatible column layout; no changes were made to that table.';
  end if;

  if not exists (
    select 1
    from pg_constraint
    where conrelid = 'public.admin_login_rate_limits'::regclass
      and conname = 'admin_login_rate_limits_pkey'
      and contype = 'p'
      and pg_get_constraintdef(oid) = 'PRIMARY KEY (ip_hash)'
  ) or not exists (
    select 1
    from pg_constraint
    where conrelid = 'public.admin_login_rate_limits'::regclass
      and conname = 'admin_login_rate_limits_ip_hash_check'
      and contype = 'c'
      and position('ip_hash' in pg_get_constraintdef(oid)) > 0
      and position('64' in pg_get_constraintdef(oid)) > 0
  ) or not exists (
    select 1
    from pg_constraint
    where conrelid = 'public.admin_login_rate_limits'::regclass
      and conname = 'admin_login_rate_limits_attempt_count_check'
      and contype = 'c'
      and position('attempt_count' in pg_get_constraintdef(oid)) > 0
      and position('5' in pg_get_constraintdef(oid)) > 0
  ) then
    raise exception
      'public.admin_login_rate_limits is missing an expected primary-key or check constraint; inspect it before continuing.';
  end if;
end;
$login_rate_limits_table$;

alter table public.admin_login_rate_limits enable row level security;
revoke all privileges on table public.admin_login_rate_limits from public, anon, authenticated;
grant select, insert, update, delete on table public.admin_login_rate_limits to service_role;

do $consume_login_attempt_function$
declare
  function_is_compatible boolean;
  normalized_body text;
begin
  if to_regprocedure('public.consume_admin_login_attempt(text)') is null then
    execute $create_function$
      create function public.consume_admin_login_attempt(p_ip_hash text)
      returns boolean
      language plpgsql
      security definer
      set search_path = ''
      as $function_body$
      declare
        current_attempt_count integer;
      begin
        if p_ip_hash !~ '^[a-f0-9]{64}$' then
          raise exception 'Invalid login rate-limit key.';
        end if;

        delete from public.admin_login_rate_limits
        where window_started_at < now() - interval '24 hours';

        insert into public.admin_login_rate_limits as existing (
          ip_hash,
          window_started_at,
          attempt_count
        )
        values (p_ip_hash, now(), 1)
        on conflict (ip_hash) do update
        set
          window_started_at = case
            when existing.window_started_at <= now() - interval '15 minutes' then now()
            else existing.window_started_at
          end,
          attempt_count = case
            when existing.window_started_at <= now() - interval '15 minutes' then 1
            when existing.attempt_count < 5 then existing.attempt_count + 1
            else existing.attempt_count
          end
        returning attempt_count into current_attempt_count;

        return current_attempt_count <= 5;
      end;
      $function_body$;
    $create_function$;
  else
    select
      p.prorettype = 'boolean'::regtype
      and p.prosecdef
      and p.proargnames = array['p_ip_hash']::text[]
      and coalesce(p.proconfig, array[]::text[]) @> array['search_path=""']::text[]
      into function_is_compatible
    from pg_proc p
    where p.oid = to_regprocedure('public.consume_admin_login_attempt(text)');

    select lower(regexp_replace(p.prosrc, '\s+', ' ', 'g'))
      into normalized_body
    from pg_proc p
    where p.oid = to_regprocedure('public.consume_admin_login_attempt(text)');

    function_is_compatible :=
      coalesce(function_is_compatible, false)
      and position('p_ip_hash !~' in normalized_body) > 0
      and position('delete from public.admin_login_rate_limits' in normalized_body) > 0
      and position('interval ''24 hours''' in normalized_body) > 0
      and position('interval ''15 minutes''' in normalized_body) > 0
      and position('on conflict (ip_hash) do update' in normalized_body) > 0
      and position('existing.attempt_count < 5' in normalized_body) > 0
      and position('return current_attempt_count <= 5' in normalized_body) > 0;

    if not function_is_compatible then
      raise exception
        'public.consume_admin_login_attempt(text) already exists but is not the expected secure implementation; it was not replaced.';
    end if;
  end if;
end;
$consume_login_attempt_function$;

do $clear_login_attempts_function$
declare
  function_is_compatible boolean;
  normalized_body text;
begin
  if to_regprocedure('public.clear_admin_login_attempts(text)') is null then
    execute $create_function$
      create function public.clear_admin_login_attempts(p_ip_hash text)
      returns void
      language plpgsql
      security definer
      set search_path = ''
      as $function_body$
      begin
        if p_ip_hash !~ '^[a-f0-9]{64}$' then
          raise exception 'Invalid login rate-limit key.';
        end if;

        delete from public.admin_login_rate_limits
        where ip_hash = p_ip_hash;
      end;
      $function_body$;
    $create_function$;
  else
    select
      p.prorettype = 'void'::regtype
      and p.prosecdef
      and p.proargnames = array['p_ip_hash']::text[]
      and coalesce(p.proconfig, array[]::text[]) @> array['search_path=""']::text[]
      into function_is_compatible
    from pg_proc p
    where p.oid = to_regprocedure('public.clear_admin_login_attempts(text)');

    select lower(regexp_replace(p.prosrc, '\s+', ' ', 'g'))
      into normalized_body
    from pg_proc p
    where p.oid = to_regprocedure('public.clear_admin_login_attempts(text)');

    function_is_compatible :=
      coalesce(function_is_compatible, false)
      and position('p_ip_hash !~' in normalized_body) > 0
      and position('delete from public.admin_login_rate_limits where ip_hash = p_ip_hash' in normalized_body) > 0;

    if not function_is_compatible then
      raise exception
        'public.clear_admin_login_attempts(text) already exists but is not the expected secure implementation; it was not replaced.';
    end if;
  end if;
end;
$clear_login_attempts_function$;

revoke all privileges on function public.consume_admin_login_attempt(text) from public, anon, authenticated;
grant execute on function public.consume_admin_login_attempt(text) to service_role;
revoke all privileges on function public.clear_admin_login_attempts(text) from public, anon, authenticated;
grant execute on function public.clear_admin_login_attempts(text) to service_role;

-- Public image reads are enabled by the public bucket. No direct RLS policy
-- grants anon/authenticated writes or deletes. The app creates short-lived
-- signed upload URLs only after checking its admin session; signed uploads
-- then use that URL.
-- The dashboard currently removes image references, not stored image objects.
do $site_images_bucket$
declare
  existing_bucket storage.buckets%rowtype;
  allowed_types text[] := array['image/jpeg', 'image/png', 'image/webp']::text[];
begin
  select *
  into existing_bucket
  from storage.buckets
  where id = 'site-images'
  for update;

  if not found then
    insert into storage.buckets (
      id,
      name,
      public,
      file_size_limit,
      allowed_mime_types
    )
    values (
      'site-images',
      'site-images',
      true,
      8388608,
      allowed_types
    );
  elsif existing_bucket.name is distinct from 'site-images'
    or existing_bucket.public is distinct from true
    or existing_bucket.file_size_limit is distinct from 8388608
    or existing_bucket.allowed_mime_types is null
    or cardinality(existing_bucket.allowed_mime_types) <> cardinality(allowed_types)
    or not (existing_bucket.allowed_mime_types @> allowed_types)
    or not (allowed_types @> existing_bucket.allowed_mime_types) then
    raise exception
      'The site-images bucket already exists with different settings; it was not modified.';
  end if;
end;
$site_images_bucket$;

-- Do not silently coexist with direct client write policies on Storage. The
-- server-side signed-upload flow does not need such policies.
do $site_images_access_guard$
begin
  if not exists (
    select 1
    from pg_class
    where oid = 'storage.objects'::regclass
      and relrowsecurity
  ) then
    raise exception
      'storage.objects does not have row-level security enabled; inspect the Supabase Storage setup before continuing.';
  end if;

  if exists (
    select 1
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and cmd in ('INSERT', 'UPDATE', 'DELETE', 'ALL')
      and roles && array['anon', 'authenticated', 'public']::name[]
  ) then
    raise exception
      'An anon/authenticated Storage write policy already exists; inspect it before continuing. This app uses admin-authorized signed upload URLs and needs no direct client write policy.';
  end if;
end;
$site_images_access_guard$;
