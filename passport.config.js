import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import { UserModel } from "../dao/dao/user.model.js";
import { createHash, isValidPassword } from "../utils/bcrypt.js";

const cookieExtractor = req => req?.cookies?.jwt;

export const initializePassport = () => {

  passport.use("register", new LocalStrategy(
    { usernameField: "email", passReqToCallback: true },
    async (req, username, password, done) => {

      const exists = await UserModel.findOne({ email: username });
      if (exists) return done(null, false);

      const user = await UserModel.create({
        ...req.body,
        email: username,
        password: createHash(password)
      });

      done(null, user);
    }
  ));

  passport.use("login", new LocalStrategy(
    { usernameField: "email" },
    async (username, password, done) => {

      const user = await UserModel.findOne({ email: username });
      if (!user) return done(null, false);

      if (!isValidPassword(user, password)) return done(null, false);

      done(null, user);
    }
  ));

  passport.use("jwt", new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
      secretOrKey: process.env.JWT_SECRET
    },
    (payload, done) => done(null, payload.user)
  ));
};