const BASE_URL = 'https://www.saucedemo.com';

const endpoints = {
  LOGIN: '/',
  INVENTORY: '/inventory.html',
} as const;

type EndpointKey = keyof typeof endpoints;

export const URLS = Object.fromEntries(
  Object.entries(endpoints).map(([key, value]) => [key, `${BASE_URL}${value}`]),
) as Record<EndpointKey, string>;
