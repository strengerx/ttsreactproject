import { Form, Link, Navigate, useSearchParams } from "react-router-dom";
import Container from "../components/ui/Container";
import ProductGrid from "../components/ui/ProductGrid";
import ResourceState from "../components/ui/ResourceState";
import useProducts from "../hooks/useProducts";

const ShopResults = ({ page, query, category, searchParams }) => {
    const { products, total, totalPages, page: actualPage, loading, error, retry } = useProducts(10, page, query, category);
    const pageUrl = (number) => {
        const params = new URLSearchParams(searchParams);
        params.set("page", String(number));
        return `/shop?${params}`;
    };
    if (!loading && !error && actualPage !== page) return <Navigate to={pageUrl(actualPage)} replace />;
    const firstPage = Math.max(1, Math.min(page - 2, totalPages - 4));
    const pages = Array.from({ length: Math.min(5, totalPages) }, (_, index) => firstPage + index);
    return (
        <>
            <ResourceState loading={loading} error={error} retry={retry} empty={!products.length}>
                <p role="status" className="mb-5 text-gray-600">{total} products{query ? ` matching “${query}”` : category ? ` in ${category.replaceAll("-", " ")}` : ""}</p>
                <ProductGrid products={products} />
            </ResourceState>
            {!loading && !error && totalPages > 1 && (
                <nav aria-label="Product pagination" className="mt-8 flex flex-wrap items-center gap-2">
                    {page > 1 ? <Link className="rounded border px-3 py-2" to={pageUrl(page - 1)}>Previous</Link>
                        : <span aria-disabled="true" className="px-3 py-2 text-gray-500">Previous</span>}
                    {pages.map(number => <Link key={number} to={pageUrl(number)} aria-current={number === page ? "page" : undefined}
                        aria-label={`Page ${number}`} className={`rounded border px-3 py-2 ${number === page ? "bg-purple-950 text-white" : "bg-white"}`}>{number}</Link>)}
                    {page < totalPages ? <Link className="rounded border px-3 py-2" to={pageUrl(page + 1)}>Next</Link>
                        : <span aria-disabled="true" className="px-3 py-2 text-gray-500">Next</span>}
                    <span className="text-sm text-gray-600">Page {page} of {totalPages}</span>
                </nav>
            )}
        </>
    );
};

const Shop = () => {
    const [searchParams] = useSearchParams();
    const rawPage = searchParams.get("page");
    const page = rawPage === null ? 1 : Number(rawPage);
    if (!Number.isSafeInteger(page) || page < 1 || (rawPage !== null && !/^\d+$/.test(rawPage))) {
        const params = new URLSearchParams(searchParams);
        params.set("page", "1");
        return <Navigate to={`/shop?${params}`} replace />;
    }
    const query = searchParams.get("q")?.trim() ?? "";
    const category = query ? "" : searchParams.get("category") ?? "";
    return (
        <Container className="py-10">
            <h1 className="mb-6 text-3xl font-bold">Shop products</h1>
            <Form action="/shop" method="get" role="search" className="mb-6 flex flex-wrap items-end gap-3">
                <div className="flex-1">
                    <label htmlFor="product-search" className="mb-2 block font-medium">Search products</label>
                    <input key={query} id="product-search" name="q" type="search" defaultValue={query} placeholder="Search by product name"
                        className="w-full rounded-md border border-gray-400 bg-white px-4 py-3" />
                </div>
                <button type="submit" className="rounded-md bg-purple-950 px-5 py-3 text-white">Search</button>
                {(query || category) && <Link to="/shop" className="px-2 py-3 text-purple-800 underline">Clear filters</Link>}
            </Form>
            <ShopResults page={page} query={query} category={category} searchParams={searchParams} />
        </Container>
    );
};

export default Shop;
