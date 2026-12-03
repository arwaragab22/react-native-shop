function Star({
  amount,
  gradientId,
  size = 19,
}: {
  amount: 0 | 0.5 | 1;
  gradientId: string;
  size?: number;
}) {
  const fill =
    amount === 1 ? "#FFC633" : amount === 0 ? "rgba(0,0,0,0.1)" : `url(#${gradientId})`;

  return (
    <svg width={size} height={size} viewBox="0 0 19 19" aria-hidden>
      {amount === 0.5 ? (
        <defs>
          <linearGradient id={gradientId}>
            <stop offset="50%" stopColor="#FFC633" />
            <stop offset="50%" stopColor="rgba(0,0,0,0.1)" />
          </linearGradient>
        </defs>
      ) : null}
      <path
        fill={fill}
        d="M9.5 1.3l2.16 4.55 5.02.73-3.63 3.54.86 5.01L9.5 12.77 5.09 15.13l.86-5.01L2.32 6.58l5.02-.73L9.5 1.3z"
      />
    </svg>
  );
}

export default Star;
