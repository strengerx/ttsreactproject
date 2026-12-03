import { useEffect, useState } from "react"
import { getDummyProducts } from "../api/dummyProductApi";

const useDummyProductApi = () => {

    const [resource, setResource] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        const fetchResource = async () => {
            try {
                const data = await getDummyProducts({ signal: controller.signal });
                setResource(data);
            } catch (err) {
                console.log(err);
            }
        }

        fetchResource();
    }, [])

    return { resource }
}

export default useDummyProductApi