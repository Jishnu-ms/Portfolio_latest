import { useContext } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';
import { PageMotion } from '../motion';

export default function MotionButton() {
  const { paused, toggle } = useContext(PageMotion);
  const label = paused ? 'Play page animations' : 'Pause page animations';
  return (
    <button className="pause-sky" type="button" onClick={toggle} aria-label={label} title={label}>
      {paused ? <FiPlay /> : <FiPause />}
    </button>
  );
}
