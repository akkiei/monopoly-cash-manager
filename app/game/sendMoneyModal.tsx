// monopoly-cash-manager/app/send-money/SendMoneyModal.tsx
"use client"; // Add this line at the top

import React, { useState } from "react";
import { X } from "lucide-react";
import { IPlayer } from "../room/page";

interface SendMoneyModalProps {
  senderName: string | null;
  senderId: number | null;
  players: IPlayer[] | undefined;
  onClose: () => void;
  onSend: (
    sender: number | null,
    recipient: number,
    amount: number,
    description: string
  ) => void;
}

const SendMoneyModal: React.FC<SendMoneyModalProps> = ({
  senderName,
  senderId,
  players,
  onClose,
  onSend,
}) => {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    // event.preventDefault();
    console.log("Sending money:", {
      senderId,
      recipient,
      amount: parseFloat(amount),
      description,
    });

    onSend(senderId, parseInt(recipient), parseInt(amount), description);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-opacity-100 backdrop-blur-sm">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Send Money</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="recipient"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Recipient
            </label>
            <select
              id="recipient"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            >
              <option value="">Select a recipient</option>
              {players?.map((player, index) => {
                if (player.id === senderId) return null;
                if (!player.name || player.name.trim() === "") return null;
                return (
                  <option key={index} value={player.id}>
                    {player.name}
                  </option>
                );
              })}
            </select>
          </div>
          <div>
            <label
              htmlFor="amount"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Amount
            </label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            />
          </div>
          <div>
            <label
              htmlFor="description"
              className="block text-gray-700 text-sm font-bold mb-2"
            >
              Description
            </label>
            <input
              placeholder="optional"
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default SendMoneyModal;
