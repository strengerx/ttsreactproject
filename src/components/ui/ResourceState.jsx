const ResourceState = ({ loading, error, retry, empty, children }) => {
    if (loading) return <p role="status" className="py-12 text-gray-600">Loading…</p>;
    if (error) return (
        <div role="alert" className="my-6 rounded-md border border-red-200 bg-white p-6">
            <p>{error.message}</p>
            <button type="button" onClick={retry} className="mt-4 rounded-md bg-purple-950 px-5 py-3 text-white">Try again</button>
        </div>
    );
    if (empty) return <p role="status" className="py-12 text-gray-600">No results found. Try another search or browse all products.</p>;
    return children;
};

export default ResourceState;
