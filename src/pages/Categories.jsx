import { useCallback } from "react";
import { Link } from "react-router-dom";
import { BASE_URL, fetchJson } from "../api/dummyProductApi";
import useApiResource from "../hooks/useApiResource";
import Container from "../components/ui/Container";
import ResourceState from "../components/ui/ResourceState";

const Categories = () => {
    const loader = useCallback(signal => fetchJson(`${BASE_URL}/categories`, signal), []);
    const { data: categories, loading, error, retry } = useApiResource(loader);
    return (
        <Container className="py-10">
            <h1 className="mb-6 text-3xl font-bold">Browse categories</h1>
            <ResourceState loading={loading} error={error} retry={retry} empty={!categories?.length}>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {categories?.map(category => <Link key={category.slug} to={`/shop?category=${encodeURIComponent(category.slug)}`}
                        className="rounded-md border border-gray-200 bg-white p-6 font-semibold text-purple-900 hover:shadow-md">{category.name}</Link>)}
                </div>
            </ResourceState>
        </Container>
    );
};

export default Categories;
