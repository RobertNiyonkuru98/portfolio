import LightRays from './LightRays';
import { usePaused } from './motion';

export default function HeroRays() {
  const paused = usePaused();
  return <LightRays raysOrigin="top-center" raysColor="#5EE6B0" raysSpeed={paused ? 0 : 0.8} lightSpread={0.9} rayLength={1.6} followMouse={!paused} mouseInfluence={0.08} />;
}
