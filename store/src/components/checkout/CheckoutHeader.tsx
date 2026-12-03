import { Link } from "react-router";

export type CheckoutStep = {
  id: string;
  label: string;
  status: "complete" | "current" | "upcoming";
  to?: string;
};

type CheckoutHeaderProps = {
  title: string;
  stepsLabel: string;
  steps: CheckoutStep[];
};

function CheckoutHeader({ title, stepsLabel, steps }: CheckoutHeaderProps) {
  return (
    <header>
      <h1 className="font-display text-[32px] font-bold uppercase leading-none text-black sm:text-[40px]">
        {title}
      </h1>
      <nav aria-label={stepsLabel} className="mt-5">
        <ol className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {steps.map((step, index) => (
            <li key={step.id} className="flex items-center gap-3">
              {index > 0 ? <span aria-hidden className="h-px w-6 bg-black/15 sm:w-10" /> : null}
              <StepItem step={step} index={index} />
            </li>
          ))}
        </ol>
      </nav>
    </header>
  );
}

function StepItem({ step, index }: { step: CheckoutStep; index: number }) {
  const number = index + 1;
  const content = (
    <>
      <span
        className={`flex size-7 items-center justify-center rounded-full text-xs font-medium ${
          step.status === "complete"
            ? "bg-black text-white"
            : step.status === "current"
              ? "border-2 border-black text-black"
              : "border border-black/20 text-black/40"
        }`}
      >
        {number}
      </span>
      <span className={step.status === "upcoming" ? "text-black/40" : "font-medium text-black"}>
        {step.label}
      </span>
    </>
  );

  if (step.to && step.status === "complete") {
    return (
      <Link to={step.to} className="flex items-center gap-2 text-sm">
        {content}
      </Link>
    );
  }

  return (
    <span className="flex items-center gap-2 text-sm" aria-current={step.status === "current" ? "step" : undefined}>
      {content}
    </span>
  );
}

export default CheckoutHeader;
