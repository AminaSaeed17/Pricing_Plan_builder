export default function Addons({ addon, billingCycle, isSelected, onToggle }) {
  const isMonthly = billingCycle === "monthly";
  const price = isMonthly ? addon.monthlyPrice : addon.yearlyPrice;

  return (
    <label
      htmlFor={addon.id}
      className={`flex gap-3 p-4 border rounded-default shadow-xs cursor-pointer ${
        isSelected ? "bg-accent border-primary" : "bg-background border-border"
      }`}
    >
      <input
        id={addon.id}
        type="checkbox"
        checked={isSelected}
        onChange={onToggle}
        className="w-5 h-5 shrink-0 accent-primary"
      />
      <div className="w-full flex flex-col gap-1">
        <div className="flex justify-between gap-3">
          <h4 className="font-semibold text-[15px] text-text">{addon.name}</h4>
          <div className="text-xs text-text-muted whitespace-nowrap">
            <span className="font-bold text-sm text-primary">${price}</span>/{isMonthly ? "mo" : "yr"}
          </div>
        </div>
        <p className="select-none text-[13px] text-text-muted">{addon.description}</p>
      </div>
    </label>
  );
}
