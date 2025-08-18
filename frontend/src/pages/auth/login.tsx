import { client } from "@/services/api";
import { useState, type FC, type FormEventHandler } from "react";
import { useNavigate } from "react-router";

type LoginForm = { email: string; password: string };

const Login: FC = () => {
  const navigate = useNavigate();
  const [loginForm, setLoginForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const handleLogin: FormEventHandler<HTMLFormElement> = async (e) => {
    try {
      e.preventDefault();
      await client.get("/sanctum/csrf-cookie");
      await client.post("/api/login", loginForm);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex flex-col gap-6 items-center justify-center min-h-screen">
      <form
        onSubmit={handleLogin}
        className="flex flex-col items-center justify-center gap-6"
      >
        <div className="flex flex-col gap-2">
          <div className="flex flex-col">
            <label htmlFor="email">email</label>
            <input
              type="email"
              name="email"
              id="email"
              className="border p-1"
              required={true}
              value={loginForm.email}
              onChange={({ currentTarget: { value } }) =>
                setLoginForm((prev) => ({ ...prev, email: value }))
              }
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="password">password</label>
            <input
              type="password"
              name="password"
              id="password"
              className="border p-1"
              required={true}
              value={loginForm.password}
              onChange={({ currentTarget: { value } }) =>
                setLoginForm((prev) => ({ ...prev, password: value }))
              }
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-black hover:bg-black/70 transition-colors duration-200 py-3 px-5 text-white font-bold cursor-pointer"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
