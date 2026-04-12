import { useState } from "react";

export default function CardSection() {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [name, setName] = useState("");

  // Format card number
  const formatCardNumber = (value) => {
    return value
      .replace(/\D/g, "")
      .replace(/(.{4})/g, "$1 ")
      .trim()
      .slice(0, 19);
  };

  // Format expiry
  const formatExpiry = (value) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d{0,2})/, "$1/$2")
      .slice(0, 5);
  };

  const isValidCard = cardNumber.replace(/\s/g, "").length === 16;
  const isValidExpiry = /^\d{2}\/\d{2}$/.test(expiry);
  const isValidCvv = cvv.length >= 3;

  const handlePay = () => {
    if (!isValidCard || !isValidExpiry || !isValidCvv) {
      alert("Please fill valid card details");
      return;
    }

    alert("Proceed to payment gateway");
  };

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">Card Details</h3>

      {/* Card Number */}
      <input
        type="text"
        value={cardNumber}
        onChange={(e) =>
          setCardNumber(formatCardNumber(e.target.value))
        }
        placeholder="1234 5678 9012 3456"
        className="w-full p-3 border rounded-lg"
      />

      {/* Card Holder */}
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Cardholder Name"
        className="w-full p-3 border rounded-lg"
      />

      {/* Expiry + CVV */}
      <div className="flex gap-3">
        <input
          type="text"
          value={expiry}
          onChange={(e) =>
            setExpiry(formatExpiry(e.target.value))
          }
          placeholder="MM/YY"
          className="w-1/2 p-3 border rounded-lg"
        />

        <input
          type="password"
          value={cvv}
          onChange={(e) =>
            setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))
          }
          placeholder="CVV"
          className="w-1/2 p-3 border rounded-lg"
        />
      </div>

      {/* Validation Errors */}
      {cardNumber && !isValidCard && (
        <p className="text-red-500 text-sm">
          Enter valid 16-digit card number
        </p>
      )}

      {expiry && !isValidExpiry && (
        <p className="text-red-500 text-sm">
          Invalid expiry date
        </p>
      )}

      {cvv && !isValidCvv && (
        <p className="text-red-500 text-sm">
          Invalid CVV
        </p>
      )}

      {/* Pay Button */}
      <button
        onClick={handlePay}
        disabled={!isValidCard || !isValidExpiry || !isValidCvv}
        className={`w-full py-3 rounded-lg text-white ${
          isValidCard && isValidExpiry && isValidCvv
            ? "bg-blue-600 hover:bg-blue-700"
            : "bg-gray-400 cursor-not-allowed"
        }`}
      >
        Pay ₹199
      </button>

      {/* Security Note */}
      <p className="text-xs text-gray-500 text-center">
        🔒 Your card details are securely processed
      </p>
    </div>
  );
}