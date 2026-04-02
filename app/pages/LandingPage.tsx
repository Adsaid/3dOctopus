import { lazy, Suspense } from "react";
import { ClientOnly } from "~/components/ClientOnly";
import { Header } from "~/sections/Header";
import { Hero } from "~/sections/Hero";
import { Features } from "~/sections/Features";
import { Footer } from "~/sections/Footer";

const OctopusBackground = lazy(() =>
  import("~/three/OctopusBackground").then((m) => ({
    default: m.OctopusBackground,
  }))
);

export function LandingPage() {
  return (
    <div className="landing-root">
      <ClientOnly>
        {() => (
          <Suspense fallback={null}>
            <OctopusBackground />
          </Suspense>
        )}
      </ClientOnly>
      <Header />
      <main>
        <Hero />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
