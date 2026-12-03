type ProductStatusProps = {
  title: string;
  message: string;
};

function ProductStatus({ title, message }: ProductStatusProps) {
  return (
    <div className="mx-auto w-full max-w-[1240px] px-4 py-16 xl:px-0">
      <h1 className="text-2xl font-bold text-black">{title}</h1>
      <p className="mt-3 text-base text-black/60">{message}</p>
    </div>
  );
}

export default ProductStatus;
