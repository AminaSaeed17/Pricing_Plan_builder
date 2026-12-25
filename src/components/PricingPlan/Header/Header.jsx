export default function Header() {
  return (
    <div className="lg:w-[93.333%]  flex flex-col gap-1">
      <div className="text-primary leading-4.5 md:leading-5 text-xs md:text-sm font-semibold">RAFIQ SAAS</div>

      <h1 className="text-text leading-7.5 md:leading-9.5 lg:leading-10 text-xl md:text-[28px] lg:text-2xl  font-bold">Choose your plan</h1>

      <p className="text-text-muted pt-0.5 md:pt-0 leading-[19.25px] lg:leading-6 md:leading-[22.5px] text-sm md:text-[15px] lg:text-base">
        Compare plans, select add-ons, and review your yearly subscription.
      </p>
    </div>
  );
}
