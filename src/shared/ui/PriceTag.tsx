import clsx from "clsx";
import { discountPercent, formatPrice } from "@/shared/lib/money";
import { Badge } from "@/shared/ui/Badge";

type PriceTagSize = "sm" | "lg";

type PriceTagProps = {
  priceCents: number;
  compareAtPriceCents: number | null;
  size?: PriceTagSize;
};

const SIZE_CLASSES: Record<PriceTagSize, string> = {
  sm: "text-base",
  lg: "text-3xl",
};

// The price. With a discount: the old price struck through, the real price and a "Save N%" badge.
export function PriceTag({ priceCents, compareAtPriceCents, size = "sm" }: PriceTagProps) {
  const price = formatPrice(priceCents, "usd");
  const percent = discountPercent(priceCents, compareAtPriceCents);
  const priceClasses = clsx("font-semibold text-text-strong", SIZE_CLASSES[size]);

  if (percent === null || compareAtPriceCents === null) {
    return <span className={priceClasses}>{price}</span>;
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <del className="text-text-muted line-through">
        <span className="sr-only">Was </span>
        {formatPrice(compareAtPriceCents, "usd")}
      </del>
      <ins className={clsx("no-underline", priceClasses)}>
        <span className="sr-only">Now </span>
        {price}
      </ins>
      <Badge tone="success">Save {percent}%</Badge>
    </span>
  );
}
