import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AlertTriangle } from "lucide-react";

export const Error404 = () => {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-80px)] bg-gray-50 px-4">
      <div className="text-center max-w-md">
        
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-red-100">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
        </div>

        {/* 404 */}
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          {t("error404.title")}
        </h2>
        {/* Subtitle */}
        <p className="text-gray-600 mb-6">
          {t("error404.subtitle")}
        </p>

        {/* Buttons */}
        <div className="flex gap-3 justify-center">
          <Link
            to="/"
            className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            {t("error404.home")}
          </Link>

          <button
            onClick={() => window.history.back()}
            className="px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
          >
            {t("error404.back")}
          </button>
        </div>
      </div>
    </div>
  );
};