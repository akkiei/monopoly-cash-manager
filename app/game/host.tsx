// monopoly-cash-manager/app/banker/page.tsx
"use client"; // Add this line at the top

import React, { useState } from "react";
import PlayerList from "@/components/game/playerList";
import SendMoneyButton from "@/components/game/sendMoney";
import ViewTransactionsButton from "@/components/game/listTransactions";
import { Heart } from "lucide-react";

interface HostUIProps {
  players: { name: string; money: number }[];
  onSendMoney: () => void;
  onViewTransactions: () => void;
  setShowModal: (show: boolean) => void;
  setShowViewTransactionsModal: (show: boolean) => void;
}
const BankerPage: React.FC<HostUIProps> = ({
  players,
  onSendMoney,
  onViewTransactions,
  setShowModal,
  setShowViewTransactionsModal,
}) => {
  const [playersList] = useState(
    players ?? [
      { name: "Player1", money: 1500.0 },
      { name: "Player2", money: 2000.0 },
      { name: "Player3", money: 1800.0 },
    ]
  );

  const handleSendMoney = () => {
    setShowModal(true);
    // Handle send money logic here
    console.log("Send Money button clicked");
    // setShowModal(false);
  };

  const handleViewTransactions = () => {
    setShowViewTransactionsModal(true);
    // Handle view transactions logic here
    console.log("View Transactions button clicked");
    // setShowViewTransactionsModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
            Banker Dashboard
          </h1>
        </div>

        <PlayerList players={playersList} />

        <div className="w-full max-w-md space-y-4 mt-8">
          <SendMoneyButton onClick={handleSendMoney} />
          <ViewTransactionsButton onClick={handleViewTransactions} />
        </div>
      </div>

      <footer className="text-center py-6 px-6">
        <div className="flex items-center justify-center gap-2 text-green-200">
          <span>Made with</span>
          <Heart size={16} className="text-red-400 fill-current" />
          <span>
            by <span className="font-semibold text-white">Akkiei</span>
          </span>
        </div>
      </footer>
    </div>
  );
};

export default BankerPage;
