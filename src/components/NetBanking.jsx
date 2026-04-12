import { useState } from "react";

const banks = [
  { name: "State Bank of India", code: "SBI", logo: "https://cdn.iconscout.com/icon/free/png-512/free-sbi-icon-svg-download-png-225865.png?f=webp&w=512" },
  { name: "HDFC Bank", code: "HDFC", logo: "https://companieslogo.com/img/orig/HDB-bb6241fe.png?t=1720244492" },
  { name: "ICICI Bank", code: "ICICI", logo: "https://startinup.up.gov.in/wp-content/uploads/2022/12/ICICI-Logo.png" },
  { name: "Axis Bank", code: "AXIS", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6V0sI6leJgBcqDtk1GMdzRLiPqfUfa-MMdA&s" },
  { name: "Kotak Mahindra Bank", code: "KOTAK", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQSwzMRfKWScNqBSnCLJp0TPeeRc3GoLbvJQ&s" },
  { name: "Punjab National Bank", code: "PNB", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXpNOO1Aes6IJj8AgGED9VTdaQ2Sauhc3Imw&s" },
  { name: "Bank of Baroda", code: "BOB", logo: "https://logoeps.com/wp-content/uploads/2014/01/bank-of-baroda-vector-logo.png" },
  { name: "Canara Bank", code: "CANARA", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4kF8BUNtgB78ankb3Bd1us-vpVf5ORzYk4A&s" },
  { name: "Union Bank of India", code: "UBI", logo: "https://images.dhan.co/symbol/UNIONBANK.png" },
  { name: "Indian Bank", code: "INDIAN", logo: "https://icon2.cleanpng.com/20180609/slo/aa8d73qmd.webp" },
  { name: "Central Bank of India", code: "CBI", logo: "https://e7.pngegg.com/pngimages/360/607/png-clipart-central-bank-of-india-thumbnail-bank-logos-thumbnail.png" },
  { name: "IDBI Bank", code: "IDBI", logo: "https://companieslogo.com/img/orig/IDBI.NS-1e2d35e6.png?t=1745688100" },
  { name: "IDFC FIRST Bank", code: "IDFC", logo: "https://s3-symbol-logo.tradingview.com/idfc-first-bank--600.png" },
  { name: "Yes Bank", code: "YES", logo: "https://images.seeklogo.com/logo-png/30/2/yes-bank-logo-png_seeklogo-304228.png" },
  { name: "IndusInd Bank", code: "INDUSIND", logo: "https://i.pinimg.com/736x/01/28/25/0128254f4655e5936c8726883f71a212.jpg" },
  { name: "Federal Bank", code: "FEDERAL", logo: "https://i.redd.it/bx79b2ny7xbg1.jpeg" },
  { name: "RBL Bank", code: "RBL", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTgS5UaLYIuJWZV9rbs9RM9yCdKRcJYkS_nA&s" },
  { name: "Bandhan Bank", code: "BANDHAN", logo: "https://w7.pngwing.com/pngs/977/178/png-transparent-bandhan-bank-thumbnail-bank-logos-thumbnail.png" },
  { name: "South Indian Bank", code: "SIB", logo: "https://w7.pngwing.com/pngs/758/675/png-transparent-south-indian-bank-online-banking-bank-logo-bank-commercial-bank-thumbnail.png" },
  { name: "Karur Vysya Bank", code: "KVB", logo: "https://e7.pngegg.com/pngimages/644/118/png-clipart-karur-vysya-bank-logo-round-bank-logos-thumbnail.png" },
  { name: "City Union Bank", code: "CUB", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWoUtvYVd_IJbaJxRwXtDgrerftBFy742Zmw&s" },
  { name: "UCO Bank", code: "UCO", logo: "https://e7.pngegg.com/pngimages/4/213/png-clipart-uco-bank-logo-bank-logos-thumbnail.png" },
  { name: "Bank of India", code: "BOI", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTD_0YPNtp5nGMk293aSaL0PneR3EzLiQhDw&s" },
  { name: "Punjab & Sind Bank", code: "PSB", logo: "https://s3-symbol-logo.tradingview.com/punjab-and-sind-bank--600.png" },
];

export default function NetBankingSection() {
    const [selectedBank, setSelectedBank] = useState("");
    const [search, setSearch] = useState("");

    const filteredBanks = banks.filter((bank) =>
        bank.name.toLowerCase().includes(search.toLowerCase())
    );

    const handlePay = () => {
        if (!selectedBank) {
            alert("Please select a bank");
            return;
        }

        alert(`Redirecting to ${selectedBank} net banking...`);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">
                    🏦
                </div>
                <div>
                    <h2 className="text-xl font-semibold">Net Banking</h2>
                    <p className="text-sm text-gray-500">Pay securely via your bank</p>
                </div>
            </div>

            {/* Popular Banks */}
            <div>
                <p className="text-sm mb-2 font-semibold">Popular Banks</p>
                <div className="grid grid-cols-3 gap-3">
                    {banks.slice(0, 3).map((bank) => (
                        <button
                            key={bank.id}
                            onClick={() => setSelectedBank(bank.name)}
                            className={`p-3 border rounded-lg font-medium text-sm ${selectedBank === bank.name
                                    ? "border-blue-600 bg-blue-50"
                                    : "border-gray-300"
                                }`}
                        >
                            <img src={bank.logo} alt={bank.name} className="w-8 h-8 mx-auto mb-1" />
                            {bank.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Search Bank */}
            <input
                type="text"
                placeholder="Search your bank..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full p-3 border rounded-lg"
            />

            {/* Bank List */}
            <div className="max-h-40 overflow-y-auto border rounded-lg">
                {filteredBanks.map((bank) => (
                    <div
                        key={bank.id}
                        onClick={() => setSelectedBank(bank.name)}
                        className={`p-3 cursor-pointer flex gap-3 items-center hover:bg-gray-100 ${selectedBank === bank.name ? "bg-blue-50" : ""
                            }`}
                    >
                        <img src={bank.logo} alt={bank.name} className="w-6 h-6" />
                        {bank.name}
                    </div>
                ))}
            </div>

            {/* Selected Bank */}
            {selectedBank && (
                <p className="text-sm text-gray-600">
                    Selected: <span className="font-medium">{selectedBank}</span>
                </p>
            )}

            {/* Pay Button */}
            <button
                onClick={handlePay}
                disabled={!selectedBank}
                className={`w-full py-3 rounded-lg text-white ${selectedBank
                        ? "bg-blue-600 hover:bg-blue-700"
                        : "bg-gray-400 cursor-not-allowed"
                    }`}
            >
                Continue to Bank
            </button>

            {/* Note */}
            <p className="text-xs text-gray-500 text-center">
                You will be redirected to your bank’s secure page
            </p>
        </div>
    );
}