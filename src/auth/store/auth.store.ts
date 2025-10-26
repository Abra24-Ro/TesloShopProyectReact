import type { User } from "@/interface/user.interface";
import { create } from "zustand";
import { loginAction } from "../actions/login.action";
import { registerAction } from "../actions/register.action";
import { checkAuthAction } from "../actions/auth.action";

type AuthStatue = "checking" | "authenticated" | "not-authenticated";

type AuthState = {
  //propiedades
  user: User | null;
  token: string | null;
  status: AuthStatue;
  //getters
  isAdmin: () => boolean;

  //actions
  login: (email: string, password: string) => Promise<boolean>;
  register: (
    email: string,
    password: string,
    fullName: string
  ) => Promise<boolean>;
  logout: () => void;
  checkAuthStatus: () => Promise<boolean>;
};

export const useAuthStore = create<AuthState>()((set, get) => ({
  //Implementacion del store

  user: null,
  token: null,
  status: "checking",

  //getters

  isAdmin: () => {
    const roles = get().user?.roles || [];

    return roles.includes("admin");
  },

  //actions
  login: async (email: string, password: string) => {
    try {
      const data = await loginAction(email, password);
      localStorage.setItem("token", data.token);

      set({
        user: data.user,
        token: data.token,
        status: "authenticated",
      });
      return true;
    } catch (error) {
      localStorage.removeItem("token");
      console.log(error);
      set({
        user: null,
        token: null,
        status: "not-authenticated",
      });
      return false;
    }
  },

  register: async (email: string, password: string, fullName: string) => {
    try {
      const data = await registerAction(email, password, fullName);
      localStorage.setItem("token", data.token);
      set({
        user: data.user,
        token: data.token,
        status: "authenticated",
      });
      return true;
    } catch (error) {
      localStorage.removeItem("token");
      console.log(error);
      set({
        user: null,
        token: null,
        status: "not-authenticated",
      });
      return false;
    }
  },
  logout: () => {
    localStorage.removeItem("token");
    set({
      user: null,
      token: null,
      status: "not-authenticated",
    });
  },

  checkAuthStatus: async () => {
    try {
      const { user, token } = await checkAuthAction();

      set({
        user,
        token,
        status: "authenticated",
      });
      return true;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      set({
        user: undefined,
        token: undefined,
        status: "not-authenticated",
      });
      return false;
    }
  },
}));
