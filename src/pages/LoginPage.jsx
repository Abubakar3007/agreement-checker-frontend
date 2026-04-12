import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FileCheck, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";

export const LoginPage = () => {
  const {t} = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [passwordToggle, setPasswordToggle] = useState(false);

  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const result = await login(email, password);

    if (result?.error) {
      setError(result.error);
    } else {
      navigate("/");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-gray-900">
            {t('auth.login.title')}
          </h1>
          <p className="text-gray-600">
            {t('auth.login.subtitle')}
          </p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                {t('auth.login.email')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Mail className="w-5 h-5 text-gray-400" />
                </div>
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

            {/* Password */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">
                {t('auth.login.password')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type={passwordToggle ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full py-2 pl-10 pr-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="••••••••"
                  required
                />
                <button type="button" onClick={() => setPasswordToggle(!passwordToggle)} className="absolute right-3 inset-y-0 flex items-center">
                  {
                    passwordToggle ? <Eye className="w-5 h-5 text-gray-600" /> :<EyeOff className="w-5 h-5 text-gray-600" />
                  }
                </button>
              </div>
              <div className="mt-2 text-right">
                <Link to="/forgot-password" className="text-sm text-blue-600 hover:underline">
                 {t('auth.login.forgot')}
                </Link>
              </div>
            </div>

            <Button type="submit" size="lg" fullWidth disabled={loading}>
              {loading ? t('auth.login.signing') : t('auth.login.button')}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {t('auth.login.dontHaveAccount')}{" "}
              <Link
                to="/signup"
                className="font-medium text-blue-600 hover:underline"
              >
                {t('auth.login.signUp')}
              </Link>
            </p>
          </div>
        </Card>

        <div className="mt-6 text-center">
          <Link to="/" className="text-sm text-blue-600 underline hover:text-blue-800">
            {t('auth.forgot.backToHome')}
          </Link>
        </div>

        <p className="mt-4 text-xs text-gray-600 text-center leading-5">{t('auth.login.disclaimer')} <Link href="/terms" className="text-blue-600 underline hover:text-blue-800">{t('terms.title')}</Link> {t('auth.signup.and')} <Link href="/privacy" className="text-blue-600 underline hover:text-blue-800">{t('privacy.title')}</Link> {t('auth.login.disclaimer2')}</p>
      </div>
    </div>
  );
};