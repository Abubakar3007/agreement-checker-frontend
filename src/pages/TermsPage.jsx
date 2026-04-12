import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { useTranslation } from 'react-i18next';

export const TermsPage = () => {
  const { t } = useTranslation();
  const points3 = t('terms.points3', { returnObjects: true });
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl px-4 py-20 mx-auto sm:px-6 lg:px-8">

        <Link to="/" className="inline-flex items-center mb-6 text-blue-600 hover:text-blue-700">
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t('terms.back')}
        </Link>

        <Card className='py-8'>
          <h1 className="mb-4 text-3xl font-bold text-gray-900">{t('terms.title')}</h1>
          <p className="mb-8 text-sm text-gray-500">{t('terms.lastUpdated')}</p>

          <div className="space-y-6 prose prose-blue max-w-none">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('terms.heading1')}</h2>
              <p className="text-gray-700">
                {t('terms.desc1')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('terms.heading2')}</h2>
              <p className="text-gray-700">
                {t('terms.desc2')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('terms.heading3')}</h2>
              <p className="mb-2 text-gray-700">{t('terms.desc3')}</p>
              <ul className="pl-6 space-y-2 text-gray-700 list-disc">
                {points3.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('terms.heading4')}</h2>
              <p className="text-gray-700">
                {t('terms.desc4')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('terms.heading5')}</h2>
              <p className="text-gray-700">
                {t('terms.desc5')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('terms.heading6')}</h2>
              <p className="text-gray-700">
                {t('terms.desc6')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('terms.heading7')}</h2>
              <p className="text-gray-700">
                {t('terms.desc7')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('terms.heading8')}</h2>
              <p className="text-gray-700">
                {t('terms.desc8')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('terms.heading9')}</h2>
              <p className="text-gray-700">
                {t('terms.desc9')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('terms.heading10')}</h2>
              <p className="text-gray-700">
                {t('terms.desc10')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('terms.heading11')}</h2>
              <p className="text-gray-700">
                {t('terms.desc11')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('terms.heading12')}</h2>
              <p className="text-gray-700">
                {t('terms.desc12')}
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">{t('terms.heading13')}</h2>
              <p className="text-gray-700">
                {t('terms.desc13')}
              </p>
            </section>
          </div>
        </Card>
      </div>
    </div>
  );
};
