import { useState, FormEvent } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import { z } from "zod";

import Layout from "@/components/Layout/layout";
import Title from "@/components/Layout/title";
import Button from "@/components/Button/Button";
import { authService } from "@/services/authService";

const registerSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters"),

  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),

  confirmPassword: z
    .string()
    .min(6, "Confirm password is required"),
}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  }
);

type RegisterData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const result = registerSchema.safeParse({
      name,
      email,
      password,
      confirmPassword,
    });

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    const data: RegisterData = result.data;

    try {
      setLoading(true);

      await authService.register(data.name, data.email, data.password);

      setSuccess(
        "Registration successful. Redirecting to login..."
      );

      setTimeout(() => {
        router.push("/login");
      }, 1000);

    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message ||
          "Registration failed."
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
      <Title page="Registration" />

      <Layout>
        <div className="form-container">

          <h1>Create Account</h1>

          <form onSubmit={handleSubmit}>

            <div>
              <label>Name</label>

              <input
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                placeholder="Enter your name"
                disabled={loading}
              />
            </div>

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
                placeholder="Enter password"
                disabled={loading}
              />
            </div>

            <div>
              <label>Confirm Password</label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                placeholder="Confirm password"
                disabled={loading}
              />
            </div>

            {error && (
              <p className="error">
                {error}
              </p>
            )}

            {success && (
              <p className="success">
                {success}
              </p>
            )}

            <Button
              text={
                loading
                  ? "Registering..."
                  : "Register"
              }
              type="submit"
              disabled={loading}
            />

          </form>

        </div>
      </Layout>
    </>
  );
}
