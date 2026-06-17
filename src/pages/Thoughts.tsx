import React, { useState, useRef, useEffect } from 'react';

const API_BASE_URL = 'https://eddiekhanna-portfolio-42ed03953b3b.herokuapp.com/api';

const Chevron = ({ open }: { open: boolean }) => (
  <svg
    width="10"
    height="10"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`transition-transform duration-200 ${open ? '-rotate-90' : ''}`}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

interface DropdownProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const Dropdown = ({ label, value, options, onChange, open, onToggle, onClose }: DropdownProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open, onClose]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={onToggle}
        className="flex items-center space-x-1.5 text-gray-700 hover:text-[#228B22] transition-colors"
      >
        <span>{value || label}</span>
        <Chevron open={open} />
      </button>
      {open && (
        <div className="absolute left-0 mt-2 flex flex-col items-start space-y-1.5">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => {
                onChange(opt);
                onClose();
              }}
              className="text-gray-600 hover:text-[#228B22] transition-colors"
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const TOKEN_KEY = 'thoughts_auth_token';

interface Thought {
  id: string;
  text: string;
  year: number;
  month: number;
  time: string;
  created_at: string;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

const pad2 = (n: number) => n.toString().padStart(2, '0');

const Thoughts = () => {
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [openMenu, setOpenMenu] = useState<'year' | 'month' | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));

  const [thoughts, setThoughts] = useState<Thought[]>([]);
  const [loadingThoughts, setLoadingThoughts] = useState(false);
  const [thoughtsError, setThoughtsError] = useState('');

  const [showAdd, setShowAdd] = useState(false);
  const [newText, setNewText] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [addError, setAddError] = useState('');
  const [addSubmitting, setAddSubmitting] = useState(false);

  const isLoggedIn = !!token;

  const years = ['2026'];
  const months = [...MONTHS];

  const monthIndex = month ? MONTHS.indexOf(month as typeof MONTHS[number]) + 1 : 0;

  useEffect(() => {
    if (!year || !month) {
      setThoughts([]);
      setThoughtsError('');
      return;
    }
    const controller = new AbortController();
    setLoadingThoughts(true);
    setThoughtsError('');
    fetch(`${API_BASE_URL}/thoughts?year=${year}&month=${monthIndex}`, {
      signal: controller.signal,
    })
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || 'Failed to load thoughts');
        setThoughts(data.thoughts || []);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setThoughtsError(err.message);
      })
      .finally(() => setLoadingThoughts(false));
    return () => controller.abort();
  }, [year, month, monthIndex]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setLoginError('');
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setLoginError(data.error || 'Login failed');
        return;
      }
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setShowLogin(false);
      setPassword('');
    } catch {
      setLoginError('Could not reach server. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE_URL}/logout`, { method: 'POST' });
    } catch {
      // Logout is stateless on the server; ignore network errors.
    }
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
  };

  const closeLoginModal = () => {
    setShowLogin(false);
    setPassword('');
    setLoginError('');
  };

  const openAddModal = () => {
    const now = new Date();
    setNewText('');
    setNewDate(`${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`);
    setNewTime(`${pad2(now.getHours())}:${pad2(now.getMinutes())}`);
    setAddError('');
    setShowAdd(true);
  };

  const closeAddModal = () => {
    setShowAdd(false);
    setAddError('');
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim() || !newDate || !newTime) return;
    setAddSubmitting(true);
    setAddError('');
    try {
      const iso = new Date(`${newDate}T${newTime}`).toISOString();
      const response = await fetch(`${API_BASE_URL}/thoughts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: newText.trim(), time: iso }),
      });
      const data = await response.json();
      if (!response.ok) {
        setAddError(data.error || 'Failed to add thought');
        return;
      }
      const created: Thought | null = data.thought;
      if (created && created.year === Number(year) && created.month === monthIndex) {
        setThoughts((prev) =>
          [...prev, created].sort((a, b) => a.time.localeCompare(b.time))
        );
      }
      setShowAdd(false);
    } catch {
      setAddError('Could not reach server. Try again.');
    } finally {
      setAddSubmitting(false);
    }
  };

  const formatThoughtTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen pt-24">
      <h1 className="text-4xl font-light text-gray-800 text-center mb-8">Thoughts</h1>

      <div className="flex justify-start space-x-8 text-sm max-w-5xl mx-auto px-4">
        <Dropdown
          label="Year"
          value={year}
          options={years}
          onChange={setYear}
          open={openMenu === 'year'}
          onToggle={() => setOpenMenu(openMenu === 'year' ? null : 'year')}
          onClose={() => setOpenMenu(null)}
        />
        <Dropdown
          label="Month"
          value={month}
          options={months}
          onChange={setMonth}
          open={openMenu === 'month'}
          onToggle={() => setOpenMenu(openMenu === 'month' ? null : 'month')}
          onClose={() => setOpenMenu(null)}
        />
        <button
          onClick={isLoggedIn ? handleLogout : () => setShowLogin(true)}
          className="text-gray-700 hover:text-[#228B22] transition-colors"
        >
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>
        {isLoggedIn && (
          <button
            onClick={openAddModal}
            className="text-gray-700 hover:text-[#228B22] transition-colors"
          >
            Add
          </button>
        )}
      </div>

      <div className="max-w-2xl mx-auto px-4 mt-10 text-sm">
        {!year || !month ? (
          <p className="text-gray-500">Select a year and month to see what I was thinking about.</p>
        ) : loadingThoughts ? (
          <p className="text-gray-500">Loading...</p>
        ) : thoughtsError ? (
          <p className="text-red-600">{thoughtsError}</p>
        ) : thoughts.length === 0 ? (
          <p className="text-gray-500">No thoughts for {month} {year}.</p>
        ) : (
          <ul className="space-y-6">
            {thoughts.map((t) => (
              <li key={t.id} className="border-l-2 border-[#228B22]/40 pl-4">
                <div className="text-xs text-gray-500 mb-1">{formatThoughtTime(t.time)}</div>
                <div className="text-gray-800 whitespace-pre-wrap">{t.text}</div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {showAdd && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
          onClick={closeAddModal}
        >
          <form
            onSubmit={handleAddSubmit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-lg shadow-lg p-6 w-96"
          >
            <label className="block text-sm text-gray-700 mb-2">Thought</label>
            <textarea
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              autoFocus
              disabled={addSubmitting}
              rows={4}
              className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-[#228B22] disabled:opacity-50 resize-none"
            />

            <div className="flex space-x-3 mt-3">
              <div className="flex-1">
                <label className="block text-xs text-gray-600 mb-1">Date</label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  disabled={addSubmitting}
                  className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-[#228B22] disabled:opacity-50"
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs text-gray-600 mb-1">Time</label>
                <input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  disabled={addSubmitting}
                  className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-[#228B22] disabled:opacity-50"
                />
              </div>
            </div>

            {addError && (
              <p className="mt-2 text-xs text-red-600">{addError}</p>
            )}

            <div className="mt-4 flex justify-end space-x-3 text-sm">
              <button
                type="button"
                onClick={closeAddModal}
                disabled={addSubmitting}
                className="text-gray-600 hover:text-[#228B22] transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={addSubmitting || !newText.trim() || !newDate || !newTime}
                className="text-[#228B22] hover:text-[#556B2F] transition-colors disabled:opacity-50"
              >
                {addSubmitting ? 'Adding...' : 'Add'}
              </button>
            </div>
          </form>
        </div>
      )}

      {showLogin && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
          onClick={closeLoginModal}
        >
          <form
            onSubmit={handleLoginSubmit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-lg shadow-lg p-6 w-80"
          >
            <label className="block text-sm text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              disabled={submitting}
              className="w-full px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-[#228B22] disabled:opacity-50"
            />
            {loginError && (
              <p className="mt-2 text-xs text-red-600">{loginError}</p>
            )}
            <div className="mt-4 flex justify-end space-x-3 text-sm">
              <button
                type="button"
                onClick={closeLoginModal}
                disabled={submitting}
                className="text-gray-600 hover:text-[#228B22] transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || !password}
                className="text-[#228B22] hover:text-[#556B2F] transition-colors disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Thoughts;
