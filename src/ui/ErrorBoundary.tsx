import React from 'react';

interface ErrorBoundaryState {
  error: Error | null;
}

/**
 * Catches render errors in the studio shell. One broken component must not
 * leave the user on a blank page: offer a reload and, when available, the
 * details of what failed.
 */
export class StudioErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Studio render failed:', error, info.componentStack);
  }

  render(): React.ReactNode {
    if (!this.state.error) return this.props.children;
    return (
      <div className="min-h-screen bg-ground text-ink flex items-center justify-center p-6">
        <div className="w-full max-w-[520px] rounded-lg bg-surface border border-line p-6 text-center">
          <h1 className="text-title font-semibold text-ink">Студия не смогла отрисовать экран</h1>
          <p className="text-body text-ink-muted mt-2">
            Произошла ошибка интерфейса. Обновите страницу — состояние кадра сохранено в адресе.
          </p>
          <p className="text-micro text-ink-faint mt-3 font-mono break-words">
            {this.state.error.message}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn btn--ghost mt-5"
          >
            Обновить страницу
          </button>
        </div>
      </div>
    );
  }
}
