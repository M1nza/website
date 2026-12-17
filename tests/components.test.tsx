import { render, renderHook, screen, act } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { profile } from '../src/content/profile';
import { Resume } from '../src/features/Resume';
import { useTheme } from '../src/features/theme';

describe('Resume controls', () => {
  it('provides both PDF actions when supplied', () => {
    render(<Resume />);
    expect(screen.getByRole('link', { name: 'Download PDF' })).toHaveAttribute('download');
    expect(screen.getByRole('link', { name: 'Open PDF' })).toHaveAttribute('target', '_blank');
    expect(screen.getByTitle('Minza Sadiq résumé PDF')).toBeInTheDocument();
  });
  it('shows a verified HTML summary when a file is unavailable', () => {
    render(<Resume person={{ ...profile, resume: undefined }} />);
    expect(screen.getByText('Career summary')).toBeVisible();
    expect(screen.getByText(/Artificial Intelligence Intern · Moro Hub/)).toBeVisible();
    expect(screen.queryByText('Download PDF')).toBeNull();
  });
});

describe('Theme state', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
    );
  });
  it('uses the OS preference until a selection is saved', () => {
    const { result } = renderHook(useTheme);
    expect(result.current[0]).toBe('light');
    act(() => result.current[1]());
    expect(result.current[0]).toBe('dark');
    expect(localStorage.getItem('minza-theme')).toBe('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
  it('uses the persisted override on a later mount', () => {
    localStorage.setItem('minza-theme', 'dark');
    expect(renderHook(useTheme).result.current[0]).toBe('dark');
  });
});
