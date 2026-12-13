-- A product can list several flavours: [{ "ar": "...", "zh": "...", "color": "#RRGGBB" }]
alter table public.products add column if not exists flavors jsonb not null default '[]'::jsonb;
alter table public.products drop constraint if exists products_flavors_is_array;
alter table public.products add constraint products_flavors_is_array check (jsonb_typeof(flavors) = 'array');
