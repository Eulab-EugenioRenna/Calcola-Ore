
import React, { useState, useEffect, useCallback } from 'react';

// --- SVG Icon Components ---

const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ResetIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M4 4l1.5 1.5A9 9 0 0120.5 10M20 20l-1.5-1.5A9 9 0 003.5 14" />
  </svg>
);


// --- UI Helper Components (defined outside App to prevent re-creation on render) ---

const Header: React.FC = () => (
  <header className="text-center">
    <h1 className="text-3xl font-bold text-slate-800">Calcolatore Ore Lavorate</h1>
    <p className="text-slate-500 mt-1">Inserisci gli orari per calcolare il totale.</p>
  </header>
);

interface TotalHoursDisplayProps {
  hours: number;
}

const TotalHoursDisplay: React.FC<TotalHoursDisplayProps> = ({ hours }) => (
  <div className="bg-slate-100 rounded-lg p-6 flex items-center justify-center space-x-4">
    <ClockIcon className="w-10 h-10 text-indigo-500" />
    <div>
      <p className="text-sm font-medium text-slate-600">Ore Totali Lavorate</p>
      <p className="text-4xl font-bold text-slate-800 tracking-tight">{hours.toFixed(2)}</p>
    </div>
  </div>
);

interface ShiftInputGroupProps {
  title: string;
  startTime: string;
  setStartTime: (value: string) => void;
  endTime: string;
  setEndTime: (value: string) => void;
}

const ShiftInputGroup: React.FC<ShiftInputGroupProps> = ({ title, startTime, setStartTime, endTime, setEndTime }) => (
  <fieldset className="border border-slate-200 rounded-lg p-4">
    <legend className="px-2 text-sm font-semibold text-slate-600">{title}</legend>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
      <div>
        <label htmlFor={`${title}-start`} className="block text-sm font-medium text-slate-700 mb-1">
          Ora Inizio
        </label>
        <input
          id={`${title}-start`}
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
        />
      </div>
      <div>
        <label htmlFor={`${title}-end`} className="block text-sm font-medium text-slate-700 mb-1">
          Ora Fine
        </label>
        <input
          id={`${title}-end`}
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
        />
      </div>
    </div>
  </fieldset>
);


const ResetButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button
    onClick={onClick}
    className="w-full flex items-center justify-center space-x-2 bg-slate-600 hover:bg-slate-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500"
  >
    <ResetIcon className="w-5 h-5" />
    <span>Resetta Campi</span>
  </button>
);


// --- Main App Component ---

function App() {
  const [shift1Start, setShift1Start] = useState<string>('');
  const [shift1End, setShift1End] = useState<string>('');
  const [shift2Start, setShift2Start] = useState<string>('');
  const [shift2End, setShift2End] = useState<string>('');
  const [totalHours, setTotalHours] = useState<number>(0);

  useEffect(() => {
    const calculateHours = (start: string, end: string): number => {
      if (!start || !end) return 0;

      const [startHours, startMinutes] = start.split(':').map(Number);
      const [endHours, endMinutes] = end.split(':').map(Number);

      const startDate = new Date(0, 0, 0, startHours, startMinutes, 0);
      let endDate = new Date(0, 0, 0, endHours, endMinutes, 0);

      // Gestisce i turni che superano la mezzanotte
      if (endDate < startDate) {
        endDate.setDate(endDate.getDate() + 1);
      }

      const diffMilliseconds = endDate.getTime() - startDate.getTime();
      if (isNaN(diffMilliseconds)) return 0;
      
      return diffMilliseconds / (1000 * 60 * 60); // converte in ore
    };

    const shift1Hours = calculateHours(shift1Start, shift1End);
    const shift2Hours = calculateHours(shift2Start, shift2End);

    setTotalHours(shift1Hours + shift2Hours);
  }, [shift1Start, shift1End, shift2Start, shift2End]);

  const handleReset = useCallback(() => {
    setShift1Start('');
    setShift1End('');
    setShift2Start('');
    setShift2End('');
    setTotalHours(0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 selection:bg-indigo-100">
      <main className="w-full max-w-md bg-white rounded-xl shadow-2xl p-6 md:p-8 space-y-6 transform transition-all hover:shadow-indigo-100 duration-500">
        <Header />
        <TotalHoursDisplay hours={totalHours} />
        <div className="space-y-4">
          <ShiftInputGroup
            title="Turno 1"
            startTime={shift1Start}
            setStartTime={setShift1Start}
            endTime={shift1End}
            setEndTime={setShift1End}
          />
          <ShiftInputGroup
            title="Turno 2 (Opzionale)"
            startTime={shift2Start}
            setStartTime={setShift2Start}
            endTime={shift2End}
            setEndTime={setShift2End}
          />
        </div>
        <ResetButton onClick={handleReset} />
      </main>
      <footer className="text-center mt-6 text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Calcolatore Ore Lavorate. Tutti i diritti riservati.</p>
      </footer>
    </div>
  );
}

export default App;
