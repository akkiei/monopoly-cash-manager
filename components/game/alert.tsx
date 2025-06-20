import React, { Dispatch, SetStateAction } from "react";

interface AlertDialogProps {
  title: string;
  description?: string;
    confirmText?: string;
    onConfirm: () => void;
}

const defaultOnConfirm = () => {
  console.log("Default confirm action");
};

const AlertDialog: React.FC<AlertDialogProps> = ({
  title,
  description,
  confirmText = "Ok",
  onConfirm,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-white-bg-opacity-50 backdrop-blur">
      <div className="w-full max-w-sm md:max-w-md bg-white rounded-lg shadow-lg p-6 animate-fade-in">
        <h2 className="text-lg font-bold text-gray-900 text-center mb-4">
          {title}
        </h2>

        {description && (
          <p className="text-gray-600 text-sm text-center mb-6">
            {description}
          </p>
        )}

        <div className="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-4 sm:justify-center">
          <button
            onClick={onConfirm}
            className="w-full sm:w-auto px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 text-sm font-medium transition"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertDialog;
