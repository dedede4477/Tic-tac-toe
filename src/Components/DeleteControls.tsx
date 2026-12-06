// src/Components/DeleteControls.tsx
interface DeleteControlsProps {
  onDeleteAll: () => void;
  onKeepTop3: () => void;
}

export default function DeleteControls({ onDeleteAll, onKeepTop3 }: DeleteControlsProps) {
  return (
    <div className="flex gap-2 mt-4">
      <button
        onClick={onDeleteAll}
        className="bg-red-600/20 text-red-400 font-semibold px-4 py-2 rounded-lg hover:bg-red-600/40 transition"
      >
        Delete All
      </button>
      <button
        onClick={onKeepTop3}
        className="bg-amber-600/20 text-amber-400 font-semibold px-4 py-2 rounded-lg hover:bg-amber-600/40 transition"
      >
        Keep Top 3
      </button>
    </div>
  );
}