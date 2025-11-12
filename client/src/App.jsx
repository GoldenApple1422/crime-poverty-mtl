import './App.css';
import ChartsSection from './components/data-charts/ChartsSection';
import MapSection from './components/Map/MapSection';
import Footer from './components/Footer/Footer';
import Header from './components/Header';
function App() {

  return (
    <>
      <Header/>
      <ChartsSection/>
      <MapSection/>
      <Footer/>
    </>
  );
}

export default App;
