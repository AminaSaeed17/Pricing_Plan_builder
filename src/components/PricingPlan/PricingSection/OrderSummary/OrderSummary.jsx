export default function OrderSummary({
  billingCycle,
  plan,
  planPrice,
  addons,
  priceKey,
  addonsTotal,
  onContinue,
}) {
  const isMonthly = billingCycle === "monthly";
  const unit = isMonthly ? "mo" : "yr";

  return (
    <div className="rounded-default border p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-3 bg-background border-border h-fit">
      <h2 className="md:col-span-2 lg:col-span-1 border-b pb-3 border-border text-text text-lg font-bold">
        Order Summary
      </h2>

      <div className="border-b pb-5 pt-1 border-border flex flex-col gap-2">
        <div className="font-semibold text-xs text-text-muted">
          SELECTED PLAN
        </div>
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-px">
            <div className="text-text font-bold">{plan.name} Plan</div>
            <div className="text-text-muted text-[13px]">
              Billing Period:{" "}
              <span className="text-text">
                {isMonthly ? "Monthly" : "Yearly"}
              </span>
            </div>
          </div>
          <p className="text-text font-bold flex items-center">
            ${planPrice}{" "}
            <span className="text-text-muted text-xs">/{unit}</span>
          </p>
        </div>
      </div>

      <div className="border-b border-border pt-2 pb-5 flex flex-col gap-2.5">
        <div className="font-semibold text-xs text-text-muted">
          SELECTED ADD-ONS ({addons.length})
        </div>
        <div className="flex flex-col gap-2">
          {addons.length === 0 && (
            <p className="text-text-muted text-sm">No add-ons selected</p>
          )}
          {addons.map((addon) => (
            <div
              key={addon.id}
              className="flex justify-between items-center gap-3"
            >
              <div className="text-text text-sm">{addon.name}</div>
              <div className="text-text text-sm font-medium">
                ${addon[priceKey]}/{unit}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="py-3 flex flex-col gap-2.5">
        <div className="flex justify-between items-center">
          <div className="text-text-muted text-sm">Base plan</div>
          <div className="text-text text-sm font-medium">
            ${planPrice}/{unit}
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div className="text-text-muted text-sm">Add-ons</div>
          <div className="text-text text-sm font-medium">
            ${addonsTotal}/{unit}
          </div>
        </div>
        <div className="border-t border-border pt-2 flex justify-between items-center">
          <div className="text-text font-bold">Final total</div>
          <div className="text-text font-bold">
            <span className="text-primary font-bold text-xl">
              ${planPrice + addonsTotal}
            </span>
            /{unit}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="self-end rounded-default py-3 px-4 flex gap-3 items-center justify-center bg-primary"
      >
        <span className="text-sm text-background font-semibold">
          Continue with this plan
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-background"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
