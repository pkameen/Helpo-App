import { motion } from "framer-motion";
import { X, Search } from "lucide-react";

export default function SearchModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Search Services</h2>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <div className="flex items-center gap-3 border rounded-2xl px-4 py-3">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search workers, services..."
            className="w-full outline-none"
          />
        </div>
      </motion.div>
    </div>
  ); 
}