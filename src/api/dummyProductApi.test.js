import assert from "node:assert/strict";
import { afterEach, mock, test } from "node:test";
import { fetchJson, getDummyProducts } from "./dummyProductApi.js";

afterEach(() => mock.restoreAll());

const mockProducts = (total = 25) => {
    const calls = [];
    mock.method(globalThis, "fetch", async (url, options) => {
        const parsed = new URL(url);
        calls.push({ url: parsed, signal: options.signal });
        const skip = Number(parsed.searchParams.get("skip"));
        return { ok: true, json: async () => ({ products: skip < total ? [{ id: skip + 1 }] : [], total, skip, limit: 10 }) };
    });
    return calls;
};

test("first page uses a single request and forwards cancellation", async () => {
    const calls = mockProducts();
    const signal = new AbortController().signal;
    const result = await getDummyProducts({ signal });
    assert.equal(result.page, 1);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].signal, signal);
});

test("large page numbers clamp before an offset is sent", async () => {
    const calls = mockProducts();
    const result = await getDummyProducts({ page: Number.MAX_SAFE_INTEGER });
    assert.equal(result.page, 3);
    assert.deepEqual(calls.map(call => call.url.searchParams.get("skip")), ["0", "20"]);
});

test("invalid page numbers fall back to page one", async () => {
    const calls = mockProducts();
    for (const page of [0, -1, 1.5, Infinity, NaN, Number.MAX_SAFE_INTEGER + 1]) {
        assert.equal((await getDummyProducts({ page })).page, 1);
    }
    assert.ok(calls.every(call => call.url.searchParams.get("skip") === "0"));
});

test("empty results stay on page one without a second request", async () => {
    const calls = mockProducts(0);
    const result = await getDummyProducts({ page: 40 });
    assert.equal(result.page, 1);
    assert.deepEqual(result.products, []);
    assert.equal(calls.length, 1);
});

test("search terms survive pagination and are encoded safely", async () => {
    const calls = mockProducts();
    await getDummyProducts({ page: 2, query: "phone & case" });
    assert.ok(calls.every(call => call.url.pathname === "/products/search" && call.url.searchParams.get("q") === "phone & case"));
    assert.equal(calls[1].url.searchParams.get("skip"), "10");
});

test("category requests use the category endpoint", async () => {
    const calls = mockProducts();
    await getDummyProducts({ category: "beauty", page: 2 });
    assert.ok(calls.every(call => call.url.pathname === "/products/category/beauty"));
});

test("HTTP errors distinguish missing products from server failures", async () => {
    const fetch = mock.method(globalThis, "fetch", async () => ({ ok: false, status: 404 }));
    await assert.rejects(fetchJson("https://dummyjson.com/products/99999"), { status: 404 });
    fetch.mock.mockImplementation(async () => ({ ok: false, status: 503 }));
    await assert.rejects(fetchJson("https://dummyjson.com/products"), { status: 503 });
});
