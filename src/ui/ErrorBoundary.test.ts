import { test } from 'vitest';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import React from 'react';
import { StudioErrorBoundary } from './ErrorBoundary';

test('renders its children while nothing has failed', () => {
  const html = renderToStaticMarkup(
    React.createElement(StudioErrorBoundary, null, React.createElement('p', null, 'студия')),
  );
  assert.ok(html.includes('студия'));
  assert.ok(!html.includes('не смогла'));
});

test('renders the fallback with the message once an error is captured', () => {
  const boundary = new StudioErrorBoundary({ children: null });
  const next = StudioErrorBoundary.getDerivedStateFromError(new Error('бум'));
  boundary.state = next;
  const html = renderToStaticMarkup(boundary.render() as React.ReactElement);
  assert.ok(html.includes('Студия не смогла отрисовать экран'));
  assert.ok(html.includes('бум'));
  assert.ok(html.includes('Обновить страницу'));
});
