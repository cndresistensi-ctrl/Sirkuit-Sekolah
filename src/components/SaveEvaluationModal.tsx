import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { CircuitEvaluationResult, SchoolProfile } from '../types/schoolPcb';
import { StatusIndicator } from './StatusIndicator';

interface SaveEvaluationModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: SchoolProfile;
  evaluation: CircuitEvaluationResult;
  onSave: (payload: { periodLabel: string; evaluatorName: string; notes: string }) => void;
}

export function SaveEvaluationModal({
  isOpen,
  onClose,
  profile,
  evaluation,
  onSave,
}: SaveEvaluationModalProps) {
  const [periodLabel, setPeriodLabel] = useState('Evaluasi Tengah Semester');
  const [evaluatorName, setEvaluatorName] = useState(profile.principalName);
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!periodLabel.trim() || !evaluatorName.trim()) return;
    onSave({
      periodLabel: periodLabel.trim(),
      evaluatorName: evaluatorName.trim(),
      notes: notes.trim(),
    });
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="save-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-md overflow-hidden shadow-lg">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 id="save-modal-title" className="font-display text-base font-semibold text-slate-900">
            Simpan Arsip Evaluasi Sekolah
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela simpan"
            className="p-1 text-slate-400 hover:text-slate-700 rounded-md"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500">{profile.schoolName}</div>
              <div className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                Skor {evaluation.overallScore} / 100 · Mutu {evaluation.grade}
              </div>
            </div>
            <StatusIndicator status={evaluation.overallStatus} />
          </div>

          <div>
            <label htmlFor="periodLabel" className="block text-xs font-medium text-slate-700 mb-1">
              Nama Periode Evaluasi
            </label>
            <input
              id="periodLabel"
              type="text"
              required
              value={periodLabel}
              onChange={(e) => setPeriodLabel(e.target.value)}
              placeholder="Contoh: Evaluasi Triwulan 1"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div>
            <label htmlFor="evaluatorName" className="block text-xs font-medium text-slate-700 mb-1">
              Nama Evaluator / Penanggung Jawab
            </label>
            <input
              id="evaluatorName"
              type="text"
              required
              value={evaluatorName}
              onChange={(e) => setEvaluatorName(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div>
            <label htmlFor="evalNotes" className="block text-xs font-medium text-slate-700 mb-1">
              Catatan Tindak Lanjut (Opsional)
            </label>
            <textarea
              id="evalNotes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tuliskan prioritas perbaikan atau catatan rapat..."
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors"
            >
              Simpan Catatan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
