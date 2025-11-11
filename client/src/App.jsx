import './App.css';
import CrimePreview from './CrimePreview';
import Header from './components/Header';
import ChartsSection from './data-charts/ChartsSection';
function App() {

  return (
    <>
      <Header/>
      <CrimePreview/>
      <ChartsSection/>
    </>
  );
}

export default App;
