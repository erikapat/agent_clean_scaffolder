"use client";

import { useEffect, useState } from "react";

import { getHealth } from "../lib/api";
import type { HealthResponse } from "../lib/types";

type LoadState = "idle" | "loading" | "success" | "error";

export function HealthCheck() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [state, setState] = useState<LoadState>("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadHealth() {
      setState("loading");
      setError(null);

      try {
        const result = await getHealth();
        setHealth(result);
        setState("success");
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Unable to reach backend.");
        setState("error");
      }
    }

    void loadHealth();
  }, []);

  return (
    <section className="panel status-card">
      <div>
        <h2>Backend reachability</h2>
        <p>
          The frontend calls the backend health endpoint through <code>NEXT_PUBLIC_API_BASE_URL</code>.
        </p>
      </div>

      <div className="pill-row">
        <span className={`pill ${state === "success" ? "ok" : state === "error" ? "error" : ""}`}>
          state: {state}
        </span>
        {health ? <span className="pill">status: {health.status}</span> : null}
      </div>

      {error ? <p className="error">{error}</p> : null}

      {!health && !error ? (
        <div className="empty-state">
          <div>
            <strong>Checking backend.</strong>
            <p>The component loads `/health` when the page mounts.</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
