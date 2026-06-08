'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const industries = [
  'Tech', 'Healthcare', 'Finance', 'Real Estate', 'Retail', 
  'Education', 'Manufacturing', 'Hospitality', 'Legal', 'Marketing'
];

export default function SettingsPage() {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [industry, setIndustry] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const router = useRouter();

  useEffect(() => {
    async function fetchBusiness() {
      try {
        const res = await fetch('/api/business');
        const data = await res.json();
        if (data && data.id) {
          setId(data.id);
          setName(data.name);
          setIndustry(data.industry);
        } else {
          // If no business profile, redirect to onboarding
          router.push('/');
        }
      } catch (error) {
        console.error('Error fetching business:', error);
        setMessage({ type: 'error', text: 'Failed to load business profile' });
      } finally {
        setLoading(false);
      }
    }
    fetchBusiness();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !industry) return;

    setSaving(true);
    setMessage({ type: '', text: '' });
    
    try {
      const res = await fetch('/api/business', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, name, industry }),
      });

      if (res.ok) {
        setMessage({ type: 'success', text: 'Settings updated successfully!' });
      } else {
        const error = await res.json();
        setMessage({ type: 'error', text: error.error || 'Something went wrong' });
      }
    } catch (error) {
      console.error('Error updating business:', error);
      setMessage({ type: 'error', text: 'Failed to update business profile' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500">Manage your business profile and preferences.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-6 pb-2 border-b border-slate-100">
            Business Profile
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {message.text && (
              <div className={`p-4 rounded-lg text-sm font-medium ${
                message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
              }`}>
                {message.text}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1">
                  Business Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-slate-900"
                />
              </div>

              <div>
                <label htmlFor="industry" className="block text-sm font-semibold text-slate-700 mb-1">
                  Industry
                </label>
                <select
                  id="industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-slate-900 appearance-none"
                >
                  {industries.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md shadow-indigo-200 transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:transform-none"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="mt-12 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-4 text-red-600">
            Danger Zone
          </h2>
          <p className="text-slate-500 text-sm mb-6">
            Deleting your business profile will also remove all generated leads. This action cannot be undone.
          </p>
          <button
            onClick={() => alert('This feature is coming soon!')}
            className="px-4 py-2 border border-red-200 text-red-600 hover:bg-red-50 font-medium rounded-lg transition-colors"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
