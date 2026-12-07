import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import type { Product } from "@/types/modules";
import { ProductCard } from "../ProductCard/ProductCard";
import styles from "./ProductCarousel.module.css";
import { useCarousel } from "@/hooks/useCarousel";

interface ProductCarouselProps {
	products: Product[];
}

export const ProductCarousel = ({ products }: ProductCarouselProps) => {
	const { trackRef, index, count, scrollTo } = useCarousel<HTMLUListElement>();
	const hasControls = count > 1;

	return (
		<div className={styles.carousel}>
			<div className={styles.viewport}>
				{hasControls && (
					<button
						type="button"
						className={`${styles.arrow} ${styles.previous}`}
						onClick={() => scrollTo(index - 1)}
						disabled={index === 0}
						aria-label="Previous products"
					>
						<CaretLeftIcon aria-hidden="true" />
					</button>
				)}
				<ul ref={trackRef} className={styles.track} role="list" aria-label="Products" tabIndex={0}>
					{products.map((product, position) => (
						<li key={position} className={styles.item}>
							<ProductCard product={product} />
						</li>
					))}
				</ul>
				{hasControls && (
					<button
						type="button"
						className={`${styles.arrow} ${styles.next}`}
						onClick={() => scrollTo(index + 1)}
						disabled={index === count - 1}
						aria-label="Next products"
					>
						<CaretRightIcon aria-hidden="true" />
					</button>
				)}
			</div>
			{hasControls && (
				<div className={styles.dots} role="group" aria-label="Carousel position">
					{Array.from({ length: count }, (_, dot) => (
						<button
							key={dot}
							type="button"
							className={styles.dot}
							onClick={() => scrollTo(dot)}
							aria-label={`Position ${dot + 1} of ${count}`}
							aria-current={dot === index ? "true" : undefined}
						/>
					))}
				</div>
			)}
		</div>
	);
};
