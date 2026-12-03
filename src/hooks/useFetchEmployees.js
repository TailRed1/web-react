import {
    useEffect,
    useState,
} from "react";


export function useFetchEmployees(url) {
    const [data, setData] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState(null);


    useEffect(() => {
        const controller =
            new AbortController();


        async function loadData() {
            try {
                setLoading(true);
                setError(null);

                const response =
                    await fetch(url, {
                        signal:
                            controller.signal,
                    });


                if (!response.ok) {
                    throw new Error(
                        `HTTP error: ${response.status}`
                    );
                }


                const contentType =
                    response.headers.get(
                        "content-type"
                    );


                if (
                    !contentType ||
                    !contentType.includes(
                        "application/json"
                    )
                ) {
                    throw new Error(
                        "Відповідь не є JSON"
                    );
                }


                const json =
                    await response.json();

                setData(json);

            } catch (err) {

                if (
                    err.name !==
                    "AbortError"
                ) {
                    setError(err);
                }

            } finally {
                setLoading(false);
            }
        }


        loadData();


        return () => {
            controller.abort();
        };

    }, [url]);


    return {
        data,
        loading,
        error,
    };
}