import { ROLES } from '../db/store.js';
import { hashPassword } from '../utils/auth-token.js';
import { AppError, requireRole } from '../utils/http.js';
import { sanitizeUser } from './hu01-auth.js';

const ROLES_VALIDOS = Object.values(ROLES);

/**
 * HU-09: Lista y filtra usuarios registrados (solo Administrador).
 */
export function listarUsuarios(store, usuario, { busqueda = '', rol = '' } = {}) {
  requireRole(usuario, [ROLES.ADMINISTRADOR]);

  const termino = String(busqueda || '').trim().toLowerCase();

  return store.data.usuarios
    .filter((u) => {
      const coincideRol = !rol || u.rol === rol;
      const coincideTexto =
        !termino ||
        u.nombre.toLowerCase().includes(termino) ||
        u.correo.toLowerCase().includes(termino);
      return coincideRol && coincideTexto;
    })
    .map(sanitizeUser);
}

/**
 * HU-09: Crea un nuevo usuario y le asigna su rol dentro del sistema.
 */
export function crearUsuario(
  store,
  usuario,
  { nombre, correo, password, rol, activo = true }
) {
  requireRole(usuario, [ROLES.ADMINISTRADOR]);

  const nombreLimpio = String(nombre || '').trim();
  const correoNorm = String(correo || '').trim().toLowerCase();
  const passStr = String(password || '');

  if (!nombreLimpio || !correoNorm || !passStr) {
    throw new AppError(400, 'Nombre, correo y contraseña iniciales son obligatorios.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoNorm)) {
    throw new AppError(400, 'El formato del correo electrónico no es válido.');
  }
  if (passStr.length < 6) {
    throw new AppError(400, 'La contraseña debe tener al menos 6 caracteres.');
  }
  if (!ROLES_VALIDOS.includes(rol)) {
    throw new AppError(400, `Rol inválido. Roles permitidos: ${ROLES_VALIDOS.join(', ')}.`);
  }

  const duplicado = store.data.usuarios.some((u) => u.correo.toLowerCase() === correoNorm);
  if (duplicado) {
    throw new AppError(409, `Ya existe un usuario registrado con el correo ${correoNorm}.`);
  }

  const nuevoUsuario = {
    id: store.nextId('u'),
    nombre: nombreLimpio,
    correo: correoNorm,
    rol,
    activo: Boolean(activo),
    passwordHash: hashPassword(passStr),
  };

  store.data.usuarios.push(nuevoUsuario);
  store.save();
  return sanitizeUser(nuevoUsuario);
}

/**
 * HU-09: Actualiza datos básicos, rol, estado (activo/inactivo) o contraseña de un usuario.
 */
export function actualizarUsuario(
  store,
  usuario,
  { usuarioId, nombre, rol, activo, password }
) {
  requireRole(usuario, [ROLES.ADMINISTRADOR]);

  const objetivo = store.data.usuarios.find((u) => u.id === usuarioId);
  if (!objetivo) {
    throw new AppError(404, 'El usuario indicado no existe.');
  }

  if (nombre !== undefined) {
    const nombreLimpio = String(nombre).trim();
    if (!nombreLimpio) throw new AppError(400, 'El nombre no puede estar vacío.');
    objetivo.nombre = nombreLimpio;
  }

  if (rol !== undefined) {
    if (!ROLES_VALIDOS.includes(rol)) {
      throw new AppError(400, `Rol inválido. Roles permitidos: ${ROLES_VALIDOS.join(', ')}.`);
    }
    objetivo.rol = rol;
  }

  if (typeof activo === 'boolean') {
    if (objetivo.id === usuario.id && !activo) {
      throw new AppError(400, 'No puedes desactivar tu propia cuenta de administrador.');
    }
    objetivo.activo = activo;
  }

  if (password !== undefined && String(password).length > 0) {
    if (String(password).length < 6) {
      throw new AppError(400, 'La nueva contraseña debe tener al menos 6 caracteres.');
    }
    objetivo.passwordHash = hashPassword(String(password));
  }

  store.save();
  return sanitizeUser(objetivo);
}
