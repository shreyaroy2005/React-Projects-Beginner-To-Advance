import { useEffect, useState } from "react";

function useFetchData(url) {
    const [data, setData] = useState([]);
    useEffect(() => {
        async function callAPI() {
            let datafatch = await fetch(url);
            let respons = await datafatch.json();
            setData(respons);
        }
        callAPI();
    }, []);
    return [data, setData];
}
export default useFetchData;
