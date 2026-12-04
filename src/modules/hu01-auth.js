import { ROLES } from '../db/store.js';
import { signToken, verifyPassword, verifyToken } from '../utils/auth-token.js';
import { AppError } from '../utils/http.js';

const RUTA_POR_ROL = Object.freeze({
  [ROLES.ESTUDIANTE]: '/panel/estudiante',
  [ROLES.DOCENTE]: '/panel/docente',
  [ROLES.COORDINADOR]: '/panel/coordinador',
  [ROLES.ADMINISTRADOR]: '/panel/administrador',
});

/**
 * Elimina campos sensibles antes de exponer un usuario fuera del servidor.
 */
export function sanitizeUser(usuario) {
  if (!usuario) return null;
  const { passwordHash, ...safe } = usuario;
  return safe;
}

/**
 * HU-01: Autentica a un usuario registrado y retorna su token y ruta de inicio según rol.
 */
export function iniciarSesion(store, { correo, password }) {
  const emailNorm = String(correo || '').trim().toLowerCase();
  const passNorm = String(password || '');

  if (!emailNorm || !passNorm) {
    throw new AppError(400, 'Debe ingresar correo electrónico y contraseña.');
  }

  const usuario = store.data.usuarios.find(
    (u) => u.correo.toLowerCase() === emailNorm
  );

  if (!usuario || !verifyPassword(passNorm, usuario.passwordHash)) {
    throw new AppError(401, 'Credenciales inválidas.');
  }

  if (!usuario.activo) {
    throw new AppError(403, 'La cuenta de usuario se encuentra inactiva. Contacte al administrador.');
  }

  const token = signToken({
    sub: usuario.id,
    rol: usuario.rol,
    correo: usuario.correo,
  });

  return {
    token,
    usuario: sanitizeUser(usuario),
    rutaInicio: RUTA_POR_ROL[usuario.rol] || '/panel',
  };
}

/**
 * HU-01: Revoca el token actual para cerrar la sesión de forma explícita.
 */
export function cerrarSesion(store, token) {
  if (!token) {
    throw new AppError(400, 'No se proporcionó un token de sesión.');
  }
  if (!store.data.tokensRevocados.includes(token)) {
    store.data.tokensRevocados.push(token);
    store.save();
  }
  return { mensaje: 'Sesión cerrada correctamente.' };
}

/**
 * Resuelve el usuario autenticado a partir de un token Bearer válido y activo.
 */
export function autenticarPorToken(store, token) {
  if (!token) return null;
  if (store.data.tokensRevocados.includes(token)) return null;

  const payload = verifyToken(token);
  if (!payload || !payload.sub) return null;

  const usuario = store.data.usuarios.find((u) => u.id === payload.sub);
  if (!usuario || !usuario.activo) return null;

  return usuario;
}
