import { useState, useEffect } from 'react';
import { Trash2, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';
import { Booking, AnalyticsRow } from '../types/api.types';
import { apiService } from '../services/api.service';
import { LoadingSpinner } from './LoadingSpinner';

export function AdminPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [dateRange, setDateRange] = useState({
    from: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    to: new Date().toISOString().split('T')[0],
  });
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const data = await apiService.getBookings();
      setBookings(data);
      setMessage(null);
    } catch (err) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Error fetching bookings',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId: string) => {
    try {
      await apiService.cancelBooking(bookingId);
      setMessage({ type: 'success', text: 'Booking cancelled successfully' });
      fetchBookings();
    } catch (err) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Error cancelling booking',
      });
    }
  };

  const fetchAnalytics = async () => {
    try {
      const data = await apiService.getAnalytics(dateRange.from, dateRange.to);
      setAnalytics(data);
      setShowAnalytics(true);
      setMessage(null);
    } catch (err) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Error fetching analytics',
      });
    }
  };

  if (loading) return <LoadingSpinner />;

  const confirmedBookings = bookings.filter((b) => b.status === 'CONFIRMED');

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-white">Admin Dashboard</h2>

      {message && (
        <div
          className={`p-4 rounded-lg flex gap-3 ${
            message.type === 'success'
              ? 'bg-green-900 border border-green-700 text-green-200'
              : 'bg-red-900 border border-red-700 text-red-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle size={20} />
          ) : (
            <AlertCircle size={20} />
          )}
          {message.text}
        </div>
      )}

      {/* Analytics Section */}
      <div className="bg-slate-700 border border-slate-600 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Analytics Report</h3>
        <div className="flex gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">From</label>
            <input
              type="date"
              value={dateRange.from}
              onChange={(e) => setDateRange((prev) => ({ ...prev, from: e.target.value }))}
              className="px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">To</label>
            <input
              type="date"
              value={dateRange.to}
              onChange={(e) => setDateRange((prev) => ({ ...prev, to: e.target.value }))}
              className="px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={fetchAnalytics}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
            >
              Generate Report
            </button>
          </div>
        </div>

        {showAnalytics && analytics.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-600">
                  <th className="px-4 py-2 text-left text-slate-300">Room</th>
                  <th className="px-4 py-2 text-right text-slate-300">Total Hours</th>
                  <th className="px-4 py-2 text-right text-slate-300">Total Revenue</th>
                </tr>
              </thead>
              <tbody>
                {analytics.map((row) => (
                  <tr key={row.roomId} className="border-b border-slate-600 hover:bg-slate-600">
                    <td className="px-4 py-3 text-white">{row.roomName}</td>
                    <td className="px-4 py-3 text-right text-slate-300">
                      {row.totalHours.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-right text-green-400 font-semibold">
                      ${row.totalRevenue.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Bookings List */}
      <div className="bg-slate-700 border border-slate-600 rounded-xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-white">
            Bookings ({confirmedBookings.length})
          </h3>
          <button
            onClick={fetchBookings}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        {confirmedBookings.length === 0 ? (
          <p className="text-slate-400 text-center py-8">No bookings yet</p>
        ) : (
          <div className="space-y-3">
            {confirmedBookings.map((booking) => (
              <div
                key={booking.bookingId}
                className="bg-slate-600 rounded-lg p-4 flex justify-between items-center"
              >
                <div className="flex-1">
                  <p className="font-semibold text-white">{booking.userName}</p>
                  <p className="text-sm text-slate-300">
                    {new Date(booking.startTime).toLocaleString()} to{' '}
                    {new Date(booking.endTime).toLocaleTimeString()}
                  </p>
                  <p className="text-xs text-slate-400">ID: {booking.bookingId}</p>
                </div>
                <div className="text-right mr-4">
                  <p className="font-semibold text-green-400">${booking.totalPrice}</p>
                </div>
                <button
                  onClick={() => handleCancel(booking.bookingId)}
                  className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
                  title="Cancel booking"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}