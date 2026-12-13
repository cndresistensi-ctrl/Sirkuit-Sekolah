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
    <header className="no-print sticky top-0 z-30 border-t-4 border-t-toska-600 border-b border-slate-200 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        <button
          type="button"
          onClick={() => onTabChange('pcb')}
          className="inline-flex items-center gap-2 sm:gap-2.5 font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-toska-600 rounded"
        >
          {!logoError && (
            <img
              src={SCHOOL_LOGO_URL}
              alt="Logo PPM Al Azhar Muncar"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
            />
          )}
          <span>SirkuitSekolah</span>
        </button>

        {/* PC Navigation */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Navigasi Utama"
        >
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
            className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-white bg-toska-700 hover:bg-toska-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-toska-600 focus-visible:ring-offset-2"
          >
            <span className="sm:hidden">Simpan</span>
            <span className="hidden sm:inline">Simpan Evaluasi</span>
          </button>
        </div>
      </div>

      {/* Mobile / Gadget Navigation Bar */}
      <nav
        className="md:hidden grid grid-cols-4 border-t border-slate-100 bg-slate-50/60"
        aria-label="Navigasi Gawai"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`py-2.5 px-1 text-xs font-medium border-b-2 text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-toska-600 ${
                isActive
                  ? 'border-toska-600 text-toska-900 bg-white font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
