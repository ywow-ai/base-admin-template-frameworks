import { type FC } from "react";
import { Outlet } from "react-router";
import Header from "./header";
import Aside from "./aside";

const Layouts: FC = () => {
  return (
    <div className="container mx-auto flex flex-col gap-2">
      <Header />
      <div className="flex">
        <Aside />
        <div className="flex flex-col w-full">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layouts;
