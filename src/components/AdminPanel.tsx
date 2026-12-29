import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Copy,
  Check,
  MessageCircle,
  Plus,
  Trash2,
  RefreshCw,
  Search,
  UserCheck,
  UserX,
} from 'lucide-react';
import { authFetch } from '../lib/firebase.ts';
import type { ActivationCodeRecord, AdminOverviewResponse } from '../types.ts';

interface AdminPanelProps {
  onNotify: (msg: string) => void;
  onCopyText: (text: string, label: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onNotify, onCopyText }) => {
  const [overview, setOverview] = useState<AdminOverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [tab, setTab] = useState<'codes' | 'students'>('codes');
  const [quantity, setQuantity] = useState(5);
  const [note, setNote] = useState('');
  const [generating, setGenerating] = useState(false);

  const [codeFilter, setCodeFilter] = useState<'all' | 'available' | 'used'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [updatingStudentId, setUpdatingStudentId] = useState<number | null>(null);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await authFetch('/api/admin/overview');
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not load admin dashboard.');
      }
      setOverview(data as AdminOverviewResponse);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load admin data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity < 1 || quantity > 100) {
      onNotify('Enter a batch size between 1 and 100.');
      return;
    }
    setGenerating(true);
    try {
      const res = await authFetch('/api/admin/codes', {
        method: 'POST',
        body: JSON.stringify({ quantity, note }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate activation codes.');
      }
      const generated: ActivationCodeRecord[] = data.codes || [];
      onNotify(`Generated ${generated.length} unique activation ${generated.length === 1 ? 'code' : 'codes'}.`);
      setNote('');
      await loadOverview();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Could not generate codes.');
    } finally {
      setGenerating(false);
    }
  };

  const handleDeleteCode = async (id: number) => {
    try {
      const res = await authFetch(`/api/admin/codes/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not revoke code.');
      }
      setConfirmDeleteId(null);
      onNotify('Unused activation code removed.');
      await loadOverview();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Failed to remove code.');
    }
  };

  const handleToggleStudent = async (studentId: number, nextActivated: boolean) => {
    setUpdatingStudentId(studentId);
    try {
      const res = await authFetch(`/api/admin/students/${studentId}`, {
        method: 'PATCH',
        body: JSON.stringify({ isActivated: nextActivated }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not update student status.');
      }
      onNotify(nextActivated ? 'Student access activated.' : 'Student access revoked.');
      await loadOverview();
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Failed to update student.');
    } finally {
      setUpdatingStudentId(null);
    }
  };

  const buildWhatsAppShareUrl = (code: string) => {
    const message = `Welcome to The Science Square Tutorials CBT App (Wounds to Wings)!\n\nYour unique single-use activation code is:\n${code}\n\nSign in with Google on the app and enter this code to unlock all 11 chapter summaries and 154 JAMB questions. Note: This code works once only.`;
    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  };

  const copyCode = (item: ActivationCodeRecord) => {
    onCopyText(item.code, `Code ${item.code}`);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const filteredCodes = useMemo(() => {
    if (!overview) return [];
    const q = searchQuery.trim().toLowerCase();
    return overview.codes.filter((c) => {
      if (codeFilter === 'available' && c.isUsed) return false;
      if (codeFilter === 'used' && !c.isUsed) return false;
      if (!q) return true;
      return (
        c.code.toLowerCase().includes(q) ||
        c.note.toLowerCase().includes(q) ||
        (c.usedByEmail ?? '').toLowerCase().includes(q)
      );
    });
  }, [overview, codeFilter, searchQuery]);

  const filteredStudents = useMemo(() => {
    if (!overview) return [];
    const q = searchQuery.trim().toLowerCase();
    return overview.students.filter((s) => {
      if (s.role === 'admin') return false;
      if (!q) return true;
      return (
        s.email.toLowerCase().includes(q) ||
        s.displayName.toLowerCase().includes(q) ||
        (s.activationCodeUsed ?? '').toLowerCase().includes(q)
      );
    });
  }, [overview, searchQuery]);

  const formatDate = (iso: string | null) => {
    if (!iso) return '—';
    return new Date(iso).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  };

  if (loading && !overview) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-600">
        Loading administrator dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-rose-800">{error}</p>
        <button
          type="button"
          onClick={loadOverview}
          className="px-4 py-2 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
        >
          Retry
        </button>
      </div>
    );
  }

  const metrics = overview!.metrics;

  return (
    <section className="space-y-6">
      {/* Header Row */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Admin Activation Console
          </h1>
          <p className="text-sm text-slate-600">
            Generate unique single-use activation codes to send via WhatsApp and manage student access.
          </p>
        </div>
        <button
          type="button"
          onClick={loadOverview}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>Refresh</span>
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 mb-1">Total Codes</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{metrics.totalCodes}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 mb-1">Available</p>
          <p className="text-2xl font-bold text-emerald-700 tabular-nums">{metrics.availableCodes}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 mb-1">Redeemed</p>
          <p className="text-2xl font-bold text-amber-600 tabular-nums">{metrics.usedCodes}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 mb-1">Students</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{metrics.totalStudents}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 mb-1">Activated</p>
          <p className="text-2xl font-bold text-emerald-700 tabular-nums">{metrics.activatedStudents}</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500 mb-1">Quiz Attempts</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{metrics.totalAttempts}</p>
        </div>
      </div>

      {/* Generate Batch Card */}
      <form
        onSubmit={handleGenerate}
        className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-end gap-4"
      >
        <div className="w-full lg:w-44 space-y-1.5">
          <label htmlFor="code-qty" className="block text-xs font-semibold text-slate-700">
            Quantity (1–100)
          </label>
          <input
            id="code-qty"
            type="number"
            min={1}
            max={100}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-700"
          />
        </div>
        <div className="flex-1 space-y-1.5">
          <label htmlFor="code-note" className="block text-xs font-semibold text-slate-700">
            Optional Note (e.g. student name or batch label)
          </label>
          <input
            id="code-note"
            type="text"
            maxLength={120}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. January Cohort or Ada Okafor"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {[1, 5, 10, 20].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setQuantity(preset)}
              className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                quantity === preset
                  ? 'border-emerald-700 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {preset}
            </button>
          ))}
          <button
            type="submit"
            disabled={generating}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white text-sm font-bold transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{generating ? 'Generating...' : 'Generate Codes'}</span>
          </button>
        </div>
      </form>

      {/* Main Management Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="p-4 sm:px-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
            <button
              type="button"
              onClick={() => setTab('codes')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === 'codes' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Activation Codes ({overview!.codes.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('students')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === 'students' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Students ({metrics.totalStudents})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tab === 'codes' && (
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(['all', 'available', 'used'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setCodeFilter(status)}
                    className={`px-2.5 py-1 rounded text-xs font-medium capitalize transition-colors ${
                      codeFilter === status
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            )}
            <div className="relative w-full sm:w-auto">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tab === 'codes' ? 'Search code or email...' : 'Search student...'}
                className="pl-8 pr-3 py-2 sm:py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-700 w-full sm:w-56"
              />
            </div>
          </div>
        </div>

        {tab === 'codes' ? (
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Note</th>
                  <th className="py-3 px-4">Redeemed By</th>
                  <th className="py-3 px-4">Created</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {filteredCodes.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 px-4 text-center text-slate-500">
                      No activation codes match your filter. Generate your first batch above.
                    </td>
                  </tr>
                ) : (
                  filteredCodes.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4 font-mono font-semibold text-slate-900 whitespace-nowrap">
                        {item.code}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`text-xs font-semibold ${
                            item.isUsed ? 'text-amber-700' : 'text-emerald-700'
                          }`}
                        >
                          {item.isUsed ? 'Redeemed' : 'Available'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-600 max-w-[180px] truncate">
                        {item.note || '—'}
                      </td>
                      <td className="py-3 px-4 text-slate-600 max-w-[200px] truncate">
                        {item.usedByEmail || '—'}
                      </td>
                      <td className="py-3 px-4 text-slate-500 whitespace-nowrap tabular-nums">
                        {formatDate(item.createdAt)}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => copyCode(item)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                            title="Copy code"
                          >
                            {copiedId === item.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            <span>Copy</span>
                          </button>
                          {!item.isUsed && (
                            <>
                              <a
                                href={buildWhatsAppShareUrl(item.code)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold transition-colors"
                                title="Send via WhatsApp"
                              >
                                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Send</span>
                              </a>
                              {confirmDeleteId === item.id ? (
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteCode(item.id)}
                                    className="px-2 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="px-2 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium hover:bg-slate-200"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(item.id)}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                                  aria-label={`Revoke code ${item.code}`}
                                  title="Delete unused code"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full min-w-[580px] text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">Access</th>
                  <th className="py-3 px-4">Code Used</th>
                  <th className="py-3 px-4">Attempts</th>
                  <th className="py-3 px-4">Avg Score</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 px-4 text-center text-slate-500">
                      No students have registered yet.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900">
                          {student.displayName || 'Unnamed Student'}
                        </div>
                        <div className="text-xs text-slate-500">{student.email}</div>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`text-xs font-semibold ${
                            student.isActivated ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {student.isActivated ? 'Activated' : 'Locked'}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-700 whitespace-nowrap">
                        {student.activationCodeUsed || '—'}
                      </td>
                      <td className="py-3 px-4 text-slate-700 tabular-nums whitespace-nowrap">
                        {student.attemptCount}
                      </td>
                      <td className="py-3 px-4 text-slate-700 tabular-nums whitespace-nowrap font-semibold">
                        {student.attemptCount > 0 ? `${student.averageScore}%` : '—'}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          disabled={updatingStudentId === student.id}
                          onClick={() => handleToggleStudent(student.id, !student.isActivated)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors disabled:opacity-50 ${
                            student.isActivated
                              ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200'
                              : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
                          }`}
                        >
                          {student.isActivated ? (
                            <>
                              <UserX className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Revoke</span>
                            </>
                          ) : (
                            <>
                              <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Activate</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
