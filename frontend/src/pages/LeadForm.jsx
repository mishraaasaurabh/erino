import { useEffect, useState } from 'react';
import { api } from '../api/axios';

const sources = ['website','facebook_ads','google_ads','referral','events','other'];
const statuses = ['new','contacted','qualified','lost','won'];

export default function LeadForm({ lead, onSaved }) {
  const [form, setForm] = useState(lead || { source: 'website', status: 'new', is_qualified: false });

  useEffect(()=>{ setForm(lead || { source: 'website', status: 'new', is_qualified: false }); }, [lead]);

  const save = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    if (lead?._id) {
      await api.put(`/leads/${lead._id}`, payload);
    } else {
      await api.post('/leads', payload);
    }
    onSaved();
  };

  const del = async () => {
    if (!lead?._id) return;
    await api.delete(`/leads/${lead._id}`);
    onSaved();
  };

  const input = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <form 
      onSubmit={save} 
      className="grid gap-4 max-w-xl mx-auto bg-white shadow-md rounded-xl p-6 text-black "
    >
      <h3 className="text-2xl font-semibold text-gray-800 mb-2">
        {lead ? 'Edit Lead' : 'Create Lead'}
      </h3>

      <input 
        placeholder="First Name" 
        value={form.first_name||''} 
        onChange={e=>input('first_name', e.target.value)} 
        required
        className="px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />
      <input 
        placeholder="Last Name" 
        value={form.last_name||''} 
        onChange={e=>input('last_name', e.target.value)} 
        required
        className="px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />
      <input 
        placeholder="Email" 
        value={form.email||''} 
        onChange={e=>input('email', e.target.value)} 
        required
        className="px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />
      <input 
        placeholder="Phone" 
        value={form.phone||''} 
        onChange={e=>input('phone', e.target.value)}
        className="px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />
      <input 
        placeholder="Company" 
        value={form.company||''} 
        onChange={e=>input('company', e.target.value)}
        className="px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />
      <input 
        placeholder="City" 
        value={form.city||''} 
        onChange={e=>input('city', e.target.value)}
        className="px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />
      <input 
        placeholder="State" 
        value={form.state||''} 
        onChange={e=>input('state', e.target.value)}
        className="px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
      />

      <label className="flex flex-col text-gray-700 font-medium">
        Source
        <select 
          value={form.source} 
          onChange={e=>input('source', e.target.value)}
          className="mt-1 px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        >
          {sources.map(s=><option key={s} value={s}>{s}</option>)}
        </select>
      </label>

      <label className="flex flex-col text-gray-700 font-medium">
        Status
        <select 
          value={form.status} 
          onChange={e=>input('status', e.target.value)}
          className="mt-1 px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        >
          {statuses.map(s=><option key={s} value={s}>{s}</option>)}
        </select>
      </label>

      <label className="flex flex-col text-gray-700 font-medium">
        Score
        <input 
          type="number" min="0" max="100"
          value={form.score||0} 
          onChange={e=>input('score', Number(e.target.value))}
          className="mt-1 px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
      </label>

      <label className="flex flex-col text-gray-700 font-medium">
        Lead Value
        <input 
          type="number"
          value={form.lead_value||0} 
          onChange={e=>input('lead_value', Number(e.target.value))}
          className="mt-1 px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
      </label>

      <label className="flex flex-col text-gray-700 font-medium">
        Last Activity At
        <input 
          type="datetime-local"
          value={form.last_activity_at ? new Date(form.last_activity_at).toISOString().slice(0,16) : ''}
          onChange={e=>input('last_activity_at', e.target.value ? new Date(e.target.value).toISOString() : null)}
          className="mt-1 px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
      </label>

      <label className="flex items-center gap-2 text-gray-700 font-medium">
        <input 
          type="checkbox" 
          checked={!!form.is_qualified} 
          onChange={e=>input('is_qualified', e.target.checked)} 
          className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
        />
        Qualified
      </label>

      <div className="flex gap-3 mt-4">
        <button 
          type="submit"
          className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
        >
          {lead ? 'Save' : 'Create'}
        </button>
        {lead && (
          <button 
            type="button" 
            onClick={del}
            className="px-6 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition"
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}
