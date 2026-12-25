import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faCheck } from "@fortawesome/free-solid-svg-icons";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { addons, plans } from "../../data/pricingPlans";

const ORDER_NUMBER = "RF-2025-8492";

export default function PlanConfirmation({ billingCycle, planId, addonIds }) {
  const isMonthly = billingCycle === "monthly";
  const unit = isMonthly ? "mo" : "yr";
  const priceKey = isMonthly ? "monthlyPrice" : "yearlyPrice";
  const billingLabel = isMonthly ? "Monthly Billing" : "Yearly Billing";

  const plan = plans.find((item) => item.id === planId);
  const selectedAddons = addons.filter((addon) => addonIds.includes(addon.id));
  const addonsTotal = selectedAddons.reduce((sum, addon) => sum + addon[priceKey], 0);
  const total = plan[priceKey] + addonsTotal;

  const downloadInvoice = () => {
    const lines = [
      "RAFIQ SAAS - Invoice",
      `Order #${ORDER_NUMBER}`,
      billingLabel,
      "",
      `${plan.name} Plan: $${plan[priceKey]}/${unit}`,
      ...selectedAddons.map((addon) => `${addon.name}: $${addon[priceKey]}/${unit}`),
      "",
      `Final total: $${total}/${unit}`,
    ];
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `invoice-${ORDER_NUMBER}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="md:py-[37.5px] lg:py-[50.5px] lg:px-12 flex justify-center items-center">
        <div className="max-w-97.5 md:max-w-3xl lg:max-w-170 py-6 px-5 md:p-8 flex flex-col justify-center items-center gap-5 md:gap-8 lg:gap-0">
          <div className="pt-1 md:pt-6 lg:pt-[3.5px] lg:pb-[36.5px] text-xs text-text-secondary sm:font-semibold md:font-medium lg:font-semibold">
            RAFIQ SAAS
          </div>
          <div className="pb-8">
            <div className="flex flex-col items-center justify-center">
              <div className="md:pb-6.25 lg:pb-5">
                <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full border border-border-secondary md:bg-transparent md:border-none lg:border-border-secondary lg:bg-[#82F5C166] flex justify-center items-center bg-[#82F5C166]">
                  <FontAwesomeIcon
                    icon={faCircleCheck}
                    className="text-success text-lg lg:text-xl"
                  />
                </div>
              </div>
              <h1 className="md:pb-2 font-semibold text-[22px] md:text-[28px] text-[#0B1C30]">
                Subscription confirmed
              </h1>
              <p className="text-center sm:text-sm md:text-base lg:max-w-130 md:pb-6 lg:pb-0 md:px-[12.8px] lg:px-[0.44px]  text-text-secondary">
                Thank you for subscribing to Rafiq SaaS. Your plan is now active
                and a receipt has been sent to your email.
              </p>
              <div className="lg:pt-5">
                <div className="py-1.5 sm:px-3 md:px-4 lg:px-3.5 flex justify-center items-center gap-2 border border-[#C3C6D7] rounded-full sm:bg-[#EFF4FF] md:bg-background lg:bg-[#EFF4FF]">
                  <div className="hidden lg:block lg:w-2 lg:h-2 lg:bg-success lg:rounded-full"></div>
                  <div className="text-xs font-medium text-[#0B1C30]">
                    Order #{ORDER_NUMBER} • {billingLabel} • Active immediately
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:pb-6 w-full">
            <div className="rounded-default border border-border-secondary bg-background p-5 md:p-8">
              <div className="border-b border-border-secondary pb-5 flex flex-col gap-2 md:gap-3">
                <p className="text-[11px] md:text-xs font-medium text-text-secondary">Selected Plan</p>
                <div className="sm:border bg-[#EFF4FF] sm:border-[#004AC633] rounded-default lg:border lg:border-[#2563EB33] md:bg-background lg:bg-[#EFF4FF] sm:p-3 md:p-0 lg:p-4 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="md:hidden lg:block lg:w-9 lg:h-9 lg:rounded-default lg:bg-[#2563EB1A]"></div>
                    <div className="md:flex md:gap-2 md:justify-center lg:flex-col lg:gap-0">
                      <p className="font-semibold text-[#0B1C30]">{plan.name} Plan</p>
                      <p className="text-[13px] text-[#004AC6] md:py-1 md:px-2.5 lg:p-0 md:bg-[#EFF4FF] md:rounded-full md:text-[11px] lg:text-[13px] lg:text-text-secondary">{billingLabel}</p>
                    </div>
                  </div>
                  <div className="text-[#0B1C30] font-semibold">${plan[priceKey]}/{unit}</div>
                </div>
              </div>
              <div className="gap-2.5 lg:border-b lg:border-[#C3C6D7] md:py-6 lg:py-5 flex flex-col md:gap-4 lg:gap-3">
                <div className="font-medium text-[11px] md:text-xs text-text-secondary">Selected Add-ons ({selectedAddons.length})</div>
                <ul className="flex flex-col sm:gap-2 md:gap-3 lg:gap-0">
                  {selectedAddons.map((addon) => (
                    <li key={addon.id} className="flex justify-between lg:border-b lg:border-border-secondary lg:py-2.5">
                      <div className="flex items-center lg:gap-2.5">
                        <div><FontAwesomeIcon icon={faCheck} className="text-success text-sm" /></div>
                        <div className="text-sm text-[#0B1C30]">{addon.name}</div>
                      </div>
                      <div className="text-sm text-[#0B1C30]">${addon[priceKey]}/{unit}</div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:pt-6 lg:pt-5 flex flex-col md:gap-2 mg:gap-3 lg:gap-2.5">
                <div className="text-sm text-text-secondary flex justify-between">
                  <div>Base plan</div>
                  <div>${plan[priceKey]}/{unit}</div>
                </div>
                <div className="text-sm text-text-secondary flex justify-between">
                  <div>Add-ons</div>
                  <div>${addonsTotal}/{unit}</div>
                </div>
                <div className="border-t border-[#C3C6D7] font-semibold text-[#0B1C30] flex justify-between items-center pt-1 md:pt-3">
                  <div>Final total</div>
                  <div className="text-lg">${total}/{unit}</div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:pb-8 w-full">
            <div className="w-full md:flex md:justify-center lg:justify-end md:gap-4 lg:gap-3">
              <button type="button" onClick={downloadInvoice} className="w-full md:w-fit lg:py-2.5 md:px-5 lg:px-4 border border-[#C3C6D7] rounded-default bg-background flex gap-2 justify-center text-sm text-[#0B1C30]">
                <div><FontAwesomeIcon icon={faDownload} /></div>
                <div> Download Invoice</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
