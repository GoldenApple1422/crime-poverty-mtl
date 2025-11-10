import HouseholdChartDescription from "./HouseholdChartDescription";
import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);
import fetchApi from "../fetch_api";
export default function HouseholdChart(){
    const [povertyData, setPovertyData] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(()=>{
        setLoading(true)
        fetchApi('api/poverty/household')
        .then(data =>{
            setPovertyData(data);
            console.log("Poverty: ",data);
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
            <p>{povertyData.length}</p>
        </div>
    )
}