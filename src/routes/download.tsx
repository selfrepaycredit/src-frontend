import { createFileRoute, redirect } from "@tanstack/react-router";

// Old shared links keep working.
export const Route = createFileRoute("/download")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
});
