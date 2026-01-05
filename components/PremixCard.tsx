
import React, { useMemo, useEffect } from 'react';
import { PremixData, RatioType, CalculationResult } from '../types';
import { InputGroup } from './InputGroup';
import { AlertIcon, TrashIcon } from './Icons';

interface PremixCardProps {
  data: PremixData;
  initialConcentrationA: number;
  initialConcentrationB: number;
  onUpdate: (id: string, updates: Partial<PremixData>) => void;
  onDelete: (id: string) => void;
  globalLineBEnabled: boolean;
}

const PremixCard: React.FC<PremixCardProps> = ({
  data,
  initialConcentrationA,
  initialConcentrationB,
  onUpdate,
  onDelete,
  globalLineBEnabled
}) => {
  useEffect(() => {
    if (!globalLineBEnabled && data.mode === 'mix') {
      onUpdate(data.id, { mode: 'single' });
    }
  }, [globalLineBEnabled, data.mode, data.id, onUpdate]);

  const result: CalculationResult = useMemo(() => {
    const totalVolume = data.volumePerWell * data.numberOfWells;
    const CiA = initialConcentrationA;
    const CiB = initialConcentrationB;

    let ratioA = 1;
    let ratioB = 1;

    if (data.mode === 'mix') {
      switch (data.ratioType) {
        case RatioType.ONE_TO_ONE: ratioA = 1; ratioB = 1; break;
        case RatioType.THREE_TO_ONE: ratioA = 3; ratioB = 1; break;
        case RatioType.TEN_TO_ONE: ratioA = 10; ratioB = 1; break;
        case RatioType.FIFTY_TO_ONE: ratioA = 50; ratioB = 1; break;
        case RatioType.CUSTOM: 
          ratioA = data.customRatioA || 1;
          ratioB = data.customRatioB || 1;
          break;
      }
    }

    const totalParts = ratioA + ratioB;
    let reqVolA = 0;
    let reqVolB = 0;

    if (data.mode === 'single') {
      reqVolA = CiA > 0 ? (data.targetCellsPerWell * data.numberOfWells) / CiA : 0;
    } else {
      const cellsNeededA = (ratioA / totalParts) * data.targetCellsPerWell * data.numberOfWells;
      const cellsNeededB = (ratioB / totalParts) * data.targetCellsPerWell * data.numberOfWells;
      reqVolA = CiA > 0 ? cellsNeededA / CiA : 0;
      reqVolB = CiB > 0 ? cellsNeededB / CiB : 0;
    }

    const reqMedium = Math.max(0, totalVolume - reqVolA - reqVolB);
    const isConcentrationLow = (reqVolA + reqVolB) > totalVolume;

    return { totalVolume, requiredVolumeA: reqVolA, requiredVolumeB: reqVolB, requiredMedium: reqMedium, isConcentrationLow };
  }, [data, initialConcentrationA, initialConcentrationB]);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl md:rounded-2xl shadow-sm overflow-hidden transition-all hover:shadow-md">
      {/* Header */}
      <div className="bg-slate-50 border-b border-slate-200 px-5 py-4 md:px-6 md:py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 md:w-8 md:h-8 bg-white border border-slate-200 rounded-xl md:rounded-lg flex items-center justify-center text-slate-600 font-mono font-bold shadow-sm text-lg md:text-sm">
            {data.name}
          </div>
          <h3 className="font-bold text-slate-800 text-base md:text-sm">Task Settings</h3>
        </div>
        <button 
          onClick={() => onDelete(data.id)}
          className="p-3 md:p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl md:rounded-lg transition-all"
        >
          <TrashIcon className="w-6 h-6 md:w-5 md:h-5" />
        </button>
      </div>

      <div className="p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left: Inputs */}
        <div className="lg:col-span-7 space-y-8 md:space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Culture Selection</span>
            <div className="flex gap-2 p-1.5 bg-slate-100 rounded-2xl md:rounded-xl w-full md:w-fit border border-slate-200">
              <button
                onClick={() => onUpdate(data.id, { mode: 'single' })}
                className={`flex-1 md:flex-none px-4 py-3 md:py-2 rounded-xl md:rounded-lg text-sm font-bold transition-all ${
                  data.mode === 'single' ? 'bg-white text-blue-600 shadow-sm border border-blue-100' : 'text-slate-500'
                }`}
              >
                Single
              </button>
              <button
                disabled={!globalLineBEnabled}
                onClick={() => onUpdate(data.id, { mode: 'mix' })}
                className={`flex-1 md:flex-none px-4 py-3 md:py-2 rounded-xl md:rounded-lg text-sm font-bold transition-all ${
                  !globalLineBEnabled ? 'opacity-30 cursor-not-allowed' : ''
                } ${
                  data.mode === 'mix' ? 'bg-white text-blue-600 shadow-sm border border-blue-100' : 'text-slate-500'
                }`}
              >
                Mixed
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-x-6 md:gap-y-4">
            <InputGroup 
              label="Target Cells/Well"
              unit="10⁴"
              value={data.targetCellsPerWell}
              onChange={(val) => onUpdate(data.id, { targetCellsPerWell: parseFloat(val) || 0 })}
            />
            <InputGroup 
              label="Volume/Well"
              unit="mL"
              value={data.volumePerWell}
              onChange={(val) => onUpdate(data.id, { volumePerWell: parseFloat(val) || 0 })}
            />
            <InputGroup 
              label="Number of Wells"
              value={data.numberOfWells}
              onChange={(val) => onUpdate(data.id, { numberOfWells: parseInt(val) || 0 })}
            />
            
            {data.mode === 'mix' && (
              <div className="flex flex-col gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
                <label className="text-sm font-semibold text-slate-700 md:text-xs md:uppercase md:tracking-wider md:text-slate-500">Mixing Ratio (A:B)</label>
                <select
                  value={data.ratioType}
                  onChange={(e) => onUpdate(data.id, { ratioType: e.target.value as RatioType })}
                  className="w-full h-12 md:h-10 px-4 py-2 border border-slate-300 rounded-xl md:rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-base md:text-sm bg-white font-medium shadow-sm text-slate-900"
                >
                  {Object.values(RatioType).map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            )}
          </div>

          {data.mode === 'mix' && data.ratioType === RatioType.CUSTOM && (
            <div className="grid grid-cols-2 gap-4 animate-in zoom-in-95 duration-200">
              <InputGroup label="Ratio Part A" value={data.customRatioA} onChange={(val) => onUpdate(data.id, { customRatioA: parseFloat(val) || 0 })} />
              <InputGroup label="Ratio Part B" value={data.customRatioB} onChange={(val) => onUpdate(data.id, { customRatioB: parseFloat(val) || 0 })} />
            </div>
          )}
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-5 bg-blue-50/50 rounded-3xl md:rounded-2xl p-6 md:p-8 flex flex-col justify-between border border-blue-100/50">
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400 text-center lg:text-left">Preparation Recipe</h4>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-blue-100 border-dashed">
                <span className="text-slate-600 text-sm md:text-xs font-bold uppercase tracking-tight">Final Volume</span>
                <span className="mono font-bold text-xl md:text-lg text-slate-900">{result.totalVolume.toFixed(2)} mL</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-b border-blue-100 border-dashed">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span className="text-slate-600 text-sm md:text-xs font-bold uppercase tracking-tight">Suspension A</span>
                </div>
                <span className="mono font-bold text-xl md:text-lg text-blue-600">{result.requiredVolumeA.toFixed(4)} mL</span>
              </div>

              {data.mode === 'mix' && (
                <div className="flex justify-between items-center py-2 border-b border-blue-100 border-dashed">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    <span className="text-slate-600 text-sm md:text-xs font-bold uppercase tracking-tight">Suspension B</span>
                  </div>
                  <span className="mono font-bold text-xl md:text-lg text-purple-600">{result.requiredVolumeB.toFixed(4)} mL</span>
                </div>
              )}

              <div className="flex justify-between items-center py-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-slate-600 text-sm md:text-xs font-bold uppercase tracking-tight">Medium</span>
                </div>
                <span className="mono font-bold text-xl md:text-lg text-emerald-600">{result.requiredMedium.toFixed(4)} mL</span>
              </div>
            </div>
          </div>

          {result.isConcentrationLow && (
            <div className="mt-8 p-5 bg-red-50 border border-red-100 rounded-2xl flex gap-3 text-red-800 animate-pulse">
              <AlertIcon className="w-6 h-6 text-red-500 shrink-0" />
              <div className="text-sm">
                <p className="font-bold text-base md:text-sm">Concentration too low!</p>
                <p className="mt-1 opacity-90">Requested cells exceed final volume. Centrifugation required.</p>
                <div className="mt-3 bg-red-100/50 px-3 py-2 rounded-xl inline-block font-mono font-bold text-base">
                   Req: {(result.requiredVolumeA + result.requiredVolumeB).toFixed(3)} mL
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PremixCard;
