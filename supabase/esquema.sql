-- =====================================================================
-- Tekna · esquema inicial (MVP)
-- Pegar completo en Supabase > SQL Editor > New query > Run.
-- ANTES de correrlo: cambiá la clave de docente de la última línea.
-- =====================================================================

create extension if not exists pgcrypto;

-- Clave que piden los docentes para registrarse (nadie la lee desde la app)
create table public.config (
  id int primary key default 1 check (id = 1),
  clave_docente text not null
);

create table public.perfiles (
  id uuid primary key references auth.users on delete cascade,
  rol text not null check (rol in ('docente', 'alumno')),
  nombre text not null check (char_length(nombre) between 1 and 60),
  creado timestamptz not null default now()
);

create table public.cursos (
  id uuid primary key default gen_random_uuid(),
  docente_id uuid not null references public.perfiles on delete cascade,
  nombre text not null check (char_length(nombre) between 1 and 80),
  materia_id text not null,
  codigo text not null unique,
  creado timestamptz not null default now()
);

create table public.inscripciones (
  curso_id uuid references public.cursos on delete cascade,
  alumno_id uuid references public.perfiles on delete cascade,
  usuario text not null,
  creado timestamptz not null default now(),
  primary key (curso_id, alumno_id),
  unique (curso_id, usuario)
);

create table public.progreso (
  alumno_id uuid primary key references public.perfiles on delete cascade,
  datos jsonb not null default '{}',
  actualizado timestamptz not null default now()
);

-- Contenido editado por los docentes (reemplaza al que trae la app)
create table public.contenido (
  materia_id text primary key,
  datos jsonb not null,
  editado_por uuid references public.perfiles,
  actualizado timestamptz not null default now()
);

-- ---------- funciones de apoyo ----------
create or replace function public.es_docente() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from perfiles where id = auth.uid() and rol = 'docente')
$$;

create or replace function public.mis_cursos_docente() returns setof uuid
language sql stable security definer set search_path = public as $$
  select id from cursos where docente_id = auth.uid()
$$;

create or replace function public.mis_cursos_alumno() returns setof uuid
language sql stable security definer set search_path = public as $$
  select curso_id from inscripciones where alumno_id = auth.uid()
$$;

create or replace function public.mis_alumnos() returns setof uuid
language sql stable security definer set search_path = public as $$
  select i.alumno_id from inscripciones i join cursos c on c.id = i.curso_id
  where c.docente_id = auth.uid()
$$;

-- Clave de curso automática: 6 caracteres sin letras confusas (sin O, 0, I, 1)
create or replace function public.generar_codigo() returns text
language plpgsql set search_path = public as $$
declare abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text;
begin
  loop
    c := '';
    for i in 1..6 loop
      c := c || substr(abc, 1 + floor(random() * length(abc))::int, 1);
    end loop;
    exit when not exists (select 1 from cursos where codigo = c);
  end loop;
  return c;
end $$;

create or replace function public.poner_codigo() returns trigger
language plpgsql set search_path = public as $$
begin
  new.codigo := generar_codigo();
  return new;
end $$;

create trigger cursos_codigo before insert on public.cursos
for each row execute function public.poner_codigo();

-- ---------- acciones que llama la app ----------
create or replace function public.registrar_docente(p_nombre text, p_clave text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Sin sesión'; end if;
  if not exists (select 1 from config where clave_docente = p_clave) then
    raise exception 'Clave de docente incorrecta';
  end if;
  insert into perfiles (id, rol, nombre) values (auth.uid(), 'docente', p_nombre)
  on conflict (id) do nothing;
end $$;

create or replace function public.curso_por_codigo(p_codigo text)
returns table (nombre text, materia_id text)
language sql stable security definer set search_path = public as $$
  select nombre, materia_id from cursos where codigo = upper(trim(p_codigo))
$$;

create or replace function public.unirme_a_curso(p_codigo text, p_usuario text, p_nombre text) returns uuid
language plpgsql security definer set search_path = public as $$
declare cid uuid;
begin
  if auth.uid() is null then raise exception 'Sin sesión'; end if;
  select id into cid from cursos where codigo = upper(trim(p_codigo));
  if cid is null then raise exception 'La clave de curso no existe'; end if;
  insert into perfiles (id, rol, nombre) values (auth.uid(), 'alumno', p_nombre)
  on conflict (id) do nothing;
  insert into inscripciones (curso_id, alumno_id, usuario)
  values (cid, auth.uid(), lower(trim(p_usuario))) on conflict do nothing;
  insert into progreso (alumno_id) values (auth.uid()) on conflict do nothing;
  return cid;
end $$;

-- ---------- seguridad por fila ----------
alter table public.config enable row level security;
alter table public.perfiles enable row level security;
alter table public.cursos enable row level security;
alter table public.inscripciones enable row level security;
alter table public.progreso enable row level security;
alter table public.contenido enable row level security;

create policy "ver mi perfil y el de mis alumnos" on public.perfiles for select
  using (id = auth.uid() or id in (select public.mis_alumnos()));

create policy "ver mis cursos" on public.cursos for select
  using (docente_id = auth.uid() or id in (select public.mis_cursos_alumno()));
create policy "docente crea cursos" on public.cursos for insert
  with check (docente_id = auth.uid() and public.es_docente());
create policy "docente edita sus cursos" on public.cursos for update
  using (docente_id = auth.uid()) with check (docente_id = auth.uid());
create policy "docente borra sus cursos" on public.cursos for delete
  using (docente_id = auth.uid());

create policy "ver inscripciones" on public.inscripciones for select
  using (alumno_id = auth.uid() or curso_id in (select public.mis_cursos_docente()));
create policy "docente quita alumnos" on public.inscripciones for delete
  using (curso_id in (select public.mis_cursos_docente()));

create policy "ver progreso" on public.progreso for select
  using (alumno_id = auth.uid() or alumno_id in (select public.mis_alumnos()));
create policy "alumno guarda su progreso" on public.progreso for insert
  with check (alumno_id = auth.uid());
create policy "alumno actualiza su progreso" on public.progreso for update
  using (alumno_id = auth.uid()) with check (alumno_id = auth.uid());

create policy "todos leen el contenido" on public.contenido for select using (true);
create policy "docentes cargan contenido" on public.contenido for insert
  with check (public.es_docente() and editado_por = auth.uid());
create policy "docentes editan contenido" on public.contenido for update
  using (public.es_docente()) with check (public.es_docente() and editado_por = auth.uid());

-- ---------- permisos para la app (Supabase ya no los da solo en tablas nuevas) ----------
-- Las reglas por fila de arriba siguen decidiendo qué filas ve cada uno.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.perfiles, public.cursos, public.inscripciones, public.progreso, public.contenido to authenticated;
grant select on public.contenido to anon;
revoke all on public.config from anon, authenticated;
grant execute on all functions in schema public to anon, authenticated;

-- ---------- CAMBIÁ ESTA CLAVE antes de correr ----------
insert into public.config (clave_docente) values ('CAMBIAR-ESTA-CLAVE');
