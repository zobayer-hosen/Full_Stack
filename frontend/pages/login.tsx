import { useState, FormEvent } from "react";
import { useRouter } from "next/router";
import { z } from "zod";
import axios from "axios";

import Layout from "@/components/Layout/layout";
import Title from "@/components/Layout/title";
import Button from "@/components/Button/Button";
import { authService } from "@/services/authService";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address"),

  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

type LoginData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
    
  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");

    const result = loginSchema.safeParse({
      email,
      password,
    });

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    const data: LoginData = result.data;

    try {
      setLoading(true);

      const response = await authService.login(data.email, data.password);

      console.log("Login Response:", response);

      const token = response.accessToken;
      if (!token) {
        setError("Access token was not returned by backend.");
        return;
      }

      localStorage.setItem("token", token);
      router.push("/dashboard");

    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message ||
          "Invalid email or password."
        );
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Title page="Login" />

      <Layout>
        <div className="form-container">

          <h1>Login</h1>

          <form onSubmit={handleSubmit}>

            <div>
              <label>Email</label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="Enter your email"
                disabled={loading}
              />
            </div>

            <div>
              <label>Password</label>

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="Enter your password"
                disabled={loading}
              />
            </div>

            {error && (
              <p className="error">
                {error}
              </p>
            )}

            <Button
              text={loading ? "Logging in..." : "Login"}
              type="submit"
              disabled={loading}
            />

          </form>

        </div>
      </Layout>
    </>
  );
}
