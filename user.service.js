export default class UserService {
  constructor(repo) {
    this.repo = repo;
  }

  register = async (user) => {
    const exists = await this.repo.getByEmail(user.email);
    if (exists) throw new Error("Usuario ya existe");

    return await this.repo.create(user);
  };
}