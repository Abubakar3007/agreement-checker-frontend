import { Link } from "react-router-dom";
import { ShieldCheck, Brain, Users } from "lucide-react";
import { Button } from "../components/ui/Button";
import { useTranslation } from "react-i18next";

export const AboutPage = () => {
  const { t } = useTranslation();
  const exits = t('about.exits.arr', { returnObjects: true });
  const icon = [ShieldCheck, Brain, Users];
  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <section className="px-6 py-20 text-center bg-gradient-to-b from-blue-50 to-white">
        <h1 className="max-w-3xl mx-auto text-4xl font-bold text-gray-900 md:text-5xl !leading-[54px]">
          {t('about.title')}
        </h1>
        <p className="max-w-2xl mx-auto mt-6 text-lg text-gray-600">
          {t('about.subtitle')}
        </p>

        <div className="mt-8">
          <Link to="/upload">
            <Button size="lg">
              {t("about.button")}
            </Button>
          </Link>
        </div>

        <p className="mt-4 text-sm text-gray-500">{t('about.disclaimer')}</p>
      </section>

      {/* Product Vision */}
      <section className="px-6 py-20">
        <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-2 items-center">

          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              {t('about.vision.title')}
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              {t('about.vision.desc1')}
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              {t('about.vision.desc2')}
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              {t('about.vision.desc3')}
            </p>
          </div>

          <div className="flex justify-center">
            <Brain className="w-40 h-40 text-blue-600" />
          </div>

        </div>
      </section>

      {/* Why This Exists */}
      <section className="px-6 py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            {t('about.exits.title')}
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600">
            {t('about.exits.subtitle')}
          </p>

          <div className="grid gap-8 mt-12 md:grid-cols-3">
            {
              exits.map((item, index) => {
                const IconComponent = icon[index];
                return (
                  <div key={index} className="p-6 bg-white rounded-xl shadow-sm">
                    <IconComponent className="w-10 h-10 mx-auto text-blue-600" />
                    <h3 className="mt-4 text-lg font-semibold">
                      {item.head}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600">
                      {item.desc}
                    </p>
                  </div>
                )
              })
            }
          </div>
        </div>
      </section>

      {/* Team / Mission */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            {t('about.mission.title')}
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            {t('about.mission.desc1')}
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            {t('about.mission.desc2')} <br /> {t('about.mission.desc3')}
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20 text-center bg-blue-200/10">
        <h2 className="text-3xl font-bold">
          {t('about.sign.title')}
        </h2>
        <p className="mt-4">
          {t('about.sign.subtitle')}
        </p>

        <div className="mt-8">
          <Link to="/upload">
            <Button variant="primary" size="lg">
              {t('about.sign.button')}
            </Button>
          </Link>
        </div>

        <p className="mt-4 text-sm text-gray-500 text-center">⚠️ {t('about.disclaimer2')}</p>
      </section>

    </div>
  );
};