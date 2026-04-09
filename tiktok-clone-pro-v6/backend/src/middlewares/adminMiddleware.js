export default function adminMiddleware(req, res, next) {
  if (!req.usuario?.isAdmin) {
    return res.status(403).json({ message: "Acesso negado. Somente admin." });
  }

  next();
}
