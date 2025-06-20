"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { Doc, Id } from "@/convex/_generated/dataModel";
import Switch from "@/components/switch";

interface SendMoneyModalProps {
  isHost: boolean | null;
  bankId: Id<"players">;
  senderName: string | null;
  senderId: Id<"players">;
  players: Doc<"players">[] | undefined;
  onClose: () => void;
  onSend: (
    sender: Id<"players">,
    recipient: Id<"players">,
    amount: number,
    description: string,
    fromBank: boolean
  ) => void;
}

const SendMoneyModal: React.FC<SendMoneyModalProps> = ({
  isHost,
  bankId,
  senderName,
  senderId,
  players,
  onClose,
  onSend,
}) => {
  const [recipient, setRecipient] = useState<Id<"players"> | "">("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [sendFromBank, setSendFromBank] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!recipient || !amount) return;

    onSend(
      sendFromBank ? bankId : senderId,
      recipient,
      parseFloat(amount),
      description,
      sendFromBank
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-opacity-100 backdrop-blur-sm">
      <div
        className={`p-6 rounded-lg shadow-lg w-full max-w-sm ${
          sendFromBank ? "bg-green-50 border-green-500" : "bg-white"
        }`}
      >
        <div className="flex justify-between items-center mb-4 border-b border-gray-500 pb-2">
          <h2
            className={`text-xl font-bold ${
              sendFromBank ? "text-green-700" : "text-gray-900"
            }`}
          >
            Money Transfer
          </h2>

          <button
            onClick={onClose}
            className={`${
              sendFromBank
                ? "text-green-700 hover:text-green-900"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <X size={24} />
          </button>
        </div>

        {isHost && (
          <div className="flex items-center mb-4">
            <label
              htmlFor="sendFromBank"
              className={`text-sm font-bold mr-2 ${
                sendFromBank ? "text-green-700" : "text-gray-700"
              }`}
            >
              {sendFromBank ? "Bank Account" : "Personal Account"}
            </label>
            <Switch
              checked={sendFromBank}
              onChange={(checked) => setSendFromBank(checked)}
            />
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="recipient"
              className={`block text-sm font-bold mb-2 ${
                sendFromBank ? "text-green-700" : "text-gray-700"
              }`}
            >
              Recipient
            </label>
            <select
              id="recipient"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value as Id<"players">)}
              className={`w-full p-2 border rounded-md ${
                sendFromBank ? "border-green-500" : "border-gray-300"
              }`}
              required
            >
              <option value="">Select a recipient</option>
              {players?.map((player) => {
                console.log("players:", players);

                if (!player.name?.trim()) return null;
                if (!sendFromBank && player._id === senderId) return null;
                if (sendFromBank && player._id === bankId) return null;
                return (
                  <option key={player._id} value={player._id}>
                    {player.name}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label
              htmlFor="amount"
              className={`block text-sm font-bold mb-2 ${
                sendFromBank ? "text-green-700" : "text-gray-700"
              }`}
            >
              Amount
            </label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={`w-full p-2 border rounded-md ${
                sendFromBank ? "border-green-500" : "border-gray-300"
              }`}
              required
              inputMode="numeric"
            />
          </div>

          <button
            type="submit"
            className={`w-full py-2 px-4 rounded-md ${
              sendFromBank
                ? "bg-green-600 hover:bg-green-700"
                : "bg-blue-600 hover:bg-blue-700"
            } text-white`}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default SendMoneyModal;
