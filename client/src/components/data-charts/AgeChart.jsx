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
import fetchApi from "../../fetch_api";
export default function AgeChart(){
    const [povertyData, setPovertyData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedNeighbourhood, setSelectedNeighbourhood] = useState("AllNeigbourhoods");

    useEffect(() => {
        if (selectedNeighbourhood === "default") return;

        setLoading(true);

        const endpoint =
            selectedNeighbourhood === "AllNeigbourhoods"
            ? "api/poverty/age"
            //encoding so the url isnt corrupted
            : `api/poverty/age/${encodeURIComponent(selectedNeighbourhood)}`;

        fetchApi(endpoint)
            .then((data) => {
                //Making it into an array since povertyData is an array
                const normalized = Array.isArray(data) ? data : [data];
                setPovertyData(normalized);
                console.log("Fetched for:", selectedNeighbourhood, normalized);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
                setLoading(false);
        });
    }, [selectedNeighbourhood]);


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
            <label for="neighbourhoods">Choose a Neighbourhood:</label>
                <select
                name="neighbourhoods"
                id="neighbourhoods"
                value={selectedNeighbourhood}
                onChange={(e) => setSelectedNeighbourhood(e.target.value)}
                >

                <option value="default">--Select A Neigbourhood--</option>
                <option value="AllNeigbourhoods">All Neigbourhoods</option>
                <option value="Anjou">Anjou</option>
                <option value="Outremont">Outremont</option>
                <option value="Pierrefonds-Roxboro">Pierrefonds-Roxboro</option>
                <option value="Rivière-des-Prairies-Pointe-aux-Trembles">Rivière-des-Prairies-Pointe-aux-Trembles</option>
                <option value="Rosemont-La Petite-Patrie">Rosemont-La Petite-Patrie</option>
                <option value="Saint-Laurent">Saint-Laurent</option>
                <option value="Saint-Léonard">Saint-Léonard</option>
                <option value="Verdun">Verdun</option>
                <option value="Ville-Marie">Ville-Marie</option>
                <option value="Villeray-Saint-Michel-Parc-Extension">Villeray-Saint-Michel-Parc-Extension</option>
                <option value="Côte-des-Neiges-Notre-Dame-de-Grâce">Côte-des-Neiges-Notre-Dame-de-Grâce</option>
                <option value="Lachine">Lachine</option>
                <option value="LaSalle">LaSalle</option>
                <option value="Le Plateau-Mont-Royal">Le Plateau-Mont-Royal</option>
                <option value="Le Sud-Ouest">Le Sud-Ouest</option>
                <option value="L'Île-Bizard–Sainte-Geneviève">L'Île-Bizard–Sainte-Geneviève</option>
                <option value="Mercier-Hochelaga-Maisonneuve">Mercier-Hochelaga-Maisonneuve</option>
                <option value="Montréal-Nord">Montréal-Nord</option>
                <option value="Ahuntsic-Cartierville">Ahuntsic-Cartierville</option>
                <option value="Agglomération de Montréal">Agglomération de Montréal</option>
                <option value="Ville de Montréal">Ville de Montréal</option>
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