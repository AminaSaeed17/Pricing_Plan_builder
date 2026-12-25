import { useState } from "react";
import "./App.css";
import Header from "./components/PricingPlan/Header/Header";
import PricingSection from "./components/PricingPlan/PricingSection/PricingSection";
import PlanConfirmation from "./components/PlanConfirmation/PlanConfirmation";

function App() {
  const [currentPage, setCurrentPage] = useState("pricing");


  const [billingCycle, setBillingCycle] = useState("yearly");
  const [planId, setPlanId] = useState("professional");
  const [addonIds, setAddonIds] = useState(["analytics", "priority-support", "extra-storage"]);

  const toggleAddon = (id) =>
    setAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  if (currentPage === "confirmation") {
    return <PlanConfirmation billingCycle={billingCycle} planId={planId} addonIds={addonIds} />;
  }

  return (
    <div className="md:p-8 lg:p-16 p-6 flex flex-col md:gap-6 lg:gap-8">
      <Header />
      <PricingSection
        billingCycle={billingCycle}
        setBillingCycle={setBillingCycle}
        planId={planId}
        setPlanId={setPlanId}
        addonIds={addonIds}
        toggleAddon={toggleAddon}
        onContinue={() => setCurrentPage("confirmation")}
      />
    </div>
  );
}

export default App;
