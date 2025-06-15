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

const ViewHostTransactionsModal: React.FC<ViewTransactionsModalProps> = ({
  transactions,
  onClose,
  currentPlayerId,
}) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-lg w-[90vw] max-w-md max-h-[70vh] overflow-y-auto min-h-[40vh]">
        {/* Sticky header */}
        <div className="sticky top-0 bg-white z-10 flex justify-between items-center py-5 px-6">
          <h2 className="text-xl font-bold">All Transactions</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>
        <ul className="space-y-2 px-6">
          {/* Header Row */}
          <li className="flex justify-between items-center font-bold">
            <span
              className="w-1/3 text-left"
              style={{ color: "black", textDecoration: "underline" }}
            >
              Sender
            </span>
            <span
              className="w-1/3 text-center"
              style={{ color: "black", textDecoration: "underline" }}
            >
              Receiver
            </span>
            <span
              className="w-1/3 text-right"
              style={{ color: "black", textDecoration: "underline" }}
            >
              Amount
            </span>
          </li>

          {/* Transaction Rows */}
          {transactions.length > 0 ? (
            transactions.map((transaction, index) => (
              <li
                key={index}
                className="flex justify-between items-center text-center"
              >
                <span
                  className="w-1/3 text-left"
                  style={{ textTransform: "capitalize" }}
                >
                  {transaction.to_player.name}
                </span>
                <span
                  className="w-1/3 text-center"
                  style={{ textTransform: "capitalize" }}
                >
                  {transaction.from_player.name}
                </span>
                <span className="w-1/3 text-right text-black-500">
                  ${transaction.amount}
                </span>
              </li>
            ))
          ) : (
            <li className="text-center w-full">No transactions found</li>
          )}
        </ul>
      </div>
    </div>
  );
};
export default ViewHostTransactionsModal;
