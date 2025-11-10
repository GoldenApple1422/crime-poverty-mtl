import IncomeChartDescription from "./IncomeChartDescription";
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
export default function IncomeChart(){
    const [povertyData, setPovertyData] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(()=>{
        setLoading(true)
        fetchApi('api/poverty/income')
        .then(data =>{
            setPovertyData(data);
            console.log('Income', data);
            setLoading(false);
        })
        .catch(error => {
            console.log("Error: ", error);
            setLoading(false);
        })
    }, []);

    if (loading) return <p>Loading income poverty chart...</p>;

    // https://react-chartjs-2.js.org/examples/vertical-bar-chart
    // https://www.chartjs.org/docs/latest/charts/bar.html
    const labels = povertyData.map(item => item.Quart)
    const underTheSFR = povertyData.map(item => parseFloat(item["Population totale sous le SFR-ApI"]?.Pourcentage || 0));
    console.log('Data', povertyData);
    

    const data = {
        labels,
        datasets: [
            {
                label: 'Population under living under the low-income threshold (%)',
                data: underTheSFR,
                backgroundColor: 'rgba(49, 142, 108, 0.6)',
            },
        ]
    };
    const options = getOptions();

    return (
        
        <div style={{ width: '100%', height: '800px' }}>
            <IncomeChartDescription/>
            <Bar data={data} options={options} />
        </div>
    )
}

function getOptions(){
   return {
        indexAxis: 'y',
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                color: '#e7e1e1ff',
                text: 'Income Poverty Rate by Neighbourhood',
            },
        },
        scales: {
            x: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Percentage (%)',
                    color: '#e7e1e1ff',
                },
                ticks: {
                    color: '#e7e1e1ff',
                },
            },
            y: {
                categoryPercentage: 0.6,
                barPercentage: 0.7,
                ticks: {
                    color: '#e7e1e1ff',
                },
            },
        },
    };
}