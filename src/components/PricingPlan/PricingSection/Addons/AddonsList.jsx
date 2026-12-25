import { useState } from "react";
import Addons from "./Addons";

const PAGE_SIZE = 6;

export default function AddonsList({ addons, billingCycle, selectedIds, onToggle }) {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(addons.length / PAGE_SIZE); // 10 / 6 = صفحتين
  const start = (page - 1) * PAGE_SIZE; // صفحة 1 → 0 ، صفحة 2 → 6
  const visibleAddons = addons.slice(start, start + PAGE_SIZE);

  const buttonClass =
    "py-1.5 px-3 rounded-sm border border-border text-sm disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <section className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold text-text">Available Add-ons</h2>
        <div className="text-[13px] text-text-muted">{selectedIds.length} selected</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {visibleAddons.map((addon) => (
          <Addons
            key={addon.id}
            addon={addon}
            billingCycle={billingCycle}
            isSelected={selectedIds.includes(addon.id)}
            onToggle={() => onToggle(addon.id)}
          />
        ))}
      </div>

      <nav aria-label="Add-ons pages" className="flex justify-center items-center gap-2">
        <button type="button" className={`${buttonClass} text-text`} disabled={page === 1}
          onClick={() => setPage(page - 1)}>
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
          <button
            key={number}
            type="button"
            aria-current={page === number ? "page" : undefined}
            className={`${buttonClass} ${page === number ? "bg-primary text-white" : "text-text"}`}
            onClick={() => setPage(number)}
          >
            {number}
          </button>
        ))}

        <button type="button" className={`${buttonClass} text-text`} disabled={page === totalPages}
          onClick={() => setPage(page + 1)}>
          Next
        </button>
      </nav>
    </section>
  );
}
