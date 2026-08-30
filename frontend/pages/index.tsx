import Layout from "@/components/Layout/layout";
import Title from "@/components/Layout/title";

export default function Home() {
  return (
    <>
      <Title page="Home" />

      <Layout>
        <div className="hero">
          <h1>Welcome to Our Application</h1>

          <p>
            A simple Next.js application with Login,
            Registration and Dashboard.
          </p>

          <div className="buttons">
            <a href="/login">Login</a>
            <a href="/register">Register</a>
          </div>
        </div>
      </Layout>
    </>
  );
}
