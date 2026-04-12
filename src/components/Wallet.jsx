import { useState } from "react";

const wallets = [
  {
    id: "paytm",
    name: "Paytm",
    logo: "/wallets/paytm.png",
  },
  {
    id: "phonepe",
    name: "PhonePe",
    logo: "/wallets/phonepe.png",
  },
  {
    id: "amazonpay",
    name: "Amazon Pay",
    logo: "/wallets/amazon.png",
  },
  {
    id: "mobikwik",
    name: "MobiKwik",
    logo: "/wallets/mobikwik.png",
  },
];

export default function WalletSection() {
  const [selectedWallet, setSelectedWallet] = useState("");

  const handlePay = () => {
    if (!selectedWallet) {
      alert("Please select a wallet");
      return;
    }

    alert(`Redirecting to ${selectedWallet}...`);
  };

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">Wallet Payment</h3>

      {/* Wallet Grid */}
      <div className="grid grid-cols-2 gap-4">
        {wallets.map((wallet) => (
          <button
            key={wallet.id}
            onClick={() => setSelectedWallet(wallet.id)}
            className={`p-4 border rounded-lg flex items-center gap-3 transition ${
              selectedWallet === wallet.id
                ? "border-blue-600 bg-blue-50"
                : "border-gray-300 hover:border-gray-400"
            }`}
          >
            <img
              src={wallet.logo}
              alt={wallet.name}
              className="w-8 h-8 object-contain"
            />
            <span className="font-medium">{wallet.name}</span>
          </button>
        ))}
      </div>

      {/* Selected Wallet */}
      {selectedWallet && (
        <div className="text-sm text-gray-600">
          Selected Wallet:{" "}
          <span className="font-semibold capitalize">
            {selectedWallet}
          </span>
        </div>
      )}

      {/* Pay Button */}
      <button
        onClick={handlePay}
        disabled={!selectedWallet}
        className={`w-full py-3 rounded-lg text-white ${
          selectedWallet
            ? "bg-blue-600 hover:bg-blue-700"
            : "bg-gray-400 cursor-not-allowed"
        }`}
      >
        Continue with Wallet
      </button>

      {/* Info */}
      <p className="text-xs text-gray-500 text-center">
        You will be redirected to your selected wallet to complete the payment
      </p>
    </div>
  );
}