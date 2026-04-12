import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { useTranslation } from 'react-i18next';

export const PrivacyPage = () => {
  const { t } = useTranslation();
  const point1 = t('privacy.points1', {
    returnObjects: true
  });

  const point2 = t('privacy.points2', {
    returnObjects: true
  });

  const point4 = t('privacy.points4', {
    returnObjects: true
  });

  const point5 = t('privacy.points5', {
    returnObjects: true
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl px-4 py-12 mx-auto sm:px-6 lg:px-8">

        <Link to="/" className="inline-flex items-center mb-6 text-blue-600 hover:text-blue-700">
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t('privacy.back')}
        </Link>

        <Card>
          <h1 className="mb-6 text-3xl font-bold text-gray-900">{t('privacy.title')}</h1>
          <p className="mb-8 text-sm text-gray-500">{t('privacy.lastUpdated')}</p>

          <div className="space-y-6 prose prose-blue max-w-none">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('privacy.heading1')}</h2>
              <p className="mb-2 text-gray-700">{t('privacy.desc1')}</p>
              <ul className="pl-6 space-y-2 text-gray-700 list-disc">
                {
                  point1.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))
                }
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('privacy.heading2')}</h2>
              <p className="mb-2 text-gray-700">{t('privacy.desc2')}</p>
              <ul className="pl-6 space-y-2 text-gray-700 list-disc">
                {
                  point2.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))
                }
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('privacy.heading3')}</h2>
              <p className="text-gray-700">
                {t('privacy.desc3')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('privacy.heading4')}</h2>
              <p className="text-gray-700">
                {t('privacy.desc4')}
              </p>
              <ul className="pl-6 space-y-2 text-gray-700 list-disc">
                {
                  point4.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))
                }
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('privacy.heading5')}</h2>
              <p className="mb-2 text-gray-700">{t('privacy.desc5')}</p>
              <ul className="pl-6 space-y-2 text-gray-700 list-disc">
                {
                  point5.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))
                }
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('privacy.heading6')}</h2>
              <p className="text-gray-700">
                {t('privacy.desc6')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('privacy.heading7')}</h2>
              <p className="text-gray-700">
                {t('privacy.desc7')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('privacy.heading8')}</h2>
              <p className="text-gray-700">
                {t('privacy.desc8')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('privacy.heading9')}</h2>
              <p className="text-gray-700">
                {t('privacy.desc9')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('privacy.heading10')}</h2>
              <p className="text-gray-700">
                {t('privacy.desc10')}
              </p>
            </section>
          </div>
        </Card>
      </div>
    </div>
  );
};
