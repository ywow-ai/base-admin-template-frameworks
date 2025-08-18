import { client } from "@/services/api";
import { authStore } from "@/stores/auth-store";
import type { FC, MouseEventHandler } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router";

type NavItem = {
  name: string;
  path?: string;
};

const navItems: (NavItem & { subItems?: NavItem[] })[] = [
  { name: "Dashboard", path: "/" },
  {
    name: "Data",
    subItems: [
      { name: "Users", path: "/users" },
      { name: "Transactions", path: "/transactions" },
      { name: "Products", path: "/products" },
      { name: "Reports", path: "/reports" },
    ],
  },
  { name: "Settings", path: "/settings" },
];

const Layouts: FC = () => {
  const { authData } = authStore();
  const navigate = useNavigate();
  const { clearAuthData } = authStore();

  const handleLogout: MouseEventHandler<HTMLButtonElement> = async () => {
    await client.post("/api/logout");
    clearAuthData();
    navigate("/login");
  };

  return (
    <div className="container mx-auto flex flex-col gap-2">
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
      <div className="flex">
        <aside className="w-64">
          <ul>
            {navItems.map((nav, x) =>
              nav.subItems ? (
                <li key={x}>
                  <button type="button">{nav.name}</button>
                  <div className="ml-4">
                    <ul>
                      {nav.subItems.map((sub, y) => (
                        <li key={`${x}${y}`}>
                          <NavLink
                            to={sub.path ?? "#"}
                            className="underline decoration-1 text-blue-600"
                          >
                            {sub.name}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={x}>
                  <NavLink
                    to={nav.path ?? "#"}
                    className="underline decoration-1 text-blue-600"
                    style={{ textUnderlineOffset: 2 }}
                  >
                    {nav.name}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </aside>
        <div className="flex flex-col w-full">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layouts;
