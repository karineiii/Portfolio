import { useEdit } from '../context/EditContext';

interface EditableTextProps {
  dataKey: string;
  as?: 'input' | 'textarea';
  className?: string;
  placeholder?: string;
}

export function EditableText({ 
  dataKey, 
  as = 'input', 
  className = '',
  placeholder = ''
}: EditableTextProps) {
  const { isEditMode, data, updateData } = useEdit();
  
  const value = data[dataKey as keyof typeof data] || '';

  if (!isEditMode) {
    return <span className={className}>{value}</span>;
  }

  const baseClasses = "bg-white/90 border-2 border-purple-300 rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500 transition-colors";

  if (as === 'textarea') {
    return (
      <textarea
        value={value}
        onChange={(e) => updateData(dataKey as any, e.target.value)}
        className={`${baseClasses} ${className} min-h-[100px] w-full`}
        placeholder={placeholder}
      />
    );
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => updateData(dataKey as any, e.target.value)}
      className={`${baseClasses} ${className}`}
      placeholder={placeholder}
    />
  );
}
