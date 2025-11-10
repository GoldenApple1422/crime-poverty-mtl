import AgeChartDescription from "./AgeChartDescription";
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
export default function AgeChart(){
    const [povertyData, setPovertyData] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(()=>{
        setLoading(true)
        fetchApi('api/poverty/age')
        .then(data =>{
            setPovertyData(data);
            console.log("Age: ",data);
            setLoading(false);
        })
        .catch(error => {
            console.log("Error: ", error);
            setLoading(false);
        })
    }, []);

    if (loading) return <p>Loading age poverty chart...</p>;

    // https://react-chartjs-2.js.org/examples/vertical-bar-chart
    const labels = povertyData.map(item => item.Quart)
    const totalPopulation = povertyData.map(item => parseFloat(item["MPC population totale"]?.Pourcentage || 0));
    const tennagers = povertyData.map(item => parseFloat(item["MPC 12 à 18 ans"]?.Pourcentage || 0));
    const youngAdults = povertyData.map(item => parseFloat(item["MPC 18 à 24 ans"]?.Pourcentage || 0));
    const adults = povertyData.map(item => parseFloat(item["MPC 24 à 44 ans"]?.Pourcentage || 0));
    const middleAgedAdults = povertyData.map(item => parseFloat(item["MPC 45 à 64 ans"]?.Pourcentage || 0));
    const senior65to84 = povertyData.map(item => parseFloat(item["MPC 65 à 84 ans"]?.Pourcentage || 0));
    const senior85Plus = povertyData.map(item => parseFloat(item["MPC 85 ans et plus"]?.Pourcentage || 0));
    const data = {
        labels,
        datasets: [
            {
                label: 'By Total Population (%)',
                data: totalPopulation,
                backgroundColor: 'rgba(123, 146, 161, 0.6)',
            },
            {
                label: 'By Teenagers (%)',
                data: tennagers,
                backgroundColor: 'rgba(60, 102, 104, 0.6)',
            },
            {
                label: 'By Young Adults (%)',
                data: youngAdults,
                backgroundColor: 'rgba(84, 221, 166, 0.6)',
            },
            {
                label: 'By Adults (%)',
                data: adults,
                backgroundColor: 'rgba(84, 221, 166, 0.6)',
            },
            {
                label: 'By Middle Aged Adults (%)',
                data: middleAgedAdults,
                backgroundColor: 'rgba(84, 221, 166, 0.6)',
            },
            {
                label: 'By Seniors from 65 to 84 Years old (%)',
                data: senior65to84,
                backgroundColor: 'rgba(84, 221, 166, 0.6)',
            },
            {
                label: 'By Seniors 85+ years old (%)',
                data: senior85Plus,
                backgroundColor: 'rgba(84, 221, 166, 0.6)',
            }
        ]
    };
    const options = getOptions();

    return (
        
        <div>
            <AgeChartDescription/>
            <label for="neighbourhoods">Choose A Neighbourhood:</label>
            <select name="neighbourhoods" id="neighbourhoods">
                <option value="apple">Apple</option>
                <option value="banana">Banana</option>
                <option value="orange">Orange</option>
                <option value="grape">Grape</option>
            </select>
            <Bar data = {data} options = {options} />
        </div>
    )
}

function getOptions(){
    return {
        responsive: true,
        plugins: {
            legend: {
            position: 'top',
            },
            title: {
            display: true,
            color: '#e7e1e1ff',
            text: 'Poverty Rate by Neighbourhood',
            },
        },
        scales: {
            x: {
            categoryPercentage: 0.6,
            barPercentage: 0.7,
            ticks: {color: '#e7e1e1ff', },
            },
            y: {
            beginAtZero: true,
            title: {
                display: true,
                text: 'Percentage (%)',
                color: '#e7e1e1ff',
            },
            ticks: { color: '#e7e1e1ff',}
            },
        },
        };
}