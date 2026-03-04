import { motion } from 'motion/react';
import { Edit3, Save } from 'lucide-react';
import { useEdit } from '../context/EditContext';

export function EditButton() {
  const { isEditMode, toggleEditMode } = useEdit();

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleEditMode}
      className={`fixed bottom-8 right-8 z-50 p-4 rounded-full shadow-lg transition-all ${
        isEditMode 
          ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
          : 'bg-gradient-to-r from-pink-500 to-purple-500'
      } text-white hover:shadow-xl`}
      title={isEditMode ? 'Exit Edit Mode' : 'Enter Edit Mode'}
    >
      {isEditMode ? <Save size={24} /> : <Edit3 size={24} />}
    </motion.button>
  );
}
