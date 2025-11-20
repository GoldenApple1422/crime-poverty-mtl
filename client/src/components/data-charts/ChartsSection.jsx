import HouseholdChart from './HouseholdChart.jsx';
import AgeChart from './AgeChart.jsx';
import IncomeChart from './IncomeChart.jsx';
import CrimeGraph from './CrimeGraph.jsx';
import {useState} from 'react';
import './chart-style.css';
export default function ChartsSection(){
  const [currentPovChartIdx, setPovChartIdx] = useState(0);
  const povCharts = [
    {
      name: 'By Household',
      chart: <HouseholdChart/>
    },
    {
      name: 'By Age',
      chart: <AgeChart/>
    }, 
    {
      name: 'By Incomes',
      chart: <IncomeChart/>
    }
  ];
  return (
    <div id = "chart-section" className="oswald-font">
            
      <div style={{ display: 'flex' }}>
        {povCharts.map((chart, index)=>
          <button key={index} onClick={() => setPovChartIdx(index)}>
            {chart.name}
          </button>
        )}
      </div>
      <div className="current-chart">{povCharts[currentPovChartIdx].chart}</div>
      <div className="current-chart"><CrimeGraph/></div>
    </div>
  );
}