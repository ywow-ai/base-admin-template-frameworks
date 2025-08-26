import { useEffect, useState, type FC } from "react";
import { NavLink, useLocation } from "react-router";
import { navItems } from "./nav-items";
import clsx from "clsx";
import { GoChevronRight } from "react-icons/go";

type NavState = { active: number | null; expand: number | null };

const Aside: FC = () => {
  const { pathname } = useLocation();
  const [navState, setNavState] = useState<NavState>({
    active: null,
    expand: null,
  });

  useEffect(() => {
    for (const [x, items] of navItems.entries()) {
      if (
        items.path === pathname ||
        items.subItems?.some(({ path }) => pathname === path)
      ) {
        setNavState({ active: x, expand: x });
        break;
      }
    }
  }, [pathname]);

  return (
    <aside className="w-64 pr-6">
      <ul>
        {navItems.map((nav, x) =>
          nav.subItems ? (
            <li key={x}>
              <button
                type="button"
                className={clsx(
                  "cursor-pointer flex items-center justify-between w-full transition-colors duration-300 hover:bg-gray-200",
                  navState.active === x ? "" : "text-blue-600"
                )}
                onClick={() => {
                  setNavState(({ active, expand }) => ({
                    expand: expand === x ? null : x,
                    active,
                  }));
                }}
              >
                <span>{nav.name}</span>
                <GoChevronRight
                  className={clsx(
                    "transition-transform duration-300",
                    navState.expand === x ? "rotate-90" : ""
                  )}
                />
              </button>
              <div
                className={clsx(
                  "grid duration-300 transition-[grid-template-rows] ease-in-out",
                  navState.expand === x ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <ul className="overflow-hidden">
                  {nav.subItems.map((sub, y) => (
                    <li key={`${x}${y}`}>
                      <NavLink
                        to={sub.path ?? "#"}
                        className={({ isActive }) =>
                          clsx(
                            "pl-4 decoration-1 flex items-center justify-between w-full transition-colors duration-300 hover:bg-gray-200",
                            isActive ? "underline" : "text-blue-600"
                          )
                        }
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
                className={({ isActive }) =>
                  clsx(
                    "decoration-1 flex items-center justify-between w-full transition-colors duration-300 hover:bg-gray-200",
                    isActive ? "underline" : "text-blue-600"
                  )
                }
              >
                {nav.name}
              </NavLink>
            </li>
          )
        )}
      </ul>
    </aside>
  );
};

export default Aside;
