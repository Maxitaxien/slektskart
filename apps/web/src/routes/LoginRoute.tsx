import LoginForm from "../components/auth/LoginForm";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { useAuth } from "../auth/AuthProvider";
import type { User } from "../types";
import { getUser } from "../api/auth";

export default function LoginRoute() {
  const { setUser } = useAuth();
  const { t } = useTranslation("common");

  async function loginAndRedirect() {
    const currentUser: User = await getUser();
    setUser(currentUser);
  }

  return (
    <div className="flex flex-col gap-8">
      <LoginForm onSuccess={loginAndRedirect} />
      <Link className="bg-lightbrown p-2 rounded-md" to="/register">
        {t("home.registerButton")}
      </Link>
    </div>
  );
}

// TODO: set user in context
// Either redirect or setup a nice flow which just loads the content on the app page instead of showing login/register form?
// This could then be handled in the HomeRoute, which reads the context and renders conditionally
