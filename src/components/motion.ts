import { useEffect, useState } from 'react';

/* Follows the "Pause motion" button (site.js sets the class and sends the event). */
export function usePaused() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const read = () => setPaused(document.documentElement.classList.contains('motion-off'));
    read();
    window.addEventListener('motionchange', read);
    return () => window.removeEventListener('motionchange', read);
  }, []);
  return paused;
}
