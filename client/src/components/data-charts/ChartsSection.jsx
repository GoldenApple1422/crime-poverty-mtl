import FadeOnScroll from '../FadeOnScroll';
import {useState, lazy, Suspense} from 'react';

// Lazy loading our chart components
const HouseholdChart = lazy(() => import('./HouseholdChart.jsx'));
const AgeChart = lazy(() => import('./AgeChart.jsx'));
const IncomeChart = lazy(() => import('./IncomeChart.jsx'));
const CrimeGraph = lazy(() => import('./CrimeGraph.jsx'));

import './chart-style.css';


export default function ChartsSection(){
  //Handling switching the chart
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
    <div id = "chart-section">
            
      <div style={{ display: 'flex' }}>
        {povCharts.map((chart, index)=>
        // Sets chart buttons according to list index
          <button key={index} onClick={() => setPovChartIdx(index)}>
            {chart.name}
          </button>
        )}
      </div>

      {/* Lazy load the chart components and set current poverty chart by index*/}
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