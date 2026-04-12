import { useState } from "react";

export default function UPISection() {
    const [upiId, setUpiId] = useState("");
    const [selectedApp, setSelectedApp] = useState("");
    const [showQR, setShowQR] = useState(false);

    const apps = [
        { id: "gpay", name: "GPay", image: "https://img.icons8.com/?size=100&id=am4ltuIYDpQ5&format=png&color=000000" },
        { id: "phonepe", name: "PhonePe", image:"https://img.icons8.com/?size=100&id=OYtBxIlJwMGA&format=png&color=000000"},
        { id: "paytm", name: "Paytm",image:"https://img.icons8.com/?size=100&id=68067&format=png&color=000000" },
    ];

    const isValidUPI = (upi) => /^[\w.-]+@[\w]+$/.test(upi);

    const handlePay = () => {
        if (!isValidUPI(upiId)) {
            alert("Enter valid UPI ID");
            return;
        }

        // Example UPI deep link
        const upiLink = `upi://pay?pa=${upiId}&pn=AgreementChecker&am=199&cu=INR`;

        window.location.href = upiLink;
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">
                    ₹
                </div>
                <div>
                    <h2 className="text-xl font-semibold">UPI Payment</h2>
                    <p className="text-sm text-gray-500">Secure & instant payment</p>
                </div>
            </div>

            {/* UPI ID Input */}
            <div className="relative">
                <span className="absolute left-3 top-3 text-gray-600">@</span>
                <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="Enter UPI ID (example@upi)"
                    className="w-full p-3 pl-8 border rounded-lg"
                />
            </div>

            {/* Validation */}
            {upiId && !isValidUPI(upiId) && (
                <p className="text-red-500 text-sm">Invalid UPI ID</p>
            )}

            {/* App Selection */}
            <div>
                <p className="text-sm mb-2 font-semibold">Choose App</p>
                <div className="flex gap-3">
                    {apps.map((app) => (
                        <button
                            type="button"
                            key={app.id}
                            onClick={() => setSelectedApp(app.id)}
                            className={`px-4 py-2 border rounded-lg flex gap-2 items-center ${selectedApp === app.id
                                ? "border-blue-600 bg-blue-50"
                                : "border-gray-300"
                                }`}
                        >
                            <img
                                src={app.image}
                                alt={app.name}
                                className="w-8 h-8 object-contain"
                            />
                            {app.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* QR Toggle */}
            <button
                type="button"
                onClick={() => setShowQR(!showQR)}
                className="text-blue-600 text-sm underline"
            >
                {showQR ? "Hide QR Code" : "Pay via QR Code"}
            </button>

            {/* QR Code */}
            {showQR && (
                <div className="p-4 border rounded-lg text-center">
                    <p className="mb-2 text-sm">Scan QR using any UPI app</p>
                    <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=test@upi&pn=AgreementChecker&am=199&cu=INR`}
                        alt="QR Code"
                        className="mx-auto"
                    />
                </div>
            )}

            {/* Pay Button */}
            <button
                type="button"
                onClick={handlePay}
                disabled={!isValidUPI(upiId)}
                className={`w-full py-3 rounded-lg text-white ${isValidUPI(upiId)
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-gray-400 cursor-not-allowed"
                    }`}
            >
                Pay ₹199 via UPI
            </button>

            {/* Note */}
            <p className="text-xs text-gray-500 text-center">
                You will be redirected to your UPI app to complete payment
            </p>
        </div>
    );
}