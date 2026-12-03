import { Link } from "react-router-dom";

const ProductGrid = ({ products }) => (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {products.map(product => (
            <Link to={`/shop/${product.id}`} key={product.id}
                className="rounded-md border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-purple-700">
                <img src={product.thumbnail} alt="" loading="lazy" width="240" height="240" className="aspect-square w-full object-contain" />
                <h2 className="mt-3 font-semibold">{product.title}</h2>
                <p className="mt-2 text-purple-800">${product.price.toFixed(2)}</p>
            </Link>
        ))}
    </div>
);

export default ProductGrid;
