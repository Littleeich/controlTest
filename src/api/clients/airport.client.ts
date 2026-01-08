import { ENDPOINTS } from '@api/constants/enpdoints';
import { APIRequestContext, expect } from '@playwright/test';

export class AirportGapClient {
  constructor(private request: APIRequestContext) {}

  async getAirports(): Promise<Airport[]> {
    const response = await this.request.get(ENDPOINTS.AIRPORTS);
    expect(response.ok()).toBeTruthy();
    const { data } = await response.json();
    return data as Airport[];
  }

  async getDistance(from: string, to: string): Promise<number> {
    const response = await this.request.post(ENDPOINTS.DISTANCE, {
      form: { from, to },
    });
    expect(response.ok()).toBeTruthy();
    const { data } = (await response.json()) as DistanceResponse;
    return data.attributes.kilometers;
  }

  static filterItemsByType(items: Airport[], type: string): Airport[] {
    return items.filter((item) => item.type === type);
  }
}

export interface Airport {
  id: string;
  type: string;
  attributes: {
    name: string;
    city: string;
    [key: string]: any;
  };
}

export interface DistanceResponse {
  data: {
    attributes: {
      kilometers: number;
      [key: string]: any;
    };
  };
}
