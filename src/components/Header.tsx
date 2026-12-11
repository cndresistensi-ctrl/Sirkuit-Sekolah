export type ActiveTab = 'pcb' | 'indicators' | 'evaluation' | 'analogy';

interface HeaderProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onOpenSaveModal: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'pcb', label: 'Papan PCB' },
  { id: 'indicators', label: 'Indikator' },
  { id: 'evaluation', label: 'Evaluasi' },
  { id: 'analogy', label: 'Analogi' },
];

export function Header({ activeTab, onTabChange, onOpenSaveModal }: HeaderProps) {
  return (
    <header className="no-print border-b border-slate-200 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onTabChange('pcb')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded"
        >
          SirkuitSekolah
        </button>

        <nav className="flex items-center gap-5 sm:gap-7 overflow-x-auto" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`py-5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                  isActive
                    ? 'border-emerald-700 text-slate-900'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenSaveModal}
            className="px-4 py-2 text-sm font-medium text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            Simpan Evaluasi
          </button>
        </div>
      </div>
    </header>
  );
}
