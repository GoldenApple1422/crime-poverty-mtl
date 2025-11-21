import CrimeGraphDescription from './CrimeGraphDescription';
import { useEffect, useState } from 'react';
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

import fetchApi from '../../fetch_api';
export default function HouseholdChart(){
  const [crimePerMonth, setCrimePerMonth] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCrimeType, setSelectedCrimeType] = useState('AllCrimes');

  useEffect(() => {
    if (selectedCrimeType === 'default') return;

    setLoading(true);

    const endpoint =
            selectedCrimeType === 'AllCrimes'
              ? 'api/crimes'
            //encoding so the url isnt corrupted
              : `api/crimes/${encodeURIComponent(selectedCrimeType)}`;

    fetchApi(endpoint).
      then(data => {
        //setting them all with 0 so that the months appear on the graph even 
        //if certain months dont have any crimes
        const crimeCountByMonth = {
          '2021-01': 0,
          '2021-02': 0,
          '2021-03': 0,
          '2021-04': 0,
          '2021-05': 0,
          '2021-06': 0,
          '2021-07': 0,
          '2021-08': 0,
          '2021-09': 0,
          '2021-10': 0,
          '2021-11': 0,
          '2021-12': 0,
        };

        data.forEach(crime => {
          const date = new Date(crime.DATE);
          if (!isNaN(date)) {
            //so that it always starts with 0
            //https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padStart
            const month = String(date.getUTCMonth() + 1).padStart(2, '0');
            const year = date.getUTCFullYear();
            const key = `${year}-${month}`;

            if (crimeCountByMonth[key] !== undefined) {
              crimeCountByMonth[key] += 1;
            }
          }
        });

        /* eslint-disable-next-line max-len */
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries
        const crimePerMonthArray = Object.entries(crimeCountByMonth).map(([month, count]) => ({
          month,
          count
        }));

        setCrimePerMonth(crimePerMonthArray);
        setLoading(false);
      }).
      catch(error => {
        console.error('Error: ', error);
        setLoading(false);
      });
  }, [selectedCrimeType]);

  if (loading) return <p>Loading Crime Chart...</p>;

  // https://www.chartjs.org/docs/latest/charts/line.html
  const labels = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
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
      }
    ]
  };
  const options = getOptions();

  return (
        
    <div>
      <CrimeGraphDescription/>
      {/* drop down menu to select specific neighborhood */}
      <label htmlFor="neighbourhoods">Choose Crime Type:</label>
      <select
        name="neighbourhoods"
        id="neighbourhoods"
        value={selectedCrimeType}
        onChange={(e) => setSelectedCrimeType(e.target.value)}
      >

        <option value="default">--Select A Crime Type--</option>
        <option value="AllCrimes">All Crimes</option>
        <option value="Infractions entrainant la mort">Infractions entrainant la mort</option>
        <option value="Vol de véhicule à moteur">Vol de véhicule à moteur</option>
        <option value="Méfait">Méfait</option>
      </select>
      <section className="chartContainer" >
        <Line data = {data} options = {options} />
      </section>
    </div>
  );
}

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
          text: 'Count',
          color: '#e7e1e1ff',
        },
        ticks: { color: '#e7e1e1ff',}
      },
    },
  };
}