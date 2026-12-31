import LogoLoop from './LogoLoop';
import { usePaused } from './motion';

/* React Bits LogoLoop, fed with tool names instead of logos. */
export default function ToolLoop({ tools }: { tools: string[] }) {
  const paused = usePaused();
  return (
    <LogoLoop
      logos={tools.map((name) => ({ node: <span className="tool">{name}</span>, title: name }))}
      speed={paused ? 0 : 45}
      logoHeight={22}
      gap={52}
      pauseOnHover
      fadeOut
      fadeOutColor="#070D0C"
      ariaLabel="Tools I work with"
    />
  );
}
