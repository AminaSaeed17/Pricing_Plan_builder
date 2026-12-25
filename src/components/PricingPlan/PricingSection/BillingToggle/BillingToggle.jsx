export default function BillingToggle({ billingCycle, setBillingCycle }) {
  const buttonClass = (value) =>
    `flex items-center gap-2 py-2 px-5 rounded-sm text-sm font-semibold ${
      billingCycle === value ? "bg-primary text-white" : "text-text-muted"
    }`;

  return (
    <div className="flex bg-background rounded-default p-1 w-fit border border-border">
      <button type="button" className={buttonClass("monthly")} onClick={() => setBillingCycle("monthly")}>
        Monthly
      </button>
      <button type="button" className={buttonClass("yearly")} onClick={() => setBillingCycle("yearly")}>
        Yearly
        <span className="text-xs font-bold text-primary bg-accent rounded-xs py-0.5 px-2">Save 17%</span>
      </button>
    </div>
  );
}
