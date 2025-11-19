import { useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import { Room, Booking } from '../types/api.types';
import { apiService } from '../services/api.service';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorAlert } from './ErrorAlert';

export function BookingPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [formData, setFormData] = useState({
    roomId: '',
    userName: '',
    startTime: '',
    endTime: '',
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ success?: Booking; error?: string } | null>(null);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const data = await apiService.getRooms();
      setRooms(data);
    } catch (err) {
      console.error('Error fetching rooms:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    setResult(null);

    if (!formData.roomId || !formData.userName || !formData.startTime || !formData.endTime) {
      setResult({ error: 'All fields are required' });
      return;
    }

    try {
      setSubmitting(true);
      const booking = await apiService.createBooking({
        roomId: formData.roomId,
        userName: formData.userName,
        startTime: new Date(formData.startTime).toISOString(),
        endTime: new Date(formData.endTime).toISOString(),
      });

      setResult({ success: booking });
      setFormData({ roomId: '', userName: '', startTime: '', endTime: '' });
    } catch (err) {
      setResult({ error: err instanceof Error ? err.message : 'Error creating booking' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-8">Book a Room</h2>

      <div className="bg-slate-700 border border-slate-600 rounded-xl p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2">Select Room</label>
          <select
            name="roomId"
            value={formData.roomId}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
          >
            <option value="">Choose a room...</option>
            {rooms.map((room) => (
              <option key={room.roomId} value={room.roomId}>
                {room.name} - ${room.baseHourlyRate}/hr ({room.capacity} capacity)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2">Your Name</label>
          <input
            type="text"
            name="userName"
            value={formData.userName}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
            placeholder="Enter your name"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">Start Time</label>
            <input
              type="datetime-local"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">End Time</label>
            <input
              type="datetime-local"
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white font-semibold rounded-lg transition"
        >
          {submitting ? 'Processing...' : 'Confirm Booking'}
        </button>
      </div>

      {result?.success && (
        <div className="mt-8 bg-green-900 border border-green-700 rounded-xl p-6">
          <div className="flex gap-4">
            <CheckCircle className="text-green-400 flex-shrink-0" size={24} />
            <div className="text-white">
              <h3 className="font-semibold mb-2">Booking Confirmed!</h3>
              <p className="text-sm text-green-200 space-y-1">
                <div>Booking ID: <span className="font-mono">{result.success.bookingId}</span></div>
                <div>Total Price: ${result.success.totalPrice}</div>
                <div>Status: {result.success.status}</div>
              </p>
            </div>
          </div>
        </div>
      )}

      {result?.error && <ErrorAlert message={result.error} />}
    </div>
  );
}