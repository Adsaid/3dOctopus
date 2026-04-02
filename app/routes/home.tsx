import type { Route } from "./+types/home";
import { LandingPage } from "~/pages/LandingPage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "OctopusAI — Build Smarter, Ship Faster" },
    {
      name: "description",
      content:
        "An AI-powered platform that helps your team move from idea to production in record time.",
    },
  ];
}

export default function Home() {
  return <LandingPage />;
}
