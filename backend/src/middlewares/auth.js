const jwt = require('jsonwebtoken');

function sacarToken(req) {
  const cabecera = req.headers.authorization || '';
  let token = null;
  if (cabecera.indexOf('Bearer ') === 0) {
    token = cabecera.slice(7);
  }
  return token;
}

function verificarToken(req, res, next) {
  const token = sacarToken(req);
  if (token === null) {
    res.status(401).json({ error: 'Debes iniciar sesion' });
    return;
  }
  let datos = null;
  try {
    datos = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    datos = null;
  }
  if (datos === null) {
    res.status(401).json({ error: 'Sesion caducada o token no valido' });
  } else {
    req.usuario = datos;
    next();
  }
}

function soloRol(rol) {
  return function (req, res, next) {
    if (req.usuario.rol === rol) {
      next();
    } else {
      res.status(403).json({ error: 'No tienes permiso' });
    }
  };
}

module.exports = { verificarToken, soloRol };
