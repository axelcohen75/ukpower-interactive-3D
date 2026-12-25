import { lazy, Suspense } from "react";
import { Home } from "./learn/components/Home";
import { Layout } from "./learn/components/Layout";
import { NotionPage } from "./learn/components/NotionPage";
import { PartPage } from "./learn/components/PartPage";
import { useRoute } from "./learn/router";
import "./learn/learn.css";

// The 3D Lab pulls in three.js (~1MB); load it only when someone opens it so
// the reading pages stay fast.
const LabApp = lazy(() => import("./App"));

export function Root() {
  const route = useRoute();

  if (route.name === "lab") {
    return (
      <Suspense fallback={<div className="lr-lab-loading">Loading the 3D Lab…</div>}>
        <LabApp initialScenario={route.scenario} />
      </Suspense>
    );
  }

  return (
    <Layout wide={route.name !== "notion"}>
      {route.name === "notion" ? (
        <NotionPage key={route.slug} slug={route.slug} />
      ) : route.name === "part" ? (
        <PartPage key={route.id} id={route.id} />
      ) : (
        <Home />
      )}
    </Layout>
  );
}
