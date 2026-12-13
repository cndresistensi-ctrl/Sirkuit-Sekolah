import { ANALOGY_CONCEPTS, PCB_TRACES } from '../data/pcbSchoolData';
import { PcbComponent } from '../types/schoolPcb';

interface AnalogyGuideViewProps {
  components: PcbComponent[];
  onInspectOnBoard: (id: PcbComponent['id']) => void;
}

export function AnalogyGuideView({ components, onInspectOnBoard }: AnalogyGuideViewProps) {
  return (
    <div className="space-y-8">
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Mengapa Sekolah Dianalogikan sebagai Papan PCB?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-2.5">
            Pada perangkat elektronik, sebuah papan sirkuit (Printed Circuit Board) bekerja bukan
            karena satu chip yang mahal, melainkan karena seluruh komponen mendapat tegangan stabil,
            tersambung melalui jalur tembaga yang utuh, dan memiliki sensor umpan balik. Pendekatan
            ini membantu kepala sekolah, guru, dan komite melihat hubungan sebab-akibat antar bidang
            manajemen sekolah secara sederhana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 pt-6 border-t border-slate-200">
          {ANALOGY_CONCEPTS.map((concept, idx) => (
            <div key={concept.id} className="space-y-2">
              <div className="font-mono text-xs text-toska-700 font-medium">
                0{idx + 1}. {concept.unitMeasure}
              </div>
              <h3 className="font-display text-base font-semibold text-slate-900">
                {concept.pcbTerm}
              </h3>
              <div className="text-xs font-medium text-slate-500">
                Padanan Sekolah: {concept.schoolTerm}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed pt-1">
                {concept.explanation}
              </p>
              <p className="text-xs text-slate-700 font-medium pt-1">
                Cara cek: {concept.checkMethod}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Component Mapping Matrix */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="font-display text-base font-semibold text-slate-900">
            Peta 6 Komponen Utama & 7 Jalur Sinyal Sekolah
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Ringkasan fungsi setiap blok IC beserta risiko operasional jika terjadi gangguan.
          </p>
        </div>

        {/* Mobile / Gadget Component Cards */}
        <div className="md:hidden divide-y divide-slate-200">
          {components.map((comp) => (
            <div key={`mob-${comp.id}`} className="p-4 space-y-2 text-xs">
              <div className="flex items-start justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onInspectOnBoard(comp.id)}
                  className="text-left hover:underline"
                >
                  <div className="font-mono font-semibold text-toska-700">
                    {comp.id} · {comp.packageType}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5">
                    {comp.schoolUnit}
                  </div>
                  <div className="text-slate-500">{comp.partName}</div>
                </button>
                <span className="font-mono font-semibold text-slate-900 bg-slate-100 px-2 py-1 rounded shrink-0 tabular-nums">
                  Bobot {comp.weight}%
                </span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                <strong className="text-slate-800">Peran:</strong> {comp.analogySummary}
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong className="text-slate-800">Dampak:</strong> {comp.failureSymptom}
              </p>
            </div>
          ))}
        </div>

        {/* PC / Desktop Component Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 bg-slate-50">
                <th className="py-3 px-6">Kode & Jenis IC</th>
                <th className="py-3 px-4">Bidang Sekolah</th>
                <th className="py-3 px-4">Peran Sirkuit</th>
                <th className="py-3 px-4">Dampak Kerusakan</th>
                <th className="py-3 px-6 text-right">Bobot</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {components.map((comp) => (
                <tr key={comp.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-6 align-top">
                    <button
                      type="button"
                      onClick={() => onInspectOnBoard(comp.id)}
                      className="text-left hover:underline"
                    >
                      <div className="font-mono text-xs font-semibold text-toska-700">
                        {comp.id} · {comp.packageType}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{comp.partName}</div>
                    </button>
                  </td>
                  <td className="py-3.5 px-4 align-top font-medium text-slate-900">
                    {comp.schoolUnit}
                  </td>
                  <td className="py-3.5 px-4 align-top text-xs text-slate-600 max-w-xs leading-relaxed">
                    {comp.analogySummary}
                  </td>
                  <td className="py-3.5 px-4 align-top text-xs text-slate-600 max-w-xs leading-relaxed">
                    {comp.failureSymptom}
                  </td>
                  <td className="py-3.5 px-6 align-top text-right font-mono text-sm font-medium text-slate-900 tabular-nums">
                    {comp.weight}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Trace Flow Directory */}
        <div className="px-6 py-5 bg-slate-50 border-t border-slate-200">
          <h4 className="font-display text-sm font-semibold text-slate-900 mb-3">
            Aliran Sinyal Jalur Tembaga (Copper Traces)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PCB_TRACES.map((tr) => (
              <div
                key={tr.id}
                className="bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs"
              >
                <div className="font-mono font-semibold text-slate-800">
                  {tr.from} → {tr.to}
                </div>
                <div className="text-slate-700 font-medium mt-0.5">{tr.label}</div>
                <div className="text-slate-500 mt-0.5">Tipe sinyal: {tr.signalType}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
