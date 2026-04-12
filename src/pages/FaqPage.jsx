import { useTranslation } from 'react-i18next';

export const Faq = () => {
  const { t } = useTranslation();
  const faqs = t('faq.faqs',{ returnObjects: true });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="px-6 py-20 text-center bg-gradient-to-b from-blue-50 to-white">
        <h1 className="text-4xl font-bold md:text-5xl">
          {t('faq.title')}
        </h1>
        <p className="max-w-2xl mx-auto mt-6 text-gray-600">
          {t('faq.subtitle')}
        </p>
      </section>

      {/* FAQ List */}
      <section className="px-6 pb-20">
        <div className="max-w-3xl mx-auto space-y-6">
          {faqs.map((item, i) => (
            <div key={i} className="p-6 border rounded-xl">
              <h3 className="font-semibold">{item.q}</h3>
              <p className="mt-2 text-sm text-gray-600">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};