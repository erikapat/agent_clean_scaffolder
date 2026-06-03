import { HealthCheck } from "../components/HealthCheck";

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <p className="eyebrow">Reusable AI App Scaffold</p>
        <h1>Health-check baseline</h1>
        <p className="intro">
          This generated frontend verifies that the backend is reachable without introducing any
          feature-specific business flow yet.
        </p>
      </section>

      <HealthCheck />
    </main>
  );
}
