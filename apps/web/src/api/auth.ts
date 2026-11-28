import { api } from "./client";
import type { User } from "../types";

interface UserCreate {
  email: string;
  password: string;
  display_name: string;
}

export async function handleLogin(
  email: string,
  password: string,
): Promise<void> {
  // call throws error if login is unsuccessful, so the result of a successful call is not important
  await api("/api/auth/login", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });
}

export async function handleRegister(
  email: string,
  password: string,
  displayName: string,
): Promise<UserCreate> {
  return api("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
      display_name: displayName,
    }),
  });
}

export async function getUser(): Promise<User> {
  return await api("/api/auth/me", {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });
}
