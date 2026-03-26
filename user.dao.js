import { UserModel } from "./models/user.model.js";

export default class UserDAO {
  getByEmail = (email) => UserModel.findOne({ email });
  create = (user) => UserModel.create(user);
  getById = (id) => UserModel.findById(id);
  update = (id, data) => UserModel.findByIdAndUpdate(id, data);
}