import { useState } from "react";
import { Link } from "react-router-dom";
import { FileCheck, Mail, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";

export const ForgotPasswordPage = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const { forgotPassword } = useAuth();

  const handleSubmit = async(e) =>{
    e.preventDefault();
    setLoading(true);
    
    try {
      await forgotPassword(email);
      setSuccess(true);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center py-20 px-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-gray-900">{t('auth.forgot.title')}</h1>
          <p className="text-gray-600">{t('auth.forgot.subtitle')}</p>
        </div>

        <Card>
          {success ? (
            <div className="py-4 text-center">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="mb-2 text-xl font-semibold text-gray-900">{t('auth.forgot.success.title')}</h2>
              <p className="mb-6 text-gray-600">{t('auth.forgot.success.message')} <strong>{email}</strong></p>

              <Link to="/login">
                <Button variant="outline" fullWidth>{t('auth.forgot.backToLogin')}</Button>
              </Link>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">{t('auth.forgot.email')}</label>
                <div className="relative">
                  {/* mail icon */}
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Mail className="w-5 h-5 text-gray-400" />
                  </div>
                  {/* mail input */}
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full py-2 pl-10 pr-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <Button type="submit" size="lg" fullWidth disabled={loading}>
                {loading ? t('auth.forgot.sending') : t('auth.forgot.button')}
              </Button>

              <Link
                to="/login"
                className="flex items-center justify-center text-sm text-blue-600 hover:underline"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                {t('auth.forgot.backToLogin')}
              </Link>
            </form>
          )}
        </Card>

        <div className="mt-6 text-center">
          <Link to="/" className="text-sm text-blue-600 hover:text-blue-800 underline">
            {t('auth.forgot.backToHome')}
          </Link>
        </div>

        <p className="text-xs text-gray-500 text-center leading-5 mt-4">{t('auth.forgot.disclaimer')}</p>
      </div>
    </div>
  );
};