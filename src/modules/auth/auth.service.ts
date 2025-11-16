import { UserModel, IUser } from "./auth.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "secret";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "8h";

export class AuthService {
  async register(name: string, email: string, password: string) {
    const exists = await UserModel.findOne({ email });
    if (exists) throw { status: 400, message: "Email already exists" };
    const hashed = await bcrypt.hash(password, 10);
    const user = await UserModel.create({ name, email, password: hashed });
    return user;
  }

  async login(email: string, password: string) {
    const user = await UserModel.findOne({ email });
    if (!user) throw { status: 400, message: "Invalid credentials" };
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw { status: 400, message: "Invalid credentials" };

    const token = jwt?.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    // return user sans password
    const safeUser = { id: user._id, name: user.name, email: user.email, role: user.role };
    return { user: safeUser, token };
  }
}
