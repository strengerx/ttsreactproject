import { useEffect, useState } from "react";

// Callers memoize the loader: its identity identifies the current request.
const useApiResource = (loader) => {
    const [attempt, setAttempt] = useState(0);
    const [state, setState] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        const run = async () => {
            try {
                const data = await loader(controller.signal);
                if (!controller.signal.aborted) setState({ loader, attempt, data, error: null });
            } catch (error) {
                if (!controller.signal.aborted) setState({ loader, attempt, data: null, error });
            }
        };
        run();
        return () => controller.abort();
    }, [loader, attempt]);

    const current = state?.loader === loader && state?.attempt === attempt;
    return {
        data: current ? state.data : null,
        error: current ? state.error : null,
        loading: !current,
        retry: () => setAttempt(value => value + 1),
    };
};

export default useApiResource;
