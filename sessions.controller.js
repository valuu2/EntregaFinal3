import jwt from "jsonwebtoken";
import { generateToken } from "../utils/jwt.js";
import { transporter } from "../utils/mailer.js";
import { UserModel } from "../dao/dao/user.model.js";
import { createHash, isValidPassword } from "../utils/bcrypt.js";
import UserDTO from "../dto/user.dto.js";

export const register = (req, res) => {
  res.send("Usuario creado");
};

export const login = (req, res) => {
  const token = generateToken(req.user);
  res.cookie("jwt", token, { httpOnly: true });
  res.send({ status: "success", token });
};

export const current = (req, res) => {
  const user = new UserDTO(req.user);
  res.send(user);
};

export const forgotPassword = async (req, res) => {
  try {
    const user = await UserModel.findOne({ email: req.body.email });

    if (!user) {
      return res.status(404).send("Usuario no encontrado");
    }

    const token = jwt.sign(
      { email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    const link = `http://localhost:3000/reset-password?token=${token}`;

    await transporter.sendMail({
      to: user.email,
      subject: "Recuperar contraseña",
      html: `<a href="${link}">Restablecer contraseña</a>`
    });

    res.send("Mail enviado");
  } catch (error) {
    res.status(500).send("Error al enviar mail");
  }
};

// RESET PASSWORD
export const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await UserModel.findOne({ email: decoded.email });

    if (!user) {
      return res.status(404).send("Usuario no encontrado");
    }

    if (isValidPassword(user, newPassword)) {
      return res.send("No podés usar la misma contraseña");
    }

    user.password = createHash(newPassword);
    await user.save();

    res.send("Contraseña actualizada");
  } catch (error) {
    res.status(500).send("Token inválido o expirado");
  }
};