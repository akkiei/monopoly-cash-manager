import React from "react";
import { Play, Plus, Heart } from "lucide-react";
import Link from "next/link";
import Image from "next/image"; // Import Image from next/image
const HelpPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-700 to-emerald-900 flex flex-col animate-gradient">
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-8 min-h-[100vh] bg-gradient-to-br from-green-800 via-green-700 to-em">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <Image
              src="/image.png" // Replace with the actual path to your image
              alt="Monopoly Icon"
              width={100}
              height={100}
              className="mb-4 align-center"
            />
          </div>
          <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight tracking-wide">
            Monop' Money
          </h1>
          <h2 className="text-md md:text-2xl font-medium text-yellow-300 tracking-wide">
            Help will always be given at Hogwarts to those who ask for it.
            <br />
            <br />
            <br />
            <br />
          </h2>
          <h4>Scroll down to find the answer you need.</h4>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="flex flex-col items-center justify-center text-center py-6 px-6 min-h-[100vh]">
        <div className="text-lg flex items-center justify-center gap-2 text-yellow-200">
          <span>This ain't a Hogwarts ! Suck it up, buttercup!</span>
        </div>
      </footer>
    </div>
  );
};

export default HelpPage;
