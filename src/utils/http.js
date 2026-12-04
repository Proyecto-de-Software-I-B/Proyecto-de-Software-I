/**
 * Error de negocio/HTTP controlado para respuestas consistentes en la API.
 */
export class AppError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

/**
 * Lee y parsea el cuerpo JSON de una petición HTTP entrante.
 */
export async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw new AppError(400, 'El cuerpo de la solicitud no es un JSON válido.');
  }
}

/**
 * Envía una respuesta JSON con el código de estado indicado.
 */
export function sendJson(res, statusCode, data) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

/**
 * Extrae el token Bearer del encabezado Authorization.
 */
export function extractBearerToken(req) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return null;
  return header.slice(7).trim();
}

/**
 * Verifica que el usuario esté autenticado y opcionalmente tenga uno de los roles permitidos.
 */
export function requireRole(user, allowedRoles = []) {
  if (!user) {
    throw new AppError(401, 'Debe iniciar sesión para acceder a este recurso.');
  }
  if (!user.activo) {
    throw new AppError(403, 'Su cuenta se encuentra desactivada.');
  }
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.rol)) {
    throw new AppError(403, `Acceso denegado. Se requiere rol: ${allowedRoles.join(', ')}.`);
  }
}
