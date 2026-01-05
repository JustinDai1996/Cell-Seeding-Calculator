
import React, { useState, useCallback } from 'react';
import { PremixData, RatioType } from './types';
import PremixCard from './components/PremixCard';
import { BeakerIcon, PlusIcon } from './components/Icons';

const App: React.FC = () => {
  const [concentrationA, setConcentrationA] = useState<number>(100);
  const [concentrationB, setConcentrationB] = useState<number>(100);
  const [isLineBEnabled, setIsLineBEnabled] = useState<boolean>(false);
  
  const [premixes, setPremixes] = useState<PremixData[]>([
    {
      id: '1',
      name: '01',
      mode: 'single',
      targetCellsPerWell: 1, 
      volumePerWell: 1,     
      numberOfWells: 1,     
      ratioType: RatioType.ONE_TO_ONE,
      customRatioA: 1,
      customRatioB: 1
    }
  ]);

  const addPremix = useCallback(() => {
    const nextId = (premixes.length + 1).toString().padStart(2, '0');
    setPremixes(prev => [
      ...prev,
      {
        id: Math.random().toString(36).substr(2, 9),
        name: nextId,
        mode: 'single',
        targetCellsPerWell: 1,
        volumePerWell: 1,
        numberOfWells: 1,
        ratioType: RatioType.ONE_TO_ONE,
        customRatioA: 1,
        customRatioB: 1
      }
    ]);
  }, [premixes.length]);

  const updatePremix = useCallback((id: string, updates: Partial<PremixData>) => {
    setPremixes(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const deletePremix = useCallback((id: string) => {
    setPremixes(prev => prev.filter(p => p.id !== id));
  }, []);

  const resetAll = useCallback(() => {
    if (confirm("Reset all data and configurations?")) {
      setConcentrationA(100);
      setConcentrationB(100);
      setIsLineBEnabled(false);
      setPremixes([{
        id: '1',
        name: '01',
        mode: 'single',
        targetCellsPerWell: 1,
        volumePerWell: 1,
        numberOfWells: 1,
        ratioType: RatioType.ONE_TO_ONE,
        customRatioA: 1,
        customRatioB: 1
      }]);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 pb-32 md:pb-12">
      {/* Sticky Header Container */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <header className="max-w-5xl mx-auto px-4 py-3 md:px-6 md:py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="bg-blue-600 p-1.5 md:p-2 rounded-lg md:rounded-xl text-white">
              <BeakerIcon className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <h1 className="text-base md:text-xl font-bold text-slate-900 leading-tight">Cell Seeding</h1>
              <p className="hidden md:block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Lab Calculator</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
             <button 
              onClick={resetAll}
              className="px-3 py-2 md:px-4 md:py-1.5 text-xs md:text-sm font-bold text-slate-500 hover:text-red-600 transition-colors"
             >
               Reset
             </button>
             <button 
              onClick={addPremix}
              className="px-4 py-2 md:px-5 md:py-2 bg-blue-600 text-white rounded-xl md:rounded-lg text-xs md:text-sm font-bold shadow-md shadow-blue-200 hover:bg-blue-700 transition-all flex items-center gap-2"
             >
               <PlusIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />
               <span className="hidden sm:inline">Add Premix</span>
               <span className="sm:hidden">Add</span>
             </button>
          </div>
        </header>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-6 md:px-6 md:py-8 space-y-6 md:space-y-10">
        {/* Global Configuration */}
        <section className="bg-slate-900 rounded-[2.5rem] md:rounded-3xl p-6 md:p-10 text-white shadow-2xl shadow-slate-200/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 md:mb-10">
            <div>
              <h2 className="text-xl md:text-lg font-bold flex items-center gap-3">
                <span className="w-1.5 h-7 md:h-6 bg-blue-500 rounded-full" />
                Initial Concentrations
              </h2>
              <p className="text-slate-400 text-sm md:text-xs mt-1 font-medium">Measurement of master stocks</p>
            </div>
            
            <label className="flex items-center justify-between md:justify-start gap-4 cursor-pointer bg-slate-800/50 px-5 py-3 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-all group">
              <span className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors">Enable Cell B</span>
              <div className="relative inline-flex items-center">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={isLineBEnabled}
                  onChange={(e) => setIsLineBEnabled(e.target.checked)}
                />
                <div className="w-12 h-7 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </div>
            </label>
          </div>

          <div className={`grid grid-cols-1 gap-6 md:gap-10 transition-all duration-500 ${isLineBEnabled ? 'md:grid-cols-2' : 'max-w-md'}`}>
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-sm shadow-blue-500/50"></span>
                Cell Line A
              </label>
              <div className="relative">
                <input 
                  type="number"
                  inputMode="decimal"
                  value={concentrationA}
                  onChange={(e) => setConcentrationA(parseFloat(e.target.value) || 0)}
                  className="w-full h-16 md:h-14 bg-slate-800/80 border border-slate-700 rounded-[1.25rem] px-6 text-3xl md:text-2xl mono font-bold text-white focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all shadow-inner"
                  placeholder="0.00"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold mono text-sm">10⁴/mL</span>
              </div>
            </div>

            {isLineBEnabled && (
              <div className="space-y-3 animate-in fade-in slide-in-from-right-4 duration-500">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-sm shadow-purple-500/50"></span>
                  Cell Line B
                </label>
                <div className="relative">
                  <input 
                    type="number"
                    inputMode="decimal"
                    value={concentrationB}
                    onChange={(e) => setConcentrationB(parseFloat(e.target.value) || 0)}
                    className="w-full h-16 md:h-14 bg-slate-800/80 border border-slate-700 rounded-[1.25rem] px-6 text-3xl md:text-2xl mono font-bold text-white focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 outline-none transition-all shadow-inner"
                    placeholder="0.00"
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold mono text-sm">10⁴/mL</span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Premix Cards List */}
        <section className="space-y-6 md:space-y-8">
          {premixes.map((p) => (
            <PremixCard 
              key={p.id}
              data={p}
              initialConcentrationA={concentrationA}
              initialConcentrationB={concentrationB}
              onUpdate={updatePremix}
              onDelete={deletePremix}
              globalLineBEnabled={isLineBEnabled}
            />
          ))}

          {premixes.length === 0 && (
            <div className="text-center py-24 border-2 border-dashed border-slate-200 rounded-[2.5rem] bg-slate-50/50">
              <BeakerIcon className="w-16 h-16 mx-auto text-slate-200 mb-6" />
              <h3 className="text-slate-900 font-bold text-xl">Empty Workbench</h3>
              <p className="text-slate-500 text-sm mt-2 font-medium">Add a task to start your seeding calculations.</p>
              <button 
                onClick={addPremix}
                className="mt-8 px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 flex items-center gap-3 mx-auto"
              >
                <PlusIcon className="w-6 h-6" />
                New Task
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Floating Action Button (Mobile Only) */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 md:hidden w-full px-6 flex justify-center">
        <button 
          onClick={addPremix}
          className="bg-blue-600 text-white w-full max-w-xs py-5 rounded-3xl shadow-2xl font-black text-lg flex items-center justify-center gap-3 border-4 border-white active:scale-95 transition-all"
        >
          <PlusIcon className="w-6 h-6" />
          Add New Premix
        </button>
      </div>
    </div>
  );
};

export default App;
