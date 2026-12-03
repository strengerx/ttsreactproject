import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { BASE_URL, fetchJson } from "../api/dummyProductApi";
import useApiResource from "../hooks/useApiResource";
import Container from "../components/ui/Container";
import ResourceState from "../components/ui/ResourceState";

const ProductDetails = ({ id }) => {
    const loader = useCallback(signal => fetchJson(`${BASE_URL}/${id}`, signal), [id]);
    const { data: product, loading, error, retry } = useApiResource(loader);
    if (error?.status === 404) return <h1 className="py-12 text-2xl font-semibold">Product unavailable. It may have been removed.</h1>;
    return (
        <ResourceState loading={loading} error={error} retry={retry}>
            {product && <article className="grid gap-10 md:grid-cols-2">
                <div className="grid grid-cols-2 gap-4">
                    {(product.images?.length ? product.images : [product.thumbnail]).map((image, index) => (
                        <img key={image} src={image} alt={`${product.title} — image ${index + 1}`} loading={index ? "lazy" : "eager"}
                            className={`aspect-square w-full rounded-md bg-white object-contain ${index === 0 ? "col-span-2" : ""}`} />
                    ))}
                </div>
                <div>
                    <p className="mb-3 text-sm uppercase tracking-wider text-purple-800">{product.brand || product.category}</p>
                    <h1 className="text-3xl font-bold">{product.title}</h1>
                    <p className="my-6 text-2xl font-semibold">${product.price.toFixed(2)} <span className="text-sm font-normal">USD</span></p>
                    <p className="leading-8 text-gray-700">{product.description}</p>
                    <p role="status" className="mt-6 font-semibold">{product.stock > 0 ? `${product.availabilityStatus || "In stock"} · ${product.stock} available` : "Currently unavailable — out of stock"}</p>
                </div>
            </article>}
        </ResourceState>
    );
};

const Product = () => {
    const { id } = useParams();
    const validId = /^\d+$/.test(id) && Number.isSafeInteger(Number(id)) && Number(id) > 0;
    return (
        <Container className="py-10">
            <Link to="/shop" className="mb-8 inline-block text-purple-800 underline">Back to shop</Link>
            {validId ? <ProductDetails id={id} /> : <h1 className="text-2xl font-semibold">Product unavailable. Check the product link.</h1>}
        </Container>
    );
};

export default Product;
