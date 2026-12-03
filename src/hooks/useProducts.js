import { useCallback } from "react";
import { getDummyProducts } from "../api/dummyProductApi";
import useApiResource from "./useApiResource";

const useProducts = (limit = 10, page = 1, query = "", category = "") => {
    const loader = useCallback(signal => getDummyProducts({ signal, limit, page, query, category }),
        [limit, page, query, category]);
    const { data, ...status } = useApiResource(loader);
    return {
        ...status,
        products: data?.products ?? [],
        total: data?.total ?? 0,
        page: data?.page,
        totalPages: data ? Math.ceil(data.total / limit) : 0,
    };
};

export default useProducts;
