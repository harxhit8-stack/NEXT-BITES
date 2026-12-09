import Image from "next/image";
import Link from "next/link";
type Product = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  price: number;
  image: string;
  inStock: boolean;
};

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-media">
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={400}
          priority={priority}
          className="card-image"
        />
      </div>

      <div className="card-top">
        <span className="category">{product.category}</span>
        <span className={product.inStock ? "status in-stock" : "status out-of-stock"}>
          {product.inStock ? "In stock" : "Sold out"}
        </span>
      </div>

      <h2 className="card-title">{product.name}</h2>
      <p className="card-tagline">{product.tagline}</p>

      <div className="card-footer">
        <span className="price">${product.price}</span>
        <span className="view-link">View details &rarr;</span>
      </div>
    </Link>
  );
}