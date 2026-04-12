import { useState } from "react";
import { Link } from "react-router-dom";
import { FileCheck, ShieldCheck, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { useTranslation } from "react-i18next";

export const VerifyResetPage = () => {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { t } = useTranslation();

  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // 🔗 API call later
      // await verifyResetCode(code);

      console.log("Verifying code:", code);
    } catch (err) {
      setError("Invalid or expired verification code");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-gray-900">{t("auth.verify.title")}</h1>
          <p className="text-gray-600">{t("auth.verify.subtitle")}</p>
        </div>

        <Card>
          <form onSubmit={handleVerify} className="space-y-6">
            {/* if error when we submitting email */}
            {error && (
              <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Code */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">{t("auth.verify.code")}</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <ShieldCheck className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="block w-full py-2 pl-10 pr-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder={t('auth.verify.digit')}
                  required
                />
              </div>
            </div>

            <Button type="submit" size="lg" fullWidth disabled={loading}>
              {loading ? t("auth.verify.verifying") : t("auth.verify.button")}
            </Button>

            <Link
              to="/forgot-password"
              className="flex items-center justify-center text-sm text-blue-600 hover:underline"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              {t("auth.forgot.backToLogin")}
            </Link>
          </form>
        </Card>
      </div>
    </div>
  );
};