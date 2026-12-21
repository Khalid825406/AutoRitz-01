"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { motion, useInView } from "motion/react";

import ErrorBoundary from "@/components/ui/ErrorBoundary";
import type { GlobeConfig } from "@/components/ui/globe";
import { globeArcs } from "@/data/globe-arcs";
import { DUBAI_CENTER, SERVICE_AREAS } from "@/data/service-areas";

import { useNearIdle } from "@/components/motion/useNearIdle";
import { REVEAL_VIEWPORT } from "@/components/motion/viewport";
import { GlobeSkeleton } from "./AreaSkeletons";
// Aceternity globe (three-globe + React Three Fiber) — browser only.
const World = dynamic(() => import("@/components/ui/globe").then((m) => m.World), {
  ssr: false,
  loading: () => <GlobeSkeleton />,
});

const [DUBAI_LAT, DUBAI_LNG] = DUBAI_CENTER;

// Same look & animation as the Aceternity globe demo; opens on Dubai.
const globeConfig: GlobeConfig = {
  pointSize: 4,
  globeColor: "#062056",
  showAtmosphere: true,
  atmosphereColor: "#FFFFFF",
  atmosphereAltitude: 0.1,
  emissive: "#062056",
  emissiveIntensity: 0.1,
  shininess: 0.9,
  polygonColor: "rgba(255,255,255,0.7)",
  ambientLight: "#38bdf8",
  directionalLeftLight: "#ffffff",
  directionalTopLight: "#ffffff",
  pointLight: "#ffffff",
  arcTime: 1000,
  arcLength: 0.9,
  rings: 1,
  maxRings: 3,
  initialPosition: { lat: DUBAI_LAT, lng: DUBAI_LNG },
  autoRotate: true,
  autoRotateSpeed: 0.5,
  focusLabel: `Dubai, UAE · ${SERVICE_AREAS.length} areas`,
};


let webglOk: boolean | undefined;
/**
 * Can this page get a WebGL context right now? Checked once with a throw-away canvas (released straight away).
 * Fails e.g. when the browser has blocked WebGL for the page after repeated context losses ("Web page caused
 * context loss and was blocked"), on old devices, or with hardware acceleration turned off. Asking first means
 * three.js never tries, so nothing is logged as an error.
 */
function canUseWebGL() {
  if (webglOk === undefined) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2") ?? document.createElement("canvas").getContext("webgl");
      webglOk = !!gl && !gl.isContextLost();
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webglOk = false;
    }
  }
  return webglOk;
}
const noSubscribe = () => () => {};

/** Calls `onMount` once — used as the error fallback so the parent can hide the globe column. */
function ReportUnavailable({ onMount }: { onMount?: () => void }) {
  useEffect(() => {
    onMount?.();
  }, [onMount]);
  return null;
}

/**
 * Interactive 3D globe (Aceternity UI) that opens on Dubai and slowly rotates.
 * Uses WebGL — if the browser can't give it a WebGL context, `onUnavailable` is called and nothing is rendered.
 */
export default function DubaiGlobe({ onUnavailable }: { onUnavailable?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  // Only render frames while the globe is on screen — saves GPU for the hero car.
  const inView = useInView(ref);
  // Don't create the globe's WebGL context until the visitor scrolls near it — on load the hero car
  // is the only 3D canvas, which keeps the GPU (and weak laptop graphics) much calmer.
  // It also waits for a pause in scrolling: building the globe takes the phone a moment.
  const near = useNearIdle(ref, "600px");
  // asked only once the globe is about to be built
  const webgl = useSyncExternalStore(noSubscribe, () => (near ? canUseWebGL() : true), () => true);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 1 }}
      className="touch-scroll-3d relative aspect-square w-full max-w-[520px] cursor-grab active:cursor-grabbing"
      role="img"
      aria-label={`Globe centred on Dubai showing our ${SERVICE_AREAS.length} service areas`}
    >
      <ErrorBoundary name="DubaiGlobe" fallback={<ReportUnavailable onMount={onUnavailable} />}>
        {/* until the visitor scrolls near (and while three.js loads) the globe shows a skeleton */}
        {!webgl ? (
          <ReportUnavailable onMount={onUnavailable} />
        ) : near ? (
          <World data={globeArcs} globeConfig={globeConfig} frameloop={inView ? "always" : "never"} />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <GlobeSkeleton />
          </div>
        )}
      </ErrorBoundary>
    </motion.div>
  );
}
