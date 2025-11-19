import { Room, Booking, AnalyticsRow } from '../types/api.types';

const API_BASE = process.env.REACT_APP_API_BASE

export const apiService = {
  // Rooms
  async getRooms(): Promise<Room[]> {
    const now = new Date();
    const twoHoursLater = new Date(now.getTime() + 2 * 60 * 60 * 1000);

    const query = `?startTime=${now.toISOString()}&endTime=${twoHoursLater.toISOString()}`;

    const res = await fetch(`${API_BASE}/rooms/available${query}`);
    console.log("res",res)
    if (!res.ok) throw new Error('Failed to fetch rooms');
    return res.json();
  },

  // Bookings
  async getBookings(): Promise<Booking[]> {
    const res = await fetch(`${API_BASE}/bookings`);
    if (!res.ok) throw new Error('Failed to fetch bookings');
    return res.json();
  },

  async createBooking(data: {
    roomId: string;
    userName: string;
    startTime: string;
    endTime: string;
  }): Promise<Booking> {
    const res = await fetch(`${API_BASE}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    if (!res.ok) throw new Error(result.error || 'Booking failed');
    return result;
  },

  async cancelBooking(bookingId: string): Promise<void> {
    const res = await fetch(`${API_BASE}/bookings/${bookingId}/cancel`, {
      method: 'POST',
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || 'Cancellation failed');
    }
  },

  // Analytics
  async getAnalytics(from: string, to: string): Promise<AnalyticsRow[]> {
    const res = await fetch(`${API_BASE}/analytics?from=${from}&to=${to}`);
    if (!res.ok) throw new Error('Failed to fetch analytics');
    return res.json();
  },
};