import { Upload, ScanText, Brain, FileCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { useTranslation } from "react-i18next";

export const HowItWorksPage = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="px-6 py-20 text-center bg-gradient-to-b from-blue-50 to-white">
        <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
          {t('works.title')}
        </h1>
        <p className="max-w-2xl mx-auto mt-6 text-lg text-gray-600">
          {t('works.subtitle')}
        </p>
      </section>

      {/* Steps */}
      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Step 1 */}
          <div className="grid items-center gap-8 md:grid-cols-2">
            <Upload className="w-20 h-20 text-blue-600 mx-auto" />
            <div>
              <h2 className="text-2xl font-bold">{t('works.steps.step1.title')}</h2>
              <p className="mt-4 text-gray-600">
                {t('works.steps.step1.content')}
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="grid items-center gap-8 md:grid-cols-2 md:flex-row-reverse">
            <ScanText className="w-20 h-20 text-blue-600 mx-auto" />
            <div>
              <h2 className="text-2xl font-bold">{t('works.steps.step2.title')}</h2>
              <p className="mt-4 text-gray-600">
                {t('works.steps.step2.content')}
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="grid items-center gap-8 md:grid-cols-2">
            <Brain className="w-20 h-20 text-blue-600 mx-auto" />
            <div>
              <h2 className="text-2xl font-bold">{t('works.steps.step3.title')}</h2>
              <p className="mt-4 text-gray-600">
                {t('works.steps.step3.content')}
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="grid items-center gap-8 md:grid-cols-2 md:flex-row-reverse">
            <FileCheck className="w-20 h-20 text-blue-600 mx-auto" />
            <div>
              <h2 className="text-2xl font-bold">{t('works.steps.step4.title')}</h2>
              <p className="mt-4 text-gray-600">
                {t('works.steps.step4.content')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center bg-gray-50">
        <h2 className="text-3xl font-bold">{t('works.cta.title')}</h2>
        <p className="mt-4 text-gray-600">
          {t('works.cta.subtitle')}
        </p>
        <Link to="/upload">
          <Button size="lg" className="mt-6">
            {t('works.cta.button')}
          </Button>
        </Link>
      </section>

    </div>
  );
};