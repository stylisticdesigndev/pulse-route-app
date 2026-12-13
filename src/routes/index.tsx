import { createFileRoute, redirect } from "@tanstack/react-router";

/** Every visit to the main address starts at the showcase entry, even with a saved session. */
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/auth", replace: true });
  },
});
