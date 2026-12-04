import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useEffect } from 'react';

const POINTER_RANGE_PX = 26;
const SCROLL_SPRING = { stiffness: 60, damping: 26, restDelta: 0.001 };
const POINTER_SPRING = { stiffness: 70, damping: 26, restDelta: 0.01 };
const SCROLL_TRAVEL_PX = 200;
const BASE_SCALE = 1.1;
const SCROLL_ZOOM = 0.12;

export function EarthBackground() {
  const reduce = useReducedMotion();
  const motionFactor = reduce ? 0 : 1;

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, SCROLL_SPRING);
  const scale = useTransform(progress, [0, 1], [BASE_SCALE, BASE_SCALE + SCROLL_ZOOM * motionFactor]);
  const scrollY = useTransform(progress, [0, 1], [0, -SCROLL_TRAVEL_PX * motionFactor]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const offsetX = useSpring(useTransform(pointerX, (value) => value * POINTER_RANGE_PX * motionFactor), POINTER_SPRING);
  const offsetY = useSpring(useTransform(pointerY, (value) => value * POINTER_RANGE_PX * motionFactor), POINTER_SPRING);

  useEffect(() => {
    if (reduce) return;
    function handlePointerMove(event: PointerEvent) {
      pointerX.set(event.clientX / window.innerWidth - 0.5);
      pointerY.set(event.clientY / window.innerHeight - 0.5);
    }
    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [reduce, pointerX, pointerY]);

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-20 overflow-hidden">
      <motion.div style={{ x: offsetX, y: offsetY }} className="absolute -inset-[4vmin]">
        <motion.img src="/earth-bg.png" alt="" style={{ scale, y: scrollY }} className="earth-bg size-full object-cover" />
      </motion.div>
      <div className="earth-veil absolute inset-0" />
    </div>
  );
}
