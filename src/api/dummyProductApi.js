export const BASE_URL = "https://dummyjson.com/products";

export const fetchJson = async (url, signal) => {
    const response = await fetch(url, { signal });
    if (!response.ok) {
        const error = new Error(response.status === 404
            ? "This item is unavailable."
            : "We couldn't load this content. Please try again.");
        error.status = response.status;
        throw error;
    }
    return response.json();
};

export const getDummyProducts = async ({ signal, limit = 10, page = 1, query = "", category = "" }) => {
    const endpoint = query ? `${BASE_URL}/search` : category
        ? `${BASE_URL}/category/${encodeURIComponent(category)}` : BASE_URL;
    const params = new URLSearchParams({ limit: String(limit), skip: "0" });
    if (query) params.set("q", query);

    // Check the total first so untrusted page values never become API offsets.
    const first = await fetchJson(`${endpoint}?${params}`, signal);
    const totalPages = Math.max(1, Math.ceil(first.total / limit));
    const actualPage = Number.isSafeInteger(page) && page > 0 ? Math.min(page, totalPages) : 1;
    if (actualPage === 1) return { ...first, page: 1 };
    params.set("skip", String((actualPage - 1) * limit));
    const result = await fetchJson(`${endpoint}?${params}`, signal);
    return { ...result, page: actualPage };
};
