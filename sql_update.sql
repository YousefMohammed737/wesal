-- 1. جدول التصاميم والقوالب (المميز والملكي مخفيان على مستوى قاعدة البيانات)
create table if not exists public.templates (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  category text default 'wedding',
  tier text default 'basic',
  price_usd integer default 15,
  theme_key text default 'black-gold',
  cover_url text,
  preview_note text,
  is_public boolean default true,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- 2. إضافة حقول الموسيقى والتصميمين (الأسود والذهبي + الكولاج العاجي والبرونزي)
alter table public.invitations
  add column if not exists names_en text,
  add column if not exists address_line text,
  add column if not exists seal_initials text,
  add column if not exists map_lat double precision,
  add column if not exists map_lng double precision,
  add column if not exists music_url text default 'soft-piano',
  add column if not exists template_id uuid references public.templates(id) on delete set null,
  add column if not exists design_style text default 'black-gold',
  add column if not exists quote_text text,
  add column if not exists verse_text text,
  add column if not exists host_right text,
  add column if not exists host_left text,
  add column if not exists event_note text,
  add column if not exists venue_image_url text;

-- 3. رمز محادثة سري لكل طلب
alter table public.orders
  add column if not exists chat_token text unique default replace(gen_random_uuid()::text, '-', '');

update public.orders
  set chat_token = replace(gen_random_uuid()::text, '-', '')
  where chat_token is null;

-- 4. جدول المحادثة داخل الموقع
create table if not exists public.messages (
  id uuid default gen_random_uuid() primary key,
  order_id uuid not null references public.orders(id) on delete cascade,
  sender text not null check (sender in ('client', 'admin')),
  body text,
  attachment_url text,
  attachment_type text,
  created_at timestamptz default now()
);

-- 5. سياسات الأمان (RLS)
alter table public.templates enable row level security;
alter table public.messages enable row level security;

drop policy if exists "Public view public templates" on public.templates;
drop policy if exists "Admin manage templates" on public.templates;
drop policy if exists "Admin manage messages" on public.messages;

create policy "Public view public templates"
  on public.templates for select using (is_public = true and tier = 'basic');

create policy "Admin manage templates"
  on public.templates for all to authenticated using (true) with check (true);

create policy "Admin manage messages"
  on public.messages for all to authenticated using (true) with check (true);

-- 6. دوال آمنة للطلب والمحادثة الخاصة بدون كشف بيانات بقية العملاء
create or replace function public.submit_wesal_order(
  p_customer_name text,
  p_customer_phone text,
  p_package_name text,
  p_payment_method text,
  p_event_type text,
  p_names text,
  p_event_date text,
  p_place text,
  p_notes text,
  p_design_data jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id uuid;
  v_token text;
begin
  v_token := replace(gen_random_uuid()::text, '-', '');
  insert into public.orders (
    customer_name, customer_phone, package_name, payment_method,
    event_type, names, event_date, place, notes, design_data, status, chat_token
  ) values (
    p_customer_name, p_customer_phone, p_package_name, p_payment_method,
    p_event_type, p_names, p_event_date, p_place, p_notes, p_design_data, 'جديد', v_token
  )
  returning id into v_id;

  insert into public.messages (order_id, sender, body)
  values (
    v_id,
    'client',
    'مرحباً فريق وِصال، أرسلت طلباً جديداً: ' || coalesce(p_package_name, '') ||
    case when coalesce(p_names, '') <> '' then ' — ' || p_names else '' end
  );

  return jsonb_build_object('id', v_id, 'chat_token', v_token);
end;
$$;

create or replace function public.get_chat_by_token(p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order record;
  v_msgs jsonb;
begin
  if p_token is null or length(p_token) < 16 then
    return null;
  end if;

  select id, customer_name, package_name, names, status, created_at
  into v_order from public.orders where chat_token = p_token;

  if not found then return null; end if;

  select coalesce(jsonb_agg(jsonb_build_object(
    'id', m.id, 'sender', m.sender, 'body', m.body,
    'attachment_url', m.attachment_url, 'attachment_type', m.attachment_type,
    'created_at', m.created_at
  ) order by m.created_at asc), '[]'::jsonb)
  into v_msgs from public.messages m where m.order_id = v_order.id;

  return jsonb_build_object(
    'order', jsonb_build_object(
      'customer_name', v_order.customer_name,
      'package_name', v_order.package_name,
      'names', v_order.names,
      'status', v_order.status,
      'created_at', v_order.created_at
    ),
    'messages', v_msgs
  );
end;
$$;

create or replace function public.send_chat_message(
  p_token text,
  p_body text,
  p_attachment_url text default null,
  p_attachment_type text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id uuid;
  v_msg_id uuid;
begin
  if p_token is null or length(p_token) < 16 then
    raise exception 'invalid token';
  end if;
  select id into v_order_id from public.orders where chat_token = p_token;
  if v_order_id is null then raise exception 'order not found'; end if;

  insert into public.messages (order_id, sender, body, attachment_url, attachment_type)
  values (v_order_id, 'client', p_body, p_attachment_url, p_attachment_type)
  returning id into v_msg_id;

  return jsonb_build_object('id', v_msg_id);
end;
$$;

grant execute on function public.submit_wesal_order(text,text,text,text,text,text,text,text,text,jsonb) to anon, authenticated;
grant execute on function public.get_chat_by_token(text) to anon, authenticated;
grant execute on function public.send_chat_message(text,text,text,text) to anon, authenticated;

-- 7. مخزن الصور والموسيقى (MP3) داخل Supabase Storage
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'wesal-media', 'wesal-media', true, 20971520,
  array['image/jpeg','image/png','image/webp','image/gif','audio/mpeg','audio/mp3','audio/wav','audio/ogg','audio/mp4','audio/x-m4a']
)
on conflict (id) do update set
  public = true,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public read wesal-media" on storage.objects;
drop policy if exists "Admin manage wesal-media" on storage.objects;
drop policy if exists "Clients upload chat media" on storage.objects;

create policy "Public read wesal-media"
  on storage.objects for select using (bucket_id = 'wesal-media');

create policy "Admin manage wesal-media"
  on storage.objects for all to authenticated
  using (bucket_id = 'wesal-media') with check (bucket_id = 'wesal-media');

create policy "Clients upload chat media"
  on storage.objects for insert to anon
  with check (bucket_id = 'wesal-media' and (storage.foldername(name))[1] = 'client-uploads');
