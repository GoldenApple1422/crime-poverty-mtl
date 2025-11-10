import CrimeGraphDescription from "./CrimeGraphDescription";
import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line  } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

import fetchApi from "../fetch_api";
export default function HouseholdChart(){
    const [crimePerMonth, setCrimePerMonth] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
    setLoading(true);
    fetchApi('api/crimes')
        .then(data => {
            const crimeCountByMonth = {};

            data.forEach(crime => {
                const date = new Date(crime.DATE);
                if (!isNaN(date)) {
                    const month = date.getMonth();
                    const year = date.getFullYear();
                    const key = `${year}-${month + 1}`;

                    if (!crimeCountByMonth[key]) {
                        crimeCountByMonth[key] = 0;
                    }
                    crimeCountByMonth[key] += 1;
                }
            });

            // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries
            const crimePerMonthArray = Object.entries(crimeCountByMonth).map(([month, count]) => ({
                month,
                count
            }));

            setCrimePerMonth(crimePerMonthArray);
            console.log("Crime per month:", crimePerMonthArray);
            setLoading(false);
        })
        .catch(error => {
            console.log("Error: ", error);
            setLoading(false);
        });
}, []);

    if (loading) return <p>Loading household poverty chart...</p>;

    // https://www.chartjs.org/docs/latest/charts/line.html
    const labels = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    const data = {
        labels: labels,
        datasets: [
            {
                label: 'Crimes in Montreal in 2021',
                data: crimePerMonth.map(item => item.count),
                fill: false,
                borderColor: 'rgb(75, 192, 192)',
                tension: 0.1,
                backgroundColor: 'rgba(123, 146, 161, 0.6)',
            }]
    };
    const options = getOptions();

    return (
        
        <div>
            <CrimeGraphDescription/>
            <Line data = {data} options = {options} />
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
            text: 'Crimes in Montreal',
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