import HouseholdChartDescription from './HouseholdChartDescription';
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

//Sets ChartJs components to use
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);
import fetchApi from '../../fetch_api';

export default function HouseholdChart(){
  const [povertyData, setPovertyData] = useState([]);
  const [loading, setLoading] = useState(false);

  //Fetching for household poverty
  useEffect(()=>{
    setLoading(true);
    fetchApi('api/poverty/household').
      then(data =>{
        setPovertyData(data);
        setLoading(false);
      }).
      catch(error => {
        console.error('Error: ', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading household poverty chart...</p>;

  // https://react-chartjs-2.js.org/examples/vertical-bar-chart
  // https://www.chartjs.org/docs/latest/charts/bar.html

  //Gettings the neighbourhoods (eg. anjou, outremont, ...) and the relevant percentage
  const labels = povertyData.map(item => item.Quart);
  const totalHouseholds = povertyData.map(item => 
    parseFloat(item['Ensemble des ménages en situation de pauvreté selon la MPC (MT)']?.
      Pourcentage || 0));
  const rentingHouseholds = povertyData.map(item => 
    parseFloat(item['Ménages locataires en situation de pauvreté selon la MPC (ML)']?.
      Pourcentage || 0));
  const childrenHouseholds = povertyData.map(item => 
    parseFloat(item['Ménages avec enfants en situation de pauvreté selon la MPC (ME)']?.
      Pourcentage || 0));

  // Sets the chart data to show, with labels    
  const data = {
    labels,
    datasets: [
      {
        label: 'By All Households (%)',
        data: totalHouseholds,
        backgroundColor: 'rgba(123, 146, 161, 0.6)',
      },
      {
        label: 'By Renting Households (%)',
        data: rentingHouseholds,
        backgroundColor: 'rgba(60, 102, 104, 0.6)',
      },
      {
        label: 'By Households With Children (%)',
        data: childrenHouseholds,
        backgroundColor: 'rgba(84, 221, 166, 0.6)',
      }
    ]
  };
  const options = getOptions();

  return (
    // Returns the bar chart 
    <div>
      <HouseholdChartDescription/>
      <section className="chartContainer">
        <Bar data = {data} options = {options} />
      </section>
    </div>
  );
}

//Return chart options for styling
function getOptions(){
  return {
    responsive: true,
    maintainAspectRatio: false,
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