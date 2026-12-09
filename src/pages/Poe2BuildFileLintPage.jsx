import { useNavigate } from 'react-router-dom';
import Poe2BuildFileLint from '../components/Poe2BuildFileLint';
import RenderGuard from '../components/RenderGuard';

export default function Poe2BuildFileLintPage() {
  const navigate = useNavigate();
  return (
    // The file can come from router state; the navigation drops it, so the retry starts empty.
    <RenderGuard message="This file couldn't be shown; it may be damaged." resetLabel="Start again" onReset={() => navigate('/poe2/build/file-lint', { replace: true, state: null })}>
      <Poe2BuildFileLint />
    </RenderGuard>
  );
}
