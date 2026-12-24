// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { TransportBar } from './TransportBar';
import { getReelById, getSceneInReel } from '../../motion/reels';

const reel = getReelById('dual-review');
const scene = getSceneInReel(reel, 1);

function makeProps(overrides: Record<string, unknown> = {}) {
  return {
    reel,
    currentTime: 1,
    isPlaying: false,
    playbackRate: 1,
    targetFps: 60 as const,
    measuredFps: null,
    isMuted: false,
    volume: 0.78,
    activeScene: scene,
    lastSfxLabel: '',
    onTogglePlay: vi.fn(),
    onSeek: vi.fn(),
    onStepFrame: vi.fn(),
    onPrevScene: vi.fn(),
    onNextScene: vi.fn(),
    onRestart: vi.fn(),
    onChangeRate: vi.fn(),
    onChangeFps: vi.fn(),
    onToggleMute: vi.fn(),
    onChangeVolume: vi.fn(),
    ...overrides,
  };
}

afterEach(cleanup);

describe('TransportBar', () => {
  test('shows the play button and calls the transport callbacks', () => {
    const props = makeProps();
    render(<TransportBar {...props} />);

    fireEvent.click(screen.getByLabelText('Воспроизвести'));
    fireEvent.click(screen.getByLabelText('Следующая сцена'));
    fireEvent.click(screen.getByLabelText('Предыдущая сцена'));
    fireEvent.click(screen.getByLabelText('Сначала'));
    fireEvent.click(screen.getByLabelText('Вперёд на 1 кадр (1/60с)'));
    fireEvent.click(screen.getByLabelText('Назад на 1 кадр (1/60с)'));

    expect(props.onTogglePlay).toHaveBeenCalledOnce();
    expect(props.onNextScene).toHaveBeenCalledOnce();
    expect(props.onPrevScene).toHaveBeenCalledOnce();
    expect(props.onRestart).toHaveBeenCalledOnce();
    expect(props.onStepFrame).toHaveBeenNthCalledWith(1, 1);
    expect(props.onStepFrame).toHaveBeenNthCalledWith(2, -1);
  });

  test('shows pause while playing and keeps the timecode honest', () => {
    const { container } = render(<TransportBar {...makeProps({ isPlaying: true })} />);
    expect(screen.getByLabelText('Пауза')).toBeTruthy();
    expect(container.querySelector('.timecode')?.textContent).toContain('/');
  });

  test('reports the target fps and measured refresh rate only while playing', () => {
    const idle = makeProps({ measuredFps: 144 });
    const { rerender } = render(<TransportBar {...idle} />);
    expect(screen.queryByText(/экран ~144 Hz/)).toBeNull();
    rerender(<TransportBar {...idle} isPlaying={true} />);
    expect(screen.getByText(/экран ~144 Hz/)).toBeTruthy();
  });

  test('switches fps and playback rate', () => {
    const props = makeProps();
    render(<TransportBar {...props} />);
    fireEvent.click(screen.getByText('120 fps'));
    expect(props.onChangeFps).toHaveBeenCalledWith(120);
    fireEvent.click(screen.getByText('1.5×'));
    expect(props.onChangeRate).toHaveBeenCalledWith(1.5);
  });

  test('scrubbing the timeline seeks, and the volume slider changes volume', () => {
    const props = makeProps();
    const { container } = render(<TransportBar {...props} />);
    fireEvent.change(screen.getByLabelText('Таймлайн воспроизведения'), {
      target: { value: '12' },
    });
    expect(props.onSeek).toHaveBeenCalledWith(12);
    fireEvent.change(screen.getByLabelText('Громкость саунд-дизайна'), {
      target: { value: '0.4' },
    });
    expect(props.onChangeVolume).toHaveBeenCalledWith(0.4);
    expect(container.querySelectorAll('.timeline__cue')).toHaveLength(reel.cues.length);
  });

  test('the mute button reflects the state and toggles', () => {
    const props = makeProps();
    render(<TransportBar {...props} />);
    fireEvent.click(screen.getByLabelText('Выключить звук'));
    expect(props.onToggleMute).toHaveBeenCalledOnce();
    cleanup();
    render(<TransportBar {...makeProps({ isMuted: true })} />);
    expect(screen.getByLabelText('Включить саунд-дизайн')).toBeTruthy();
  });
});
