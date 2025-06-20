"use client";

import React from "react";
import { X } from "lucide-react";
import { Doc } from "@/convex/_generated/dataModel";

interface ViewTransactionsModalProps {
  transactions: any[]; // From Convex schema
  onClose: () => void;
  currentPlayerId: number;
}

const ViewHostTransactionsModal: React.FC<ViewTransactionsModalProps> = ({
  transactions,
  onClose,
  currentPlayerId,
}) => {
  console.log("transactions", transactions);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-opacity-40 backdrop-blur-md">
      <div className="bg-white rounded-lg shadow-lg w-[90vw] max-w-md max-h-[70vh] overflow-y-auto min-h-[50vh]">
        <div className="sticky top-0 bg-white z-10 flex justify-between items-center py-3 px-6 border-b">
          <h2 className="text-xl font-bold text-blue-900">All Transactions</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} color="red" />
          </button>
        </div>

        <ul className="space-y-2 px-6 py-2">
          {/* Table Header */}
          <li className="flex justify-between font-bold pb-1">
            <span className="w-1/3 text-left text-blue-900">Sender</span>
            <span className="w-1/3 text-center text-blue-900 ">Receiver</span>
            <span className="w-1/3 text-right text-blue-900">Amount</span>
          </li>

          {transactions.length > 0 ? (
            transactions.map((trx, index) => {
              const isBankTrx =
                (trx.from_player_name &&
                  trx.from_player_name.toLowerCase().includes("bank")) ||
                (trx.to_player_name &&
                  trx.to_player_name.toLowerCase().includes("bank"));
              return (
                <li
                  key={index}
                  className={`${isBankTrx ? "flex justify-between items-center text-sm text-green-700" : "flex justify-between items-center text-sm"}`}
                >
                  <span className="w-1/3 text-left capitalize overflow-hidden whitespace-nowrap text-ellipsis">
                    {trx.from_player_name || "Unknown"}
                  </span>
                  <span className="w-1/3 text-center capitalize overflow-hidden whitespace-nowrap text-ellipsis">
                    {trx.to_player_name || "Unknown"}
                  </span>
                  <span className="w-1/3 text-right">
                    ${trx.amount.toLocaleString()}
                  </span>
                </li>
              );
            })
          ) : (
            <li className="text-center w-full py-4 text-gray-500">
              No transactions found
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default ViewHostTransactionsModal;
