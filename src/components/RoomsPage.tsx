import { useState, useEffect } from 'react';
import { Calendar, Users, DollarSign, RefreshCw } from 'lucide-react';
import { Room } from '../types/api.types';
import { apiService } from '../services/api.service';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorAlert } from './ErrorAlert';

export function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const data = await apiService.getRooms();
      setRooms(data);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error fetching rooms');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white">Available Rooms</h2>
        <button
          onClick={fetchRooms}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {error && <ErrorAlert message={error} />}

      {rooms.length === 0 ? (
        <div className="text-center py-12 text-slate-400">
          <p>No rooms available</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-slate-700 border border-slate-600 rounded-xl p-6 hover:border-blue-500 transition"
            >
              <h3 className="text-xl font-semibold text-white mb-4">{room.name}</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-300">
                  <DollarSign size={20} className="text-green-400" />
                  <span>${room.baseHourlyRate}/hour</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Users size={20} className="text-blue-400" />
                  <span>{room.capacity} people</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <Calendar size={20} className="text-purple-400" />
                  <span>Room ID: {room.roomId}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}