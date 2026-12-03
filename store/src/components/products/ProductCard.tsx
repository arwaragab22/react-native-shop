import type { Product } from "@/store/Types";
import { formatPrice } from "@/lib/format";
import { hasValidDiscount, sellingPrice } from "@/lib/sellingPrice";
import Rating from "@/components/Rating/Rating";
import AppImage from "@/components/ui/AppImage";
import { Link } from "react-router";

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  const currentPrice = sellingPrice(product) ?? product.price;
  const onSale = hasValidDiscount(product) && product.discountPrice !== product.price;

  return (
    <article className="w-full max-w-[295px]">
      <Link to={`/productdetails/${product.name}/${product.id}`}>
        <div className="aspect-[295/298] w-full overflow-hidden rounded-[20px] bg-[#F0F0F0]">
        <AppImage
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>

      <h3 className="mt-4 text-xl font-bold leading-[27px] text-black">
        {product.name}
      </h3></Link>

      <Rating rating={product.rating} productId={product.id} />

      <div className="mt-2 flex flex-wrap items-center gap-2.5">
        <p className="text-2xl font-bold leading-8 text-black">
          {formatPrice(currentPrice)}
        </p>
        {onSale ? (
          <>
            <p className="text-2xl font-bold leading-8 text-black/40 line-through">
              {formatPrice(product.price)}
            </p>
            {product.discountPercentage != null ? (
              <span className="rounded-full bg-[#FF3333]/10 px-3.5 py-1.5 text-xs font-medium leading-none text-[#FF3333]">
                -{product.discountPercentage}%
              </span>
            ) : null}
          </>
        ) : null}
      </div>
    </article>
  );
}

export default ProductCard;
