import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const jwtSecret = process.env.JWT_SECRET;

// Gera o token JWT
const generateToken = (payload) => {
  return jwt.sign(payload, jwtSecret, { expiresIn: "1d" });
};

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "Email já cadastrado!" });
    }

    const user = await User.create({ name, email, password });
    user.password = undefined;

    console.log(jwtSecret);
    const token = generateToken({ id: user._id });

    res.status(201).json({ user, token });
  } catch (err) {
    res.status(500).json({ message: "Erro no servidor" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(400).json({ message: "Usuário não encontrado" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Senha inválida" });
    }

    user.password = undefined;
    const token = generateToken({ id: user._id });

    res.json({ user, token });
  } catch (err) {
    res.status(500).json({ message: "Erro no servidor" });
  }
};
