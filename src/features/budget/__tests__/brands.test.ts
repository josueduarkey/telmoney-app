import { subscriptionDomain } from '../brands';

describe('subscriptionDomain', () => {
  it('maps the well-known services by name', () => {
    expect(subscriptionDomain('Spotify')).toBe('spotify.com');
    expect(subscriptionDomain('Netflix')).toBe('netflix.com');
    expect(subscriptionDomain('Disney+')).toBe('disneyplus.com');
    expect(subscriptionDomain('ChatGPT Plus')).toBe('chatgpt.com');
    expect(subscriptionDomain('Cuenta de Claude code')).toBe('claude.ai');
  });

  it('leaves an unknown name without a domain', () => {
    expect(subscriptionDomain('Renta')).toBeNull();
    expect(subscriptionDomain('Maximiliano')).toBeNull();
  });
});
