export default function PricingCard({
  plan,
  billingCycle,
  isSelected,
  onSelect,
}) {
  const isWide = plan.id === "business";

  return (
    <div
      className={`relative lg:h-133 md:w-[48.8%] lg:w-[31.8%] flex flex-col justify-between border rounded-default p-4 md:p-5 lg:p-6 ${
        isSelected ? "bg-accent border-primary" : "bg-background border-border"
      } ${isWide ? "md:col-span-2 md:row-span-1 flex md:gap-5 md:grid-cols-[1fr_11rem] md:gap-x-5 lg:col-span-1 lg:flex" : ""}`}
    >
      {plan.recommended && (
        <span className="absolute -top-3 right-4 rounded-sm bg-amber-500 text-white text-[11px] font-semibold uppercase px-2 py-1">
          Recommended
        </span>
      )}

      <div className="pt-6 flex flex-col gap-2">
        <h3 className="text-text leading-6.75 font-bold text-lg">
          {plan.name}
        </h3>
        <p className="text-sm leading-5.25 text-text-muted">
          {plan.description}
        </p>

        <div
          className={`pt-3 pb-4 flex flex-col gap-px ${
            isWide
              ? "md:flex md:flex-col md:justify-end md:items-end md:py-2 md:border-l md:border-border md:pl-5 lg:block lg:py-4 lg:border-l-0 lg:pl-0"
              : ""
          }`}
        >
          <p className="text-sm leading-5.25 text-text-muted flex gap-2 items-end">
            <span className="text-[30px] font-bold text-text">
              ${plan.monthlyPrice}
            </span>{" "}
            /mo
          </p>
          <p
            className={`text-[13px] leading-[19.5px] ${isSelected ? "text-primary font-medium" : "text-text-muted"}`}
          >
            {billingCycle === "yearly"
              ? `Billed annually ($${plan.yearlyPrice}/yr)`
              : "Billed monthly"}
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-5 border-t border-border">
          <div className="text-xs font-semibold leading-4.5 text-text-muted">
            INCLUDED FEATURES:
          </div>
          <ul
            className={`flex flex-col gap-2.5 ${
              isWide
                ? "border-t border-border pt-4 md:grid md:grid-cols-2 md:content-start md:border-t-0 md:pt-3 md:pb-0 lg:flex "
                : ""
            }`}
          >
            {plan.features.map((feature) => (
              <li key={feature} className="flex gap-2 text-sm text-text">
                <span className="text-green-500">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className={`mt-auto ${
          isWide
            ? "md:border-l md:border-border md:pl-5 md:pt-2 lg:border-l-0 lg:pl-0 lg:pt-0"
            : ""
        }`}
      >
        <button
          type="button"
          onClick={onSelect}
          aria-pressed={isSelected}
          className={`w-full rounded-default border py-2.5 px-4 font-semibold leading-5.25 text-sm ${
            isSelected
              ? "bg-primary border-primary text-white"
              : "bg-background border-primary text-primary"
          }`}
        >
          {isSelected ? "✓ Selected Plan" : `Select ${plan.name}`}
        </button>
      </div>
    </div>
  );
}
