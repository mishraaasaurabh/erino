import { useState } from 'react';
import LeadTable from '../components/LeadTable';
import LeadForm from './LeadForm';
import { useAuth } from '../context/AuthContext';

export default function LeadsList() {
  const { user, logout } = useAuth();
  const [editing, setEditing] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const refresh = () => setRefreshKey((k) => k + 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 p-8 text-black">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-100">
          Leads Dashboard
        </h2>
        <div className="flex items-center space-x-4 bg-slate-800/40 px-4 py-2 rounded-xl backdrop-blur-md shadow">
          <span className="text-slate-300 text-sm">{user?.email}</span>
          <button
            onClick={logout}
            className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-medium rounded-lg shadow-md transition-all duration-200"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Layout */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-8">
        {/* Lead Table */}
        <section
          key={refreshKey}
          className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl p-6 backdrop-blur-lg hover:shadow-2xl transition-all"
        >
          <h3 className="text-xl font-semibold text-slate-200 mb-4 border-b border-slate-700 pb-2">
            All Leads
          </h3>
          <LeadTable onEdit={setEditing} />
        </section>

        {/* Lead Form */}
        <aside className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl p-6 backdrop-blur-lg hover:shadow-2xl transition-all">
          <h3 className="text-xl font-semibold mb-4 text-slate-200 border-b border-slate-700 pb-2">
            Add / Edit Lead
          </h3>
          <LeadForm
            lead={editing}
            onSaved={() => {
              setEditing(null);
              refresh();
            }}
          />
        </aside>
      </div>
    </div>
  );
}
