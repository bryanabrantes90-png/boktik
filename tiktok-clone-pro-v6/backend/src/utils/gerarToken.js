import jwt from "jsonwebtoken";

export default function gerarToken(usuario) {
  return jwt.sign(
    {
      id: usuario._id,
      nome: usuario.nome,
      email: usuario.email,
      isAdmin: !!usuario.isAdmin
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}
