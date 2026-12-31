import ShinyText from './ShinyText';
import { usePaused } from './motion';

export default function Availability({ text }: { text: string }) {
  return <ShinyText text={text} color="#CFE3DB" shineColor="#FFFFFF" speed={3} delay={2} disabled={usePaused()} />;
}
