import HouseholdChart from './HouseholdChart.jsx'
import AgeChart from './AgeChart.jsx';
import IncomeChart from './IncomeChart.jsx'
export default function ChartsSection(){
    return (
        <div>
            <HouseholdChart/>
            <AgeChart/>
            <IncomeChart/>
        </div>
    )
}