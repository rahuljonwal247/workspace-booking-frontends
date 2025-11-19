export interface Room {
  id: string;
  name: string;
  baseHourlyRate: number;
  capacity: number;
   roomId: string;
}

export interface Booking {
  bookingId: string;
  roomId: string;
  roomName?: string;
  userName: string;
  startTime: string;
  endTime: string;
  totalPrice: number;
  status: string;
}

export interface AnalyticsRow {
  roomId: string;
  roomName: string;
  totalHours: number;
  totalRevenue: number;
}

export interface ApiResponse<T> {
  success?: T;
  error?: string;
}