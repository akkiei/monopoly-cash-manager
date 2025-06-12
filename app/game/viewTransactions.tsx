// monopoly-cash-manager/app/view-transactions/ViewTransactionsModal.tsx
"use client"; // Add this line at the top

import React from "react";
import { X } from "lucide-react";

interface Transaction {
  playerName: string;
  amount: number;
  color: string;
}

interface ViewTransactionsModalProps {
  transactions: Transaction[];
  onClose: () => void;
}

const ViewTransactionsModal: React.FC<ViewTransactionsModalProps> = ({
  transactions,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">All Transactions</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>
        <ul className="space-y-2">
          {transactions.map((transaction, index) => (
            <li key={index} className="flex justify-between items-center">
              <span style={{ color: transaction.color }}>
                {transaction.playerName}
              </span>
              <span
                className={
                  transaction.amount < 0 ? "text-red-500" : "text-green-500"
                }
              >
                {transaction.amount < 0
                  ? `-$${Math.abs(transaction.amount).toFixed(2)}`
                  : `+$${transaction.amount.toFixed(2)}`}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ViewTransactionsModal;
