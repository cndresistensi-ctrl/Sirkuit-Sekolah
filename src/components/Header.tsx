import { useState } from 'react';

export type ActiveTab = 'pcb' | 'indicators' | 'evaluation' | 'analogy';

const SCHOOL_LOGO_URL = './assets/aistudio/Lambang_Azhar_BW__2___1__1d444847.png';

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
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="no-print border-t-4 border-t-toska-600 border-b border-slate-200 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onTabChange('pcb')}
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-toska-600 rounded"
        >
          {!logoError && (
            <img
              src={SCHOOL_LOGO_URL}
              alt="Logo PPM Al Azhar Muncar"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="w-8 h-8 object-contain shrink-0"
            />
          )}
          <span>SirkuitSekolah</span>
        </button>

        <nav className="flex items-center gap-5 sm:gap-7 overflow-x-auto" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`py-5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-toska-600 ${
                  isActive
                    ? 'border-toska-600 text-toska-900'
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
            className="px-4 py-2 text-sm font-medium text-white bg-toska-700 hover:bg-toska-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-toska-600 focus-visible:ring-offset-2"
          >
            Simpan Evaluasi
          </button>
        </div>
      </div>
    </header>
  );
}
