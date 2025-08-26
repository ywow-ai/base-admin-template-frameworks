import type { FC, MouseEventHandler } from "react";
import { Link, useNavigate } from "react-router";
import { client } from "@/services/api";
import { authStore } from "@/stores/auth-store";

const Header: FC = () => {
  const { authData, clearAuthData } = authStore();
  const navigate = useNavigate();

  const handleLogout: MouseEventHandler<HTMLButtonElement> = async () => {
    await client.post("/api/logout");
    clearAuthData();
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between border-b pt-1.5">
      <Link to="/" className="underline decoration-1">
        Vite + React + TS
      </Link>
      <div className="flex items-center gap-2">
        <span className="underline decoration-1">
          {authData?.email ?? "email-not-found"}
        </span>
        <span>|</span>
        <button
          type="button"
          className="underline decoration-1 cursor-pointer"
          onClick={handleLogout}
        >
          logout
        </button>
      </div>
    </header>
  );
};

export default Header;
