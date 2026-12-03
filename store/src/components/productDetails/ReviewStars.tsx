import Star from "@/components/Star/Star";

type ReviewStarsProps = {
  rating: number;
  id: string;
};

function ReviewStars({ rating, id }: ReviewStarsProps) {
  const rounded = Math.round(Math.min(5, Math.max(0, rating)) * 2) / 2;

  return (
    <div className="flex items-center gap-[5px]" role="img" aria-label={`${rounded} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => {
        const value = rounded - index;
        const amount: 0 | 0.5 | 1 = value >= 1 ? 1 : value >= 0.5 ? 0.5 : 0;
        return <Star key={index} amount={amount} gradientId={`${id}-star-${index}`} />;
      })}
    </div>
  );
}

export default ReviewStars;
