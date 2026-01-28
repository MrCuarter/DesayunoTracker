import React from 'react';
import { BREAKFAST_OPTIONS } from '../constants';
import { BreakfastType } from '../types';
import { Check } from 'lucide-react';

interface BreakfastSelectorProps {
  currentSelection: BreakfastType[];
  onSelect: (types: BreakfastType[]) => void;
}

const BreakfastSelector: React.FC<BreakfastSelectorProps> = ({ currentSelection, onSelect }) => {
  
  const handleToggle = (type: BreakfastType) => {
    let newSelection = [...currentSelection];

    if (type === BreakfastType.NOTHING) {
      // If "Nothing" is selected, clear everything else
      if (newSelection.includes(BreakfastType.NOTHING)) {
        newSelection = [];
      } else {
        newSelection = [BreakfastType.NOTHING];
      }
    } else {
      // If regular item is selected, remove "Nothing" if present
      newSelection = newSelection.filter(t => t !== BreakfastType.NOTHING);

      if (newSelection.includes(type)) {
        // Remove if already selected
        newSelection = newSelection.filter(t => t !== type);
      } else {
        // Add if not selected
        newSelection.push(type);
      }
    }

    onSelect(newSelection);
  };

  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
      {BREAKFAST_OPTIONS.map((option) => {
        const isSelected = currentSelection.includes(option.type);
        return (
          <button
            key={option.type}
            onClick={() => handleToggle(option.type)}
            className={`
              relative flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all duration-200
              ${isSelected ? `${option.borderColor} ${option.bgColor} ring-2 ring-offset-1 ring-${option.color}-400` : 'border-slate-100 bg-white hover:bg-slate-50 hover:border-slate-200'}
            `}
          >
            <span className="text-2xl mb-1 filter drop-shadow-sm">{option.icon}</span>
            <span className={`text-xs font-medium ${isSelected ? option.textColor : 'text-slate-500'}`}>
              {option.type}
            </span>
            {isSelected && (
              <div className="absolute top-1 right-1 bg-white rounded-full p-0.5 shadow-sm">
                <Check className={`w-3 h-3 ${option.textColor}`} />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default BreakfastSelector;