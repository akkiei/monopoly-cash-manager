// monopoly-cash-manager/app/view-transactions/ViewTransactionsModal.tsx
"use client"; // Add this line at the top

import React from "react";
import { X } from "lucide-react";

interface Player {
  name: string;
}

interface Transaction {
  id: number;
  created_at: string;
  game_id: number;
  from_player_id: number;
  to_player_id: number;
  amount: number;
  description: string | null;
  from_player: Player;
  to_player: Player;
}

interface ViewTransactionsModalProps {
  transactions: Transaction[];
  onClose: () => void;
  currentPlayerId: number;
}

const ViewTransactionsModal: React.FC<ViewTransactionsModalProps> = ({
  transactions,
  onClose,
  currentPlayerId,
}) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-lg w-[90vw] max-w-md max-h-[70vh] overflow-y-auto min-h-[30vh]">
        {/* Sticky header */}
        <div className="sticky top-0 bg-white z-10 flex justify-between items-center py-5 px-6 ">
          <h2 className="text-xl font-bold">All Transactions</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>
        {/* Add margin to prevent overlap */}
        <ul className="space-y-2 px-6">
          <li className="flex justify-between items-center font-bold">
            <span style={{ color: "black", textDecoration: "underline" }}>
              From
            </span>

            <span style={{ color: "black", textDecoration: "underline" }}>
              Amount
            </span>
          </li>
          {transactions.length > 0 ? (
            transactions.map((transaction, index) => (
              <li key={index} className="flex justify-between items-center">
                <span>
                  {transaction.from_player_id === currentPlayerId ? (
                    <span style={{ color: "black" }}>
                      {transaction.to_player.name}
                    </span>
                  ) : (
                    <span style={{ color: "black" }}>
                      {transaction.from_player.name}
                    </span>
                  )}
                </span>
                <span
                  className={
                    transaction.to_player_id === currentPlayerId
                      ? "text-red-500"
                      : "text-green-500"
                  }
                >
                  {transaction.to_player_id === currentPlayerId
                    ? `-$${Math.abs(transaction.amount)}`
                    : `+$${transaction.amount}`}
                </span>
              </li>
            ))
          ) : (
            <li>No transactions found</li>
          )}
        </ul>
      </div>
    </div>
  );
};
export default ViewTransactionsModal;
