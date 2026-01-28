import React, { useState } from 'react';
import { Student, BreakfastType } from '../types';
import { BREAKFAST_OPTIONS } from '../constants';
import BreakfastSelector from './BreakfastSelector';
import { Trash2, Edit2, ChevronDown, ChevronUp } from 'lucide-react';

interface StudentCardProps {
  student: Student;
  onUpdateBreakfast: (id: string, type: BreakfastType[], details?: string) => void;
  onDeleteStudent: (id: string) => void;
}

const StudentCard: React.FC<StudentCardProps> = ({ student, onUpdateBreakfast, onDeleteStudent }) => {
  // Auto expand if no breakfast set (empty array)
  const [isExpanded, setIsExpanded] = useState(student.breakfast.length === 0);

  // Get config objects for all selected breakfasts
  const selectedConfigs = student.breakfast
    .map(type => BREAKFAST_OPTIONS.find(opt => opt.type === type))
    .filter(Boolean);

  const handleSelect = (types: BreakfastType[]) => {
    onUpdateBreakfast(student.id, types);
    // Note: We keep it open for multi-selection comfort
  };

  const hasBreakfast = student.breakfast.length > 0;

  return (
    <div className={`
      relative overflow-hidden rounded-2xl border transition-all duration-300 shadow-sm
      ${hasBreakfast ? 'bg-white border-slate-200' : 'bg-slate-50 border-slate-200 border-dashed'}
    `}>
      {/* Header Section */}
      <div 
        className="p-4 flex items-center justify-between cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold shadow-sm shrink-0
            ${hasBreakfast ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'}
          `}>
            {student.name.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <h3 className="font-semibold text-slate-800 truncate">{student.name}</h3>
            <div className="text-sm text-slate-500 min-h-[1.25rem]">
              {selectedConfigs.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 mt-0.5">
                  {selectedConfigs.map((config, idx) => (
                    <span key={idx} className={`inline-flex items-center gap-1 font-medium px-1.5 py-0.5 rounded-md text-[10px] uppercase tracking-wide border ${config?.bgColor} ${config?.borderColor} ${config?.textColor}`}>
                       {config?.icon} {config?.type}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-slate-400 italic">Pendiente...</span>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 pl-2">
           {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </div>

      {/* Expanded Selection Area */}
      {isExpanded && (
        <div className="px-4 pb-4 pt-0 bg-slate-50/50 border-t border-slate-100 animate-in slide-in-from-top-2 duration-200">
          <div className="pt-4">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              ¿Qué ha desayunado hoy? <span className="text-slate-300 font-normal normal-case">(Selecciona varios si es necesario)</span>
            </h4>
            <BreakfastSelector 
              currentSelection={student.breakfast} 
              onSelect={handleSelect} 
            />
            
            <div className="mt-4 flex justify-between items-center pt-2 border-t border-slate-100">
               <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteStudent(student.id);
                }}
                className="text-red-400 hover:text-red-600 text-xs flex items-center gap-1 transition-colors px-2 py-1 rounded hover:bg-red-50"
              >
                <Trash2 className="w-3 h-3" /> Eliminar
              </button>
              <button 
                 onClick={() => setIsExpanded(false)}
                 className="text-slate-400 hover:text-slate-600 text-xs font-medium px-3 py-1 bg-white border border-slate-200 rounded-lg shadow-sm"
              >
                Listo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentCard;