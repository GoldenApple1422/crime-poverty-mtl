import FadeOnScroll from '../FadeOnScroll';
import {useState, lazy, Suspense} from 'react';

const HouseholdChart = lazy(() => import('./HouseholdChart.jsx'));
const AgeChart = lazy(() => import('./AgeChart.jsx'));
const IncomeChart = lazy(() => import('./IncomeChart.jsx'));
const CrimeGraph = lazy(() => import('./CrimeGraph.jsx'));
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
      <div className="current-chart">
        <Suspense fallback={<div className="loading-message-container">Loading...</div>}>
          <FadeOnScroll>
            {povCharts[currentPovChartIdx].chart}
          </FadeOnScroll>
        </Suspense>
        
      </div>
      <div className="current-chart">
        <Suspense fallback={<div className="loading-message-container">Loading...</div>}>
          <FadeOnScroll>
            <CrimeGraph/>
          </FadeOnScroll>
        </Suspense>
        
      </div>
    </div>
  );
}