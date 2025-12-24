import React from "react";

interface ConfirmationModalProps {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmButtonText: string;
  isProcessing?: boolean;
  confirmButtonColor?: "red" | "blue" | "green";
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  title,
  message,
  onConfirm,
  onCancel,
  confirmButtonText,
  isProcessing = false,
  confirmButtonColor = "red",
}) => {
  const getButtonColorClasses = (color: "red" | "blue" | "green") => {
    switch (color) {
      case "blue": {
        return "bg-blue-500/90 hover:bg-blue-600";
      }
      case "green": {
        return "bg-green-500/90 hover:bg-green-600";
      }
      case "red":
      default: {
        return "bg-red-500/90 hover:bg-red-600";
      }
    }
  };

  const colorClasses = getButtonColorClasses(confirmButtonColor);
  const messageParagraphs = message.split('\n');

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[60]"
      onClick={onCancel}
    >
      <div
        className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-white/20 w-[400px] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
        <div className="mb-6 leading-relaxed">
          {messageParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className={`text-sm text-gray-600 ${index === 0 ? "" : "mt-2"
                }`}
            >
              {paragraph}
            </p>
          ))}
        </div>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            disabled={isProcessing}
            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 bg-white/50 hover:bg-white/80 transition-all cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={isProcessing}
            className={`px-4 py-2 text-white rounded-lg text-sm font-medium transition-all shadow-lg cursor-pointer ${colorClasses} disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isProcessing ? "Processing..." : confirmButtonText}
          </button>
        </div>
      </div>
    </div>
  );
};