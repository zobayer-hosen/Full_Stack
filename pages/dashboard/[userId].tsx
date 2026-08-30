import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";

import Layout from "@/components/Layout/layout";
import Title from "@/components/Layout/title";

interface User {
  id: string;
  name: string;
  email: string;
}

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!router.isReady) return;

    const { userId } = router.query;

    if (!userId || typeof userId !== "string") {
      return;
    }

    const fetchUser = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_ENDPOINT}/users/${userId}`
        );

        setUser(response.data);

      } catch (error: any) {
        if (axios.isAxiosError(error)) {
          setError(
            error.response?.data?.message ||
            "Failed to load user profile."
          );
        } else {
          setError("Something went wrong.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();

  }, [router.isReady, router.query]);

  return (
    <>
      <Title page="Dashboard" />

      <Layout>

        <h1>Dashboard</h1>

        {loading && (
          <p>Loading profile...</p>
        )}

        {error && (
          <p className="error">
            {error}
          </p>
        )}

        {user && (
          <div className="profile-card">

            <h2>Welcome, {user.name}</h2>

            <p>
              <strong>User ID:</strong>{" "}
              {user.id}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {user.email}
            </p>

          </div>
        )}

      </Layout>
    </>
  );
}
