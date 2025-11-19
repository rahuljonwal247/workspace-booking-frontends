import { useState } from 'react';
import { RoomsPage } from './components/RoomsPage';
import { BookingPage } from './components/BookingPage';
import { AdminPage } from './components/AdminPage';

type TabType = 'rooms' | 'booking' | 'admin';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('rooms');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-white">WorkSpace Hub</h1>
            <div className="flex gap-4">
              <button
                onClick={() => setActiveTab('rooms')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeTab === 'rooms'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-700'
                }`}
              >
                Rooms
              </button>
              <button
                onClick={() => setActiveTab('booking')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeTab === 'booking'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-700'
                }`}
              >
                Book Now
              </button>
              <button
                onClick={() => setActiveTab('admin')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeTab === 'admin'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-700'
                }`}
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'rooms' && <RoomsPage />}
        {activeTab === 'booking' && <BookingPage />}
        {activeTab === 'admin' && <AdminPage />}
      </main>
    </div>
  );
}

export default App;