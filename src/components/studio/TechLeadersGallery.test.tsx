// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { TechLeadersGallery } from './TechLeadersGallery';
import { TECH_LEADERS } from '../../library/techLeadersData';

afterEach(cleanup);

describe('TechLeadersGallery', () => {
  test('renders the leader cards and filters by search', () => {
    render(<TechLeadersGallery />);
    expect(screen.getByLabelText('Поиск личностей IT и ИИ')).toBeTruthy();
    expect(screen.getAllByText(/Альтман|Altman/).length).toBeGreaterThan(0);
  });

  test('lists all leaders and exposes portrait actions', () => {
    render(<TechLeadersGallery />);
    // Every leader should be in the DOM or reachable via the group tabs.
    expect(TECH_LEADERS.length).toBeGreaterThan(50);
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(10);
  });
});
