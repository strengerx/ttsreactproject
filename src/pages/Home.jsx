import { Link } from "react-router-dom";
import Container from "../components/ui/Container";
import ProductGrid from "../components/ui/ProductGrid";
import ResourceState from "../components/ui/ResourceState";
import useProducts from "../hooks/useProducts";

const Home = () => {
    const { products, loading, error, retry } = useProducts();
    return (
        <Container className="py-10">
            <h1 className="mb-6 text-3xl font-bold">Discover your next favorite</h1>
            <ResourceState loading={loading} error={error} retry={retry} empty={!products.length}>
                <ProductGrid products={products} />
            </ResourceState>
            <Link to="/shop" className="mt-8 inline-block font-semibold text-purple-800 underline">Explore all products</Link>
        </Container>
    );
};

export default Home;
