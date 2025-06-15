// monopoly-cash-manager/app/banker/sendMoneyButton.tsx
import React from "react";
import { LogOut } from "lucide-react";

interface EndgameButtonProps {
  onClick: () => void;
}

const EndgameButton: React.FC<EndgameButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 active:bg-blue-800 text-white py-4 px-6 rounded-2xl text-lg font-semibold transition-all transform active:scale-95 shadow-xl"
    >
      <LogOut size={24} />
      End Game
    </button>
  );
};

export default EndgameButton;
