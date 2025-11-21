import IncomeChartDescription from './IncomeChartDescription';
import { useEffect, useState } from 'react';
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

//Registering the chartjs components to use
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);
import fetchApi from '../../fetch_api';

export default function IncomeChart(){
  const [povertyData, setPovertyData] = useState([]);
  const [loading, setLoading] = useState(false);

  //Fetching for poverty by income
  useEffect(()=>{
    setLoading(true);
    fetchApi('api/poverty/income').
      then(data =>{
        setPovertyData(data);
        setLoading(false);
      }).
      catch(error => {
        console.error('Error: ', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading income poverty chart...</p>;

  // https://react-chartjs-2.js.org/examples/vertical-bar-chart
  // https://www.chartjs.org/docs/latest/charts/bar.html

  //Getting the neighbourhood and data
  const labels = povertyData.map(item => item.Quart);
  const underTheSFR = povertyData.map(item => 
    parseFloat(item['Population totale sous le SFR-ApI']?.Pourcentage || 0));
    

  const data = {
    labels,
    datasets: [
      {
        label: 'Population living under the low-income threshold (%)',
        data: underTheSFR,
        backgroundColor: 'rgba(49, 142, 108, 0.6)',
      },
    ]
  };
  const options = getOptions();

  return (
        
    <div>
      <IncomeChartDescription/>
      <section className="chartContainer">
        <Bar data={data} options={options} />
      </section>
    </div>
  );
}

//Getting the options
function getOptions(){
  return {
    //Sets the chart to be horizontal
    indexAxis: 'y',
    maintainAspectRatio: false,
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