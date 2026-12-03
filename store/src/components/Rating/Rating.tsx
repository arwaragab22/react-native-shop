import Star from "@/components/Star/Star";

type RatingProps = {
  rating: number;
  productId: string;
};

function Rating({ rating, productId }: RatingProps) {
  const rounded = Math.round(Math.min(5, Math.max(0, rating)) * 2) / 2;

  return (
    <div className="mt-2 flex items-center gap-[13px]">
      <div className="flex items-center gap-[5px]" role="img" aria-label={`${rounded} out of 5 stars`}>
        {Array.from({ length: 5 }, (_, index) => {
          const value = rounded - index;
          const amount: 0 | 0.5 | 1 = value >= 1 ? 1 : value >= 0.5 ? 0.5 : 0;
          return <Star key={index} amount={amount} gradientId={`${productId}-star-${index}`} />;
        })}
      </div>
      <p className="text-sm leading-[19px] text-black/60">
        <span className="text-black">{rounded.toFixed(1)}</span>
        /5
      </p>
    </div>
  );
}

export default Rating;
