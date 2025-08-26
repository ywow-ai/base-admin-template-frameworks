import type { FC } from "react";
import { useNavigate } from "react-router";

const NotFound: FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6 items-center justify-center min-h-screen">
      <h1 className="text-6xl">404</h1>
      <span>The page you are looking for does not exist.</span>
      <button
        onClick={() => {
          navigate(-1);
        }}
      >
        Back
      </button>
    </div>
  );
};

export default NotFound;
