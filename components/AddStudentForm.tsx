import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface AddStudentFormProps {
  onAdd: (name: string) => void;
}

const AddStudentForm: React.FC<AddStudentFormProps> = ({ onAdd }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim());
      setName('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Añadir estudiante..."
        className="w-full pl-4 pr-12 py-3 bg-white border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400 text-slate-700"
      />
      <button
        type="submit"
        disabled={!name.trim()}
        className="absolute right-2 top-2 bottom-2 aspect-square bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-lg flex items-center justify-center transition-colors shadow-sm"
      >
        <Plus className="w-5 h-5" />
      </button>
    </form>
  );
};

export default AddStudentForm;