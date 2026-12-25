import { addons, plans } from "../../../data/pricingPlans";
import BillingToggle from "./BillingToggle/BillingToggle";
import PricingCard from "./PricingCard/PricingCard";
import AddonsList from "./Addons/AddonsList";
import OrderSummary from "./OrderSummary/OrderSummary";

export default function PricingSection({
  billingCycle, setBillingCycle, planId, setPlanId, addonIds, toggleAddon, onContinue,
}) {
  const priceKey = billingCycle === "monthly" ? "monthlyPrice" : "yearlyPrice";
  const selectedPlan = plans.find((plan) => plan.id === planId);
  const selectedAddons = addons.filter((addon) => addonIds.includes(addon.id));
  const addonsTotal = selectedAddons.reduce((sum, addon) => sum + addon[priceKey], 0);

  return (
    <>
      <BillingToggle billingCycle={billingCycle} setBillingCycle={setBillingCycle} />

      <div className="lg:grid lg:grid-cols-12 flex flex-wrap sm:pt-1 md:pt-2 lg:pt-0 gap-3 md:gap-8 items-start">
        <div className="lg:col-span-8 flex flex-col gap-4 lg:gap-10">
          <section className="flex flex-col gap-5">
            <h2 className="text-lg font-bold text-text">Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 sm:flex sm:flex-wrap lg:flex gap-4">
              {plans.map((plan) => (
                <PricingCard
                  key={plan.id}
                  plan={plan}
                  billingCycle={billingCycle}
                  isSelected={plan.id === planId}
                  onSelect={() => setPlanId(plan.id)}
                />
              ))}
            </div>
          </section>

          <AddonsList
            addons={addons}
            billingCycle={billingCycle}
            selectedIds={addonIds}
            onToggle={toggleAddon}
          />
        </div>

        <div className="lg:col-span-4 w-full">
          <OrderSummary
            billingCycle={billingCycle}
            plan={selectedPlan}
            planPrice={selectedPlan[priceKey]}
            addons={selectedAddons}
            priceKey={priceKey}
            addonsTotal={addonsTotal}
            onContinue={onContinue}
          />
        </div>
      </div>
    </>
  );
}
