import HouseholdChartDescription from "./HouseholdChartDescription"
import { useEffect, useState } from "react"
import fetchApi from "../fetch_api";
export default function HouseholdChart(){
    const [povertyData, setPovertyData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        fetchApi('api/household')
        .then(data =>{
            setPovertyData(data);
            setLoading(false);
        })
        .catch(error => {
            console.log("Error: ", error);
            setLoading(false);
        })
    }, []);

    if (loading) return <p>Loading household poverty chart...</p>;
    return (
        
        <div>
            <HouseholdChartDescription/>
        </div>
    )
}