import { Link } from "react-router-dom";
import {ArrowLeft, AlertTriangle } from "lucide-react";
import { Card } from "../components/ui/Card";
import { useTranslation } from "react-i18next";

export const DisclaimerPage = () => {
  const { t } = useTranslation();
  const points = t('disclaimer.sections.6.points', { returnObjects: true }) as string[];
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl px-4 py-12 mx-auto sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center mb-6 text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t('disclaimer.back')}
        </Link>

        <div className="p-6 mb-6 border-2 border-yellow-300 bg-yellow-50 rounded-xl">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="flex-shrink-0 w-8 h-8 text-yellow-600" />
            <div>
              <h2 className="mb-2 text-xl font-bold text-gray-900">
                {t('disclaimer.noticeTitle')}
              </h2>
              <p className="text-gray-700">
                {t('disclaimer.noticeText')}
              </p>
            </div>
          </div>
        </div>

        <Card>
          <h1 className="mb-6 text-3xl font-bold text-gray-900">
            {t('disclaimer.title')}
          </h1>
          <p className="mb-8 text-sm text-gray-500">
            {t('disclaimer.lastUpdated')}
          </p>

          <div className="space-y-6 prose prose-blue max-w-none">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                {t('disclaimer.sections.0.title')}
              </h2>
              <p className="text-gray-700">
                {t('disclaimer.sections.0.content')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                {t('disclaimer.sections.1.title')}
              </h2>
              <p className="text-gray-700">
                {t('disclaimer.sections.1.content')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                {t('disclaimer.sections.2.title')}
              </h2>
              <p className="text-gray-700">
                {t('disclaimer.sections.2.content')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                {t('disclaimer.sections.3.title')}
              </h2>
              <p className="text-gray-700">
                {t('disclaimer.sections.3.content')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                {t('disclaimer.sections.4.title')}
              </h2>
              <p className="text-gray-700">
                {t('disclaimer.sections.4.content')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                {t('disclaimer.sections.5.title')}
              </h2>
              <p className="text-gray-700">
                {t('disclaimer.sections.5.content')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                {t('disclaimer.sections.6.title')}
              </h2>
              <ul className="pl-6 space-y-2 text-gray-700 list-disc">
                {
                  points.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))
                }
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                {t('disclaimer.sections.7.title')}
              </h2>
              <p className="text-gray-700">
                {t('disclaimer.sections.7.content')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                {t('disclaimer.sections.8.title')}
              </h2>
              <p className="text-gray-700">
                {t('disclaimer.sections.8.content')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                {t('disclaimer.sections.9.title')}
              </h2>
              <p className="text-gray-700">
                {t('disclaimer.sections.9.content')}
              </p>
            </section>

            <div className="p-6 mt-8 border-2 border-blue-200 rounded-lg bg-blue-50">
              <h3 className="mb-2 font-semibold text-gray-900">
                {t('disclaimer.questionsTitle')}
              </h3>
              <p className="text-gray-700">
                {t('disclaimer.questionsText')}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
