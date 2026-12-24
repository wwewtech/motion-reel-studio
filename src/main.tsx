import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { RenderStage } from './components/studio/RenderStage';
import { getReelById, type TargetFps } from './motion/reels';
import { StudioErrorBoundary } from './ui/ErrorBoundary';
import './index.css';

const root = createRoot(document.getElementById('root')!);
const params = new URLSearchParams(window.location.search);

// Offline renderer render mode: only the video artboard is mounted.
if (params.get('mode') === 'render') {
  const reel = getReelById(params.get('reel'));
  const fpsRaw = Number(params.get('fps'));
  const fps: TargetFps = fpsRaw === 30 || fpsRaw === 60 || fpsRaw === 120 ? fpsRaw : 60;
  root.render(<RenderStage reel={reel} targetFps={fps} />);
} else {
  root.render(
    <StudioErrorBoundary>
      <App />
    </StudioErrorBoundary>,
  );
}
