export default function OrdersSkeleton() {
  return (
    <div className="mt-6 flex flex-col gap-5" aria-hidden>
      {Array.from({ length: 2 }, (_, index) => (
        <div key={index} className="h-[280px] animate-pulse rounded-[20px] bg-[#F0F0F0] sm:h-[320px]" />
      ))}
    </div>
  );
}
