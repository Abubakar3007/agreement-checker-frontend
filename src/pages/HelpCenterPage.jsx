import { Link } from "react-router-dom";
import {Search,HelpCircle,FileText,Shield,CreditCard,Users,ArrowLeft,ChevronDown} from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export const HelpCenterPage = () => {
    const { t } = useTranslation();
    const categories = t("help.categories.items", { returnObjects: true });
    const faqs = t("help.faq.faqs", { returnObjects: true });
    const [searchQuery, setSearchQuery] = useState("");
    const [openFaq, setOpenFaq] = useState(null);

    const icons = [FileText, Shield, CreditCard, Users];

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
            <div className="px-4 pt-12 pb-20 mx-auto max-w-7xl sm:px-6 lg:px-8">
                {/* Back */}
                <Link
                    to="/"
                    className="inline-flex items-center mb-8 text-blue-600 hover:text-blue-700"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    {t("help.back")}
                </Link>

                {/* Header */}
                <div className="mb-20 text-center">
                    <HelpCircle className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                    <h1 className="mb-4 text-4xl font-bold text-gray-900">
                        {t("help.title")}
                    </h1>
                    <p className="max-w-3xl mx-auto mb-8 text-xl text-gray-600">
                        {t("help.subtitle")}
                    </p>

                    {/* Search */}
                    <div className="relative max-w-2xl mx-auto">
                        <Search className="absolute w-5 h-5 text-gray-400 -translate-y-1/2 left-4 top-1/2" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={t("help.search")}
                            className="w-full py-4 pl-12 pr-4 text-lg border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <p className="mt-4 text-sm text-gray-500">{t("help.disclaimer")}</p>
                </div>

                {/* Categories */}
                <div className="mb-20">
                    <h2 className="mb-6 text-2xl font-bold text-center text-gray-900">
                        {t("help.categories.title")}
                    </h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {categories.map((category, index) => {
                            const IconComponent = icons[index];
                            return (
                                <Card key={index} hover className="text-center">
                                    <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full">
                                        <IconComponent className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        {category}
                                    </h3>
                                </Card>
                            )}
                        )}
                    </div>
                </div>

                {/* FAQ */}
                <div className="max-w-4xl mx-auto mb-20">
                    <h2 className="mb-3 text-2xl font-bold text-gray-900">
                        {t("help.faq.title")}
                    </h2>
                    <p className="mb-10 text-gray-600">{t('help.faq.subtitle')}</p>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <Card
                                key={index}
                                onClick={() => toggleFaq(index)}
                                className="cursor-pointer select-none"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            {faq.question}
                                        </h3>

                                        {openFaq === index && (
                                            <p className="mt-2 text-gray-600 transition-all duration-300">
                                                {faq.answer}
                                            </p>
                                        )}
                                    </div>
                                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === index ? "rotate-180" : "" }`}/>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Contact */}
                <Card className="max-w-4xl mx-auto border-2 border-blue-200 bg-blue-50">
                    <div className="text-center">
                        <h2 className="mb-4 text-2xl font-bold text-gray-900">
                            {t('help.support.title')}
                        </h2>
                        <p className="mb-6 text-gray-600">
                            {t('help.support.subtitle')}
                        </p>
                        <Link to="/contact">
                            <Button size="lg">{t('help.support.button')}</Button>
                        </Link>
                    </div>
                </Card>
            </div>
        </div>
    );
};
