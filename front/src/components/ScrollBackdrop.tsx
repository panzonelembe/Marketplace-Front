import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { DepthImage } from './DepthImage';
import { GiantWord } from './GiantWord';

const SMOOTHING = { stiffness: 90, damping: 28, restDelta: 0.001 };

export function ScrollBackdrop() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, SMOOTHING);
  const motionFactor = reduce ? 0 : 1;

  const ringRotation = useTransform(progress, [0, 1], [0, 180 * motionFactor]);
  const counterRotation = useTransform(progress, [0, 1], [0, -240 * motionFactor]);
  const ringDrift = useTransform(progress, [0, 1], [0, -420 * motionFactor]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="backdrop-veil absolute inset-0" />

      <motion.div
        style={{ rotate: ringRotation, y: ringDrift }}
        className="orbit absolute top-1/2 left-1/2 size-[min(115vmin,1000px)] -translate-x-1/2 -translate-y-1/2"
      />
      <motion.div
        style={{ rotate: counterRotation }}
        className="orbit absolute top-1/2 left-1/2 size-[min(170vmin,1500px)] -translate-x-1/2 -translate-y-1/2 opacity-60"
      />

      <GiantWord progress={progress} center={0.04} label="Espaço" depth={180 * motionFactor} />
      <GiantWord progress={progress} center={0.5} label="Terra" depth={120 * motionFactor} />
      <GiantWord progress={progress} center={0.96} label="Satélite" depth={200 * motionFactor} />

      <DepthImage
        src="/parallax/satellite.png"
        progress={progress}
        center={0.2}
        depth={160 * motionFactor}
        reveal={!reduce}
        className="right-[-8vw] top-[10vh] aspect-[16/9] w-[78vw] md:top-[14vh] md:right-[-3vw] md:w-[40vw]"
      />
      <DepthImage
        src="/parallax/iss-earth.png"
        progress={progress}
        center={0.5}
        depth={240 * motionFactor}
        reveal={!reduce}
        className="left-[-4vw] bottom-[4vh] hidden aspect-[850/780] w-[36vw] md:block"
      />
      <DepthImage
        src="/parallax/constellation.png"
        progress={progress}
        center={0.8}
        depth={120 * motionFactor}
        reveal={!reduce}
        className="bottom-[6vh] left-1/2 aspect-[850/520] w-[92vw] -translate-x-1/2 md:w-[48vw]"
      />
    </div>
  );
}
