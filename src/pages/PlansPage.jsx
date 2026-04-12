import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FileCheck, Check, MoveLeft } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

export const PlansPage = () => {
  const { t } = useTranslation();
  const faq = t("plans.faq.items", { returnObjects: true });
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [currentPlan, setCurrentPlan] = useState("Free");
  const totalPercentage = 20;

  function calculationPercentage(monthlyPrice) {
    const yearlyPrice = monthlyPrice;
    const discount = Math.floor((yearlyPrice * totalPercentage) / 100);
    return yearlyPrice - discount;
  }

  // fetch plan
  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/auth/plan", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        setCurrentPlan(data.plan);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPlan();
  }, []);

  // plans data
  const plans = [
    {
      id: "free",
      name: t("plans.free.name"),
      price_monthly: 0,
      price_annual: 0,
      features: t("plans.free.features", { returnObjects: true }),
      cta: t("plans.free.cta"),
    },
    {
      id: "basic",
      name: t("plans.basic.name"),
      price_monthly: 199,
      price_annual: calculationPercentage(1999),
      features: t("plans.basic.features", { returnObjects: true }),
      cta: t("landing.plans.basic.cta"),
    },
    {
      id: "premium",
      name: t("plans.premium.name"),
      price_monthly: 499,
      price_annual: calculationPercentage(4999),
      features: t("plans.premium.features", { returnObjects: true }),
      cta: t("plans.premium.cta"),
    },
  ];

  console.log(plans[0].name);

  const getPrice = (plan) => billingCycle === "monthly" ? plan.price_monthly : plan.price_annual;

  const handleSelectPlan = async (plan) => {
    const token = localStorage.getItem("token");

    // 🟢 FREE PLAN
    if (plan.id === "free") {
      await fetch("http://localhost:5000/api/user/upgrade-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          plan: plan,
        }),
      });

      navigate("/dashboard");
      return;
    }

    // 💳 PAID PLAN → payment page
    navigate("/payment-select", {
      state: {
        plan,
        billingCycle,
        amount: getPrice(plan),
      },
    });
  };

  return (
    <div className="min-h-screen py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl w-full mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="text-blue-600 font-semibold text-lg flex items-center gap-2"
        >
          <MoveLeft />
          {t('plans.back')}
        </button>

        {/* Header */}
        <div className="pb-12 text-center mt-6">
          <h1 className="mb-4 text-4xl font-bold">{t("plans.title")}</h1>
          <p className="mb-6 text-gray-600">
            {t("plans.subtitle")}
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex p-2 bg-white rounded-lg shadow-sm">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-lg ${billingCycle === "monthly"
                ? "bg-blue-600 text-white"
                : "text-gray-700"
                }`}
            >
              {t("plans.billing.monthly")}
            </button>

            {/* annual charge with 20% off */}
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-6 py-2 rounded-lg ${billingCycle === "annual"
                ? "bg-blue-600 text-white"
                : "text-gray-700"
                }`}
            >
              {t("plans.billing.annual")}
              <span className="px-2 py-1 ml-2 text-xs text-green-700 bg-green-100 rounded-full">
                {t("plans.billing.save")}
              </span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div>
          <div className="grid gap-8 md:grid-cols-3 mb-10">
            {plans.map((plan, index) => (
              <Card
                key={plan.id}
                className={`flex flex-col justify-between ${index === 1 ? "border-2 border-blue-500" : ""}`}
              >
                <div>
                  <div className="mb-6 text-center">
                    <h3 className="mb-2 text-2xl font-bold">{plan.name}</h3>
                    <div className="mb-2 text-4xl font-bold">
                      ₹{getPrice(plan)}
                    </div>
                    <p className="text-gray-600">
                      {billingCycle === "monthly" ? t("plans.billing.monthly") : t("plans.billing.annual")}
                    </p>
                  </div>

                  <ul className="mb-6 space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="w-5 h-5 text-green-600 mr-3 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  size="lg"
                  fullWidth
                  variant={index === 1 ? "primary" : "outline"}
                  onClick={() => handleSelectPlan(plan.id)}
                  disabled={currentPlan.toLowerCase() === plan.id}
                  className={`font-semibold ${currentPlan.toLowerCase() === plan.id ? 'bg-blue-600/20 hover:bg-blue-600/20' : ''}`}
                >
                  {currentPlan.toLowerCase() === plan.id ? t('plans.currentPlan') : t('plans.choosePlan')}
                </Button>
              </Card>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-4 max-w-3xl mx-auto text-base">{t('plans.disclaimer')}</p>
        </div>

        <div className="mt-20">
          <Card className="border-2 border-blue-200 bg-blue-50">
            <h3 className="mb-6 text-xl font-semibold text-gray-900">
              {t("plans.faq.title")}
            </h3>

            <div className="space-y-10">
              {
                faq.map((item, index) => (
                  <div key={index}>
                    <h4 className="mb-2 font-semibold text-gray-900">
                      {item.q}
                    </h4>
                    <p className="text-gray-700">
                      {item.a}
                    </p>
                  </div>
                ))
              }
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
