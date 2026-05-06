import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MainRoster } from '../../src/frontend/components/roster/MainRoster';
import { I18nProvider } from '../../src/frontend/context/I18nContext';
import { ThemeProvider } from '../../src/frontend/context/ThemeContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Mock fetch globally
global.fetch = vi.fn();

describe('MainRoster Component', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
    
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    });
    
    // Default mock response for the roster and details
    (global.fetch as any).mockImplementation((url: string) => {
      if (url.includes('/api/v1/killers/the-trapper/strategy')) {
        if (url.includes('locale=es')) {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve(['Repara generadores', 'Desarma la trampa'])
          });
        }
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(['Tip 1', 'Tip 2'])
        });
      }
      if (url.includes('/api/v1/killers/the-trapper')) {
        if (url.includes('locale=es')) {
          return Promise.resolve({
            ok: true,
            json: () => Promise.resolve({
              id: 'the-trapper', name: 'The Trapper', speed: 4.6, terrorRadius: 32, height: 'Tall', dlc: 'Base',
              lore: 'En la niebla, una trampa aguarda a cada superviviente.', strategy: ['Repara generadores', 'Desarma la trampa']
            })
          });
        }
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({
            id: 'the-trapper', name: 'The Trapper', speed: 4.6, terrorRadius: 32, height: 'Tall', dlc: 'Base',
            lore: 'Evan MacMillan idolized his father.', strategy: ['Tip 1', 'Tip 2']
          })
        });
      }
      if (url.includes('/api/v1/killers')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({
            data: [
              { id: 'the-trapper', name: 'The Trapper', displayName: 'The Trapper', tier: 'D', difficulty: 'Easy', power: 'Bear Trap', tags: [] },
              { id: 'the-wraith', name: 'The Wraith', displayName: 'The Wraith', tier: 'C', difficulty: 'Easy', power: 'Wailing Bell', tags: [] }
            ]
          })
        });
      }
      return Promise.resolve({ ok: false });
    });
  });

  const renderWithProviders = () => render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <I18nProvider>
          <MainRoster />
        </I18nProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );

  it('Renders killer cards from mock API response', async () => {
    renderWithProviders();
    expect(await screen.findByText('The Trapper')).toBeDefined();
    expect(await screen.findByText('The Wraith')).toBeDefined();
  });

  it('ThemeToggle click sets data-theme on document.documentElement and persists to localStorage', async () => {
    renderWithProviders();
    const toggleBtn = await screen.findByLabelText(/Toggle Theme/i);
    
    // Initial state is dark
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    
    // Click -> Light
    await userEvent.click(toggleBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('fog-theme')).toBe('light');
  });

  it('re-fetches lore and strategy in Spanish after locale change', async () => {
    renderWithProviders();
  
    // Abrir detalle de The Trapper
    await userEvent.click(await screen.findByText('The Trapper'));
    await waitFor(() => screen.getByRole('button', { name: /lore/i }));
  
    // Verificar que la pestaña Lore muestra texto en inglés
    await userEvent.click(screen.getByRole('button', { name: /lore/i }));
    const loreText = await screen.findByTestId('lore-text');
    expect(loreText.textContent).toMatch(/MacMillan/i);
  
    // Cambiar idioma a español
    await userEvent.click(screen.getByLabelText(/switch to english|cambiar a español/i));
  
    // El lore debe re-renderizar en español (mock API devuelve texto ES)
    await waitFor(async () => {
      const loreText = screen.getByTestId('lore-text');
      expect(loreText.textContent).toMatch(/niebla|trampa|superviviente/i);
    });
  
    // La estrategia también debe estar en español
    await userEvent.click(screen.getByRole('button', { name: /strategy|estrategia/i }));
    await waitFor(() => {
      const strategyList = screen.getByTestId('strategy-list');
      expect(strategyList.firstChild?.textContent).toMatch(/generadores|trampa/i);
    });
  });
});
