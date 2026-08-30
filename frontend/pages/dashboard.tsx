import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { authService } from "@/services/authService";
import Layout from "@/components/Layout/layout";
import Title from "@/components/Layout/title";
import Button from "@/components/Button/Button";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Client-side route protection check
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    // 2. Fetch authenticated user profile details from backend
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const data = await authService.getProfile();
        setProfile(data);
      } catch (err: any) {
        setError(
          err.response?.data?.message ||
          "Failed to load user profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  const handleLogout = () => {
    // Clear storage and redirect
    localStorage.removeItem("token");
    setProfile(null);
    router.push("/login");
  };

  return (
    <>
      <Title page="Dashboard" />

      <Layout>
        <div className="form-container">
          <h1>User Dashboard</h1>
          <hr style={{ margin: "15px 0", borderColor: "#eaeaea" }} />

          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <div>
              <p className="error">{error}</p>
              <Button text="Login Again" onClick={handleLogout} />
            </div>
          ) : profile ? (
            <div>
              <p style={{ fontSize: "1.1rem", marginBottom: "15px" }}>
                Welcome, <strong>{profile.name}</strong>
              </p>
              <p style={{ margin: "5px 0" }}>
                <strong>Email:</strong> {profile.email}
              </p>
              <p style={{ margin: "5px 0 20px 0" }}>
                <strong>Role:</strong> {profile.role}
              </p>

              <Button text="Logout" onClick={handleLogout} />
            </div>
          ) : null}
        </div>
      </Layout>
    </>
  );
}
