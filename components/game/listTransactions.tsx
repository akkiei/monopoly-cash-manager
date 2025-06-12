// monopoly-cash-manager/app/banker/viewTransactionsButton.tsx
import React from "react";
import { Eye } from "lucide-react";

interface ViewTransactionsButtonProps {
  onClick: () => void;
}

const ViewTransactionsButton: React.FC<ViewTransactionsButtonProps> = ({
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white py-4 px-6 rounded-2xl text-lg font-semibold transition-all transform active:scale-95 shadow-xl"
    >
      <Eye size={24} />
      View All Transactions
    </button>
  );
};

export default ViewTransactionsButton;
