// monopoly-cash-manager/app/room/page.tsx
"use client"; // Add this line at the top

import React, { useState, useEffect } from "react";
import HostUI from "./host";
import PlayerUI from "./player";
import { Heart } from "lucide-react";
import SendMoneyModal from "./sendMoneyModal";
import ViewTransactionsModal from "./viewTransactions";

const RoomPage: React.FC = () => {
  const [isHost, setIsHost] = useState(false); // This should be fetched from the database
  const [players, setPlayers] = useState([
    { name: "Player1", money: 1500.0, color: "red" },
    { name: "Player2", money: 2000.0, color: "blue" },
    { name: "Player3", money: 1800.0, color: "green" },
    { name: "Player4", money: 1700.0, color: "yellow" },
    { name: "Player5", money: 1600.0, color: "purple" },
    { name: "Player6", money: 1500.0, color: "orange" },
    { name: "Player7", money: 1400.0, color: "pink" },
    { name: "Player8", money: 1300.0, color: "teal" },
  ]);
  const [playerName] = useState("Player1");
  const [balance] = useState(1500.0);

  const [showSendMoneyModal, setShowSendMoneyModal] = useState(false);
  const [showViewTransactionsModal, setShowViewTransactionsModal] =
    useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [transactions] = useState([
    { playerName: "Player1", amount: -50.0, color: "red" },
    { playerName: "Player2", amount: 100.0, color: "blue" },
    { playerName: "Player3", amount: -20.0, color: "green" },
    { playerName: "Player4", amount: 30.0, color: "yellow" },
    { playerName: "Player5", amount: -10.0, color: "purple" },
    { playerName: "Player6", amount: 50.0, color: "orange" },
    { playerName: "Player7", amount: -70.0, color: "pink" },
    { playerName: "Player8", amount: 90.0, color: "teal" },
  ]);

  useEffect(() => {
    // Fetch the isHost value from the database and set it
    // Example: setIsHost(fetchedIsHostValue);
  }, []);

  const handleSendMoney = () => {
    setShowSendMoneyModal(true);
  };

  const handleViewTransactions = () => {
    setShowViewTransactionsModal(true);
  };

  const handleSend = (
    recipient: string,
    amount: number,
    description: string
  ) => {
    // Handle send money logic here
    console.log("Sending money to:", recipient);
    console.log("Amount:", amount);
    console.log("Description:", description);
    setSnackbarMessage("Money sent!");
    setTimeout(() => setSnackbarMessage(""), 3000); // Hide snackbar after 3 seconds
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col">
      {isHost ? (
        <HostUI
          players={players}
          onSendMoney={handleSendMoney}
          onViewTransactions={handleViewTransactions}
          setShowModal={setShowSendMoneyModal}
          setShowViewTransactionsModal={setShowViewTransactionsModal}
        />
      ) : (
        <PlayerUI
          playerName={playerName}
          balance={balance}
          onSendMoney={handleSendMoney}
          onViewTransactions={handleViewTransactions}
          setShowModal={setShowSendMoneyModal}
          setShowViewTransactionsModal={setShowViewTransactionsModal}
        />
      )}

      {showSendMoneyModal && (
        <SendMoneyModal
          players={players}
          onClose={() => setShowSendMoneyModal(false)}
          onSend={handleSend}
        />
      )}

      {showViewTransactionsModal && (
        <ViewTransactionsModal
          transactions={transactions}
          onClose={() => setShowViewTransactionsModal(false)}
        />
      )}

      {snackbarMessage && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-green-600 text-white py-2 px-4 rounded-md shadow-lg">
          {snackbarMessage}
        </div>
      )}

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

export default RoomPage;
