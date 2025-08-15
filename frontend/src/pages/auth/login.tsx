import { authStore } from "@/stores/auth-store";
import type { FC } from "react";
import { useNavigate } from "react-router";

const Login: FC = () => {
  const { setAuthData } = authStore();
  const navigate = useNavigate();

  const dummy = {
    id: 1,
    username: "jdoe",
    name: "John Doe",
    email: "jdoe@example.com",
    role: "admin",
    avatar: "https://example.com/avatar.jpg",
    created_at: "2025-08-14T08:00:00Z",
    updated_at: "2025-08-14T08:00:00Z",
  };

  const handle = () => {
    setAuthData(dummy);
    navigate("/");
  };

  return (
    <div className="flex flex-col gap-6 items-center justify-center min-h-screen">
      <pre className="bg-gray-100 p-4 rounded shadow">
        {JSON.stringify(dummy, null, 2)}
      </pre>

      <button
        type="button"
        className="bg-indigo-500 hover:bg-indigo-400 transition-colors duration-200 py-3 px-5 text-white font-bold cursor-pointer"
        onClick={handle}
      >
        Login
      </button>
    </div>
  );
};

export default Login;
