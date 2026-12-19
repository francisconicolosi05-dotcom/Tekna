/* =====================================================================
   Tekna · conexión con el servidor (Supabase)
   La clave de abajo es la "publishable": es pública y va en la app.
   La seguridad la ponen las reglas por fila del esquema (supabase/esquema.sql).
   Si el servidor no responde (por ejemplo, sin internet), la app sigue
   funcionando en modo local y guarda todo en el dispositivo.
   ===================================================================== */
(function () {
  const CFG = {
    url: 'https://simhigfljbaqqwognxcl.supabase.co',
    key: 'sb_publishable_qLzpWPaBArp5Abs12lz6PQ__fzZqtH8',
    dominio: 'alumnos.tekna.app' // email interno de los alumnos: usuario.CLAVE@dominio
  };

  const SRV = { ok: false, sesion: null, perfil: null, cursos: [] };
  let sb = null;

  const limpiarUsuario = u => String(u || '').trim().toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  const limpiarCodigo = c => String(c || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  const emailAlumno = (usuario, codigo) => `${limpiarUsuario(usuario)}.${limpiarCodigo(codigo).toLowerCase()}@${CFG.dominio}`;
  const pinAClave = pin => 'od-' + String(pin) + '-pin'; // Supabase pide al menos 6 caracteres

  function traducir(err) {
    const m = (err && (err.message || err.error_description || String(err))) || 'Error';
    if (/Invalid login credentials/i.test(m)) return 'Usuario, clave de curso o PIN incorrectos.';
    if (/already registered|already exists/i.test(m)) return 'Ese usuario ya existe en este curso. Probá "Ya tengo cuenta".';
    if (/Email not confirmed/i.test(m)) return 'Falta apagar "Confirm email" en Supabase.';
    if (/duplicate key.*usuario/i.test(m)) return 'Ese nombre de usuario ya está tomado en el curso.';
    if (/Password should be/i.test(m)) return 'La contraseña es muy corta (mínimo 6 caracteres).';
    if (/signups? (are |is )?(disabled|not allowed)/i.test(m)) return 'El servidor no permite registrarse: en Supabase activá "Allow new users to sign up" y el proveedor Email.';
    if (/rate limit/i.test(m)) return 'Demasiados intentos seguidos. Esperá un minuto.';
    if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return 'No hay conexión con el servidor.';
    return m;
  }
  const chk = r => { if (r.error) throw new Error(traducir(r.error)); return r.data; };

  function conTiempo(p, ms) {
    return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('tiempo')), ms))]);
  }

  /* ---------- arranque ---------- */
  SRV.init = async function () {
    if (!window.supabase || !window.supabase.createClient) return false;
    try {
      // prueba rápida con fetch directo: falla enseguida si no hay red o el sitio no deja salir
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
      const pr = await fetch(CFG.url + '/rest/v1/contenido?select=materia_id&limit=1', { headers: { apikey: CFG.key }, signal: ctl.signal });
      clearTimeout(t);
      if (!pr.ok && pr.status !== 401 && pr.status !== 404) return false;
      sb = window.supabase.createClient(CFG.url, CFG.key, {
        auth: { persistSession: true, autoRefreshToken: true, storageKey: 'tekna.auth' }
      });
      SRV.ok = true;
      const s = await sb.auth.getSession();
      SRV.sesion = s.data.session;
      if (SRV.sesion) await SRV.cargarPerfil();
    } catch (e) { SRV.ok = false; }
    return SRV.ok;
  };

  SRV.cargarPerfil = async function () {
    const uid = SRV.sesion && SRV.sesion.user.id;
    if (!uid) { SRV.perfil = null; SRV.cursos = []; return null; }
    const p = await sb.from('perfiles').select('id, rol, nombre').eq('id', uid).maybeSingle();
    SRV.perfil = p.data || null;
    SRV.errorPerfil = p.error ? (p.error.message || String(p.error)) : null;
    if (SRV.perfil && SRV.perfil.rol === 'alumno') {
      const r = await sb.from('inscripciones').select('usuario, cursos(id, nombre, materia_id, codigo)').eq('alumno_id', uid);
      SRV.cursos = (r.data || []).map(x => Object.assign({ usuario: x.usuario }, x.cursos)).filter(x => x.id);
    } else if (SRV.perfil) {
      SRV.cursos = await SRV.misCursos();
    }
    return SRV.perfil;
  };

  /* ---------- alumnos: clave de curso + usuario + PIN ---------- */
  SRV.cursoPorCodigo = async function (codigo) {
    const d = chk(await sb.rpc('curso_por_codigo', { p_codigo: limpiarCodigo(codigo) }));
    return d && d[0] || null;
  };

  SRV.alumnoRegistro = async function ({ codigo, usuario, nombre, pin }) {
    codigo = limpiarCodigo(codigo); usuario = limpiarUsuario(usuario);
    if (codigo.length !== 6) throw new Error('La clave de curso tiene 6 caracteres.');
    if (usuario.length < 3) throw new Error('El usuario necesita al menos 3 letras o números.');
    if (!/^\d{6}$/.test(String(pin))) throw new Error('El PIN tiene que ser de 6 números.');
    const curso = await SRV.cursoPorCodigo(codigo);
    if (!curso) throw new Error('Esa clave de curso no existe. Revisala con tu profe.');
    const r = chk(await sb.auth.signUp({ email: emailAlumno(usuario, codigo), password: pinAClave(pin), options: { data: { nombre } } }));
    if (!r.session) throw new Error('Falta apagar "Confirm email" en Supabase.');
    SRV.sesion = r.session;
    chk(await sb.rpc('unirme_a_curso', { p_codigo: codigo, p_usuario: usuario, p_nombre: nombre }));
    await SRV.cargarPerfil();
    return SRV.perfil;
  };

  SRV.alumnoEntrar = async function ({ codigo, usuario, pin }) {
    const r = chk(await sb.auth.signInWithPassword({ email: emailAlumno(usuario, codigo), password: pinAClave(pin) }));
    SRV.sesion = r.session;
    await SRV.cargarPerfil();
    if (!SRV.perfil) throw new Error('La cuenta existe pero no está en ningún curso.');
    return SRV.perfil;
  };

  /* ---------- docentes: email + contraseña (+ clave docente al registrarse) ---------- */
  SRV.docenteRegistro = async function ({ email, clave, nombre, claveDocente }) {
    email = String(email).trim();
    let r = await sb.auth.signUp({ email, password: clave, options: { data: { nombre } } });
    // si la cuenta ya existía (un intento anterior que no terminó), entra con esa misma contraseña y completa el registro
    if (r.error && /already registered|already exists/i.test(r.error.message || '')) {
      r = await sb.auth.signInWithPassword({ email, password: clave });
      if (r.error) throw new Error('Ese mail ya tiene cuenta, pero la contraseña no coincide.');
    }
    r = chk(r);
    if (!r.session) throw new Error('Falta apagar "Confirm email" en Supabase.');
    SRV.sesion = r.session;
    const x = await sb.rpc('registrar_docente', { p_nombre: nombre, p_clave: claveDocente });
    if (x.error) { await sb.auth.signOut(); SRV.sesion = null; throw new Error(traducir(x.error)); }
    await SRV.cargarPerfil();
    if (!SRV.perfil) throw new Error('La clave de docente fue aceptada, pero el servidor no devuelve tu perfil' + (SRV.errorPerfil ? ' (' + SRV.errorPerfil + ')' : '') + '. Revisá que el SQL se haya corrido completo.');
    return SRV.perfil;
  };

  SRV.docenteEntrar = async function ({ email, clave }) {
    const r = chk(await sb.auth.signInWithPassword({ email: String(email).trim(), password: clave }));
    SRV.sesion = r.session;
    await SRV.cargarPerfil();
    if (!SRV.perfil) { await sb.auth.signOut(); SRV.sesion = null; throw new Error('Esta cuenta no terminó el registro. Tocá "Primera vez" y completá con el mismo mail y contraseña, tu nombre y la clave de docente.' + (SRV.errorPerfil ? ' (Detalle: ' + SRV.errorPerfil + ')' : '')); }
    return SRV.perfil;
  };

  SRV.salir = async function () {
    clearTimeout(tGuardar);
    if (pendiente) await enviar();
    try { await sb.auth.signOut(); } catch (e) {}
    SRV.sesion = null; SRV.perfil = null; SRV.cursos = [];
  };

  /* ---------- progreso del alumno ---------- */
  SRV.getProgreso = async function () {
    const r = await sb.from('progreso').select('datos').eq('alumno_id', SRV.sesion.user.id).maybeSingle();
    return r.data ? r.data.datos : null;
  };

  let tGuardar = null, pendiente = null;
  async function enviar() {
    const datos = pendiente; pendiente = null;
    if (!datos || !SRV.sesion) return;
    const r = await sb.from('progreso').upsert({ alumno_id: SRV.sesion.user.id, datos, actualizado: new Date().toISOString() });
    if (r.error) { pendiente = pendiente || datos; SRV.onError && SRV.onError(traducir(r.error)); }
  }
  SRV.guardarProgreso = function (datos) {
    if (!SRV.ok || !SRV.perfil || SRV.perfil.rol !== 'alumno') return;
    pendiente = JSON.parse(JSON.stringify(datos));
    clearTimeout(tGuardar);
    tGuardar = setTimeout(enviar, 1500);
  };
  addEventListener('pagehide', () => { if (pendiente) enviar(); });

  /* ---------- panel docente ---------- */
  SRV.misCursos = async function () {
    return chk(await sb.from('cursos').select('id, nombre, materia_id, codigo, creado')
      .eq('docente_id', SRV.sesion.user.id).order('creado'));
  };
  SRV.crearCurso = async function ({ nombre, materia_id }) {
    const d = chk(await sb.from('cursos').insert({ docente_id: SRV.sesion.user.id, nombre, materia_id, codigo: 'x' })
      .select('id, nombre, materia_id, codigo, creado').single());
    SRV.cursos = await SRV.misCursos();
    return d;
  };
  SRV.borrarCurso = async function (id) {
    chk(await sb.from('cursos').delete().eq('id', id));
    SRV.cursos = await SRV.misCursos();
  };
  SRV.alumnosDe = async function (cursoId) {
    const ins = chk(await sb.from('inscripciones').select('alumno_id, usuario, creado, perfiles(nombre)').eq('curso_id', cursoId).order('usuario'));
    const ids = ins.map(x => x.alumno_id);
    const pr = ids.length ? chk(await sb.from('progreso').select('alumno_id, datos, actualizado').in('alumno_id', ids)) : [];
    const byId = {}; pr.forEach(p => { byId[p.alumno_id] = p; });
    return ins.map(x => ({
      id: x.alumno_id, usuario: x.usuario, nombre: x.perfiles ? x.perfiles.nombre : x.usuario,
      datos: (byId[x.alumno_id] || {}).datos || {}, actualizado: (byId[x.alumno_id] || {}).actualizado || null
    }));
  };
  SRV.quitarAlumno = async function (cursoId, alumnoId) {
    chk(await sb.from('inscripciones').delete().eq('curso_id', cursoId).eq('alumno_id', alumnoId));
  };

  /* ---------- contenido editado por docentes ---------- */
  SRV.cargarContenido = async function () {
    const r = await sb.from('contenido').select('materia_id, datos, actualizado');
    return r.error ? [] : r.data;
  };
  SRV.guardarContenido = async function (materia_id, datos) {
    chk(await sb.from('contenido').upsert({ materia_id, datos, editado_por: SRV.sesion.user.id, actualizado: new Date().toISOString() }));
  };
  SRV.borrarContenido = async function (materia_id) {
    // vuelve al contenido original de la app: se guarda vacío y la app lo ignora
    chk(await sb.from('contenido').upsert({ materia_id, datos: {}, editado_por: SRV.sesion.user.id, actualizado: new Date().toISOString() }));
  };

  SRV.limpiarUsuario = limpiarUsuario;
  SRV.limpiarCodigo = limpiarCodigo;
  window.SRV = SRV;
})();
