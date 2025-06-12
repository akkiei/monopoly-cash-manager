// monopoly-cash-manager/app/banker/sendMoneyButton.tsx
import React from "react";
import { Send } from "lucide-react";

interface SendMoneyButtonProps {
  onClick: () => void;
}

const SendMoneyButton: React.FC<SendMoneyButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-4 px-6 rounded-2xl text-lg font-semibold transition-all transform active:scale-95 shadow-xl"
    >
      <Send size={24} />
      Send Money
    </button>
  );
};

export default SendMoneyButton;
