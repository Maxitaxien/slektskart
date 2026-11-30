import { Outlet } from "react-router";
import { useAuth } from "../auth/AuthProvider";

export default function HomeRoute() {
  const { user, loading } = useAuth();
  if (user) {
    return <div>Temp!</div>;
  } else if (loading) {
    return <div>Loading lol</div>;
  } else {
    return (
      <div className="flex flex-col bg-eggshell my-20 m-auto pb-10 w-2/4 rounded-xl gap-8 items-center">
        <img src="slektskartv1.png" alt="Slektskart" />
        <Outlet />
      </div>
    );
  }
}
