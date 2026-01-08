import { test, expect } from '@playwright/test';
import { Airport, AirportGapClient } from '@api/clients/airport.client';
import { MAIN_AIRPORTS } from '@api/constants/airports.data';

test.describe('AirportGap API tests', () => {
  let client: AirportGapClient;

  test.beforeEach(async ({ request }) => {
    client = new AirportGapClient(request);
  });

  test('should return exactly 30 airports', async () => {
    const allItems = await client.getAirports();
    const airports = AirportGapClient.filterItemsByType(allItems, 'airport');
    expect(airports.length).toBe(30);
  });

  test('should include specific airports', async () => {
    const allItems = await client.getAirports();
    const airports = AirportGapClient.filterItemsByType(allItems, 'airport');
    const airportNames = airports.map((a: Airport) => a.attributes.name);

    for (const name of MAIN_AIRPORTS) {
      expect(airportNames).toContain(name);
    }
  });

  test('should calculate distance between KIX and NRT correctly', async () => {
    const distance = await client.getDistance('KIX', 'NRT');
    expect(distance).toBeGreaterThan(400);
  });
});
