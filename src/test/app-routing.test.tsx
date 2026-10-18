import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the beneficial insects page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/insectos-beneficos");

    expect(matches.at(-1)?.routeId).toBe("/insectos-beneficos");
  });

  it("matches a separate catalog page for each brand", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    for (const slug of [
      "tierrademonte",
      "novedadesdasa",
      "vegetalprims",
      "veganic",
      "grupoalgamar",
    ]) {
      const matches = router.matchRoutes(`/catalogo/${slug}`);
      expect(matches.at(-1)?.routeId).toBe("/catalogo/$marca");
    }
  });
});
