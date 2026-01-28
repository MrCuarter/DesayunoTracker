import React, { useState, useEffect } from 'react';
import { Student, BreakfastType } from './types';
import StudentCard from './components/StudentCard';
import AddStudentForm from './components/AddStudentForm';
import { generateClassReport } from './services/geminiService';
import { PieChart, Utensils, Sparkles, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loadingReport, setLoadingReport] = useState(false);
  const [report, setReport] = useState<string | null>(null);

  // Load from local storage on mount (with migration for legacy data)
  useEffect(() => {
    const saved = localStorage.getItem('desayuno_students');
    if (saved) {
      try {
        const parsedData = JSON.parse(saved);
        
        // Migration logic: Ensure 'breakfast' is an array
        // Old data might have breakfast: "Type" or breakfast: null
        const migratedData = parsedData.map((s: any) => ({
          ...s,
          breakfast: Array.isArray(s.breakfast) 
            ? s.breakfast 
            : (s.breakfast ? [s.breakfast] : []) 
        }));

        setStudents(migratedData);
      } catch (e) {
        console.error("Failed to load students", e);
      }
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('desayuno_students', JSON.stringify(students));
  }, [students]);

  const addStudent = (name: string) => {
    const newStudent: Student = {
      id: crypto.randomUUID(),
      name,
      breakfast: [],
      timestamp: Date.now(),
    };
    // Add to top of list
    setStudents([newStudent, ...students]);
  };

  const updateBreakfast = (id: string, types: BreakfastType[], details?: string) => {
    setStudents(prev => prev.map(s => 
      s.id === id ? { ...s, breakfast: types, customDetails: details } : s
    ));
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  const handleGenerateReport = async () => {
    if (students.length === 0) return;
    setLoadingReport(true);
    setReport(null);
    const result = await generateClassReport(students);
    setReport(result);
    setLoadingReport(false);
  };

  // Stats
  const totalStudents = students.length;
  // Completed means at least one breakfast item is selected
  const completed = students.filter(s => s.breakfast && s.breakfast.length > 0).length;
  const progress = totalStudents === 0 ? 0 : Math.round((completed / totalStudents) * 100);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm backdrop-blur-md bg-white/80">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
               <Utensils className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 leading-tight">DesayunoTracker</h1>
              <p className="text-xs text-slate-500 font-medium">{new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="text-right hidden sm:block">
                <div className="text-xs text-slate-400 uppercase font-semibold">Progreso</div>
                <div className="font-mono font-bold text-slate-700">{completed}/{totalStudents}</div>
             </div>
             <div className="w-12 h-12 relative flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path className="text-slate-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                  <path className="text-indigo-600 transition-all duration-1000 ease-out" strokeDasharray={`${progress}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg>
                <span className="absolute text-xs font-bold text-indigo-700">{progress}%</span>
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        
        {/* Add Student Section */}
        <section>
          <AddStudentForm onAdd={addStudent} />
        </section>

        {/* Student List */}
        <section className="space-y-3">
          {students.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">👋</div>
              <h3 className="text-lg font-medium text-slate-700 mb-1">¡Clase vacía!</h3>
              <p className="text-slate-500 text-sm max-w-xs mx-auto">Añade a tus estudiantes arriba para empezar a registrar sus desayunos.</p>
            </div>
          ) : (
             <div className="grid grid-cols-1 gap-3">
               {students.map(student => (
                 <StudentCard 
                    key={student.id} 
                    student={student} 
                    onUpdateBreakfast={updateBreakfast}
                    onDeleteStudent={deleteStudent}
                 />
               ))}
             </div>
          )}
        </section>

        {/* AI Report Section */}
        {students.length > 0 && (
          <section className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg overflow-hidden relative">
             <div className="absolute top-0 right-0 p-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
             
             <div className="relative z-10">
               <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-300" />
                    Reporte IA de la Clase
                  </h2>
                  <button 
                    onClick={handleGenerateReport}
                    disabled={loadingReport}
                    className="bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm transition-colors flex items-center gap-2 disabled:opacity-50"
                  >
                    {loadingReport ? <RefreshCw className="w-3 h-3 animate-spin" /> : <PieChart className="w-3 h-3" />}
                    {report ? 'Regenerar' : 'Generar Análisis'}
                  </button>
               </div>

               {loadingReport ? (
                 <div className="space-y-3 animate-pulse">
                   <div className="h-4 bg-white/20 rounded w-3/4"></div>
                   <div className="h-4 bg-white/20 rounded w-1/2"></div>
                   <div className="h-4 bg-white/20 rounded w-5/6"></div>
                 </div>
               ) : report ? (
                 <div className="prose prose-invert prose-sm max-w-none">
                    <div className="text-indigo-100 leading-relaxed whitespace-pre-wrap font-medium">
                      {report}
                    </div>
                 </div>
               ) : (
                 <p className="text-indigo-200 text-sm">
                   Pulsa el botón para obtener un resumen divertido y consejos nutricionales basados en lo que ha desayunado la clase hoy.
                 </p>
               )}
             </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default App;