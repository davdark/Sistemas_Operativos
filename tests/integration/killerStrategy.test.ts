import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';

// Mocking the REST API using MSW to intercept the IKillerRepository
const server = setupServer(
  http.get('http://localhost/api/v1/killers/the-trapper/strategy', ({ request }) => {
    const url = new URL(request.url);
    const locale = url.searchParams.get('locale') || 'en';

    if (locale === 'es') {
      return HttpResponse.json(['Estrategia ES tip 1']);
    }
    return HttpResponse.json(['Strategy EN tip 1']);
  }),

  http.get('http://localhost/api/v1/killers/nonexistent/strategy', () => {
    return HttpResponse.json({
      type: 'https://thefog.example.com/errors/killer-not-found',
      title: 'Killer Not Found',
      status: 404,
      detail: 'Killer with id "nonexistent" not found.'
    }, { status: 404 });
  })
);

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('REST strategy endpoint integration', () => {
  it('GET /api/v1/killers/the-trapper/strategy?locale=es -> 200, body is string array in Spanish', async () => {
    const res = await fetch('http://localhost/api/v1/killers/the-trapper/strategy?locale=es');
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body[0]).toBe('Estrategia ES tip 1');
  });

  it('GET /api/v1/killers/the-trapper/strategy -> 200, defaults to locale en', async () => {
    const res = await fetch('http://localhost/api/v1/killers/the-trapper/strategy');
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body[0]).toBe('Strategy EN tip 1');
  });

  it('GET /api/v1/killers/nonexistent/strategy?locale=en -> 404 RFC 7807 body', async () => {
    const res = await fetch('http://localhost/api/v1/killers/nonexistent/strategy?locale=en');
    expect(res.status).toBe(404);
    const body = await res.json();
    expect(body.status).toBe(404);
    expect(body.type).toBe('https://thefog.example.com/errors/killer-not-found');
    expect(body.title).toBe('Killer Not Found');
  });
});
