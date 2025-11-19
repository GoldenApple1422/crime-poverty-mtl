import './App.css';
import ChartsSection from './components/data-charts/ChartsSection';
import MapSection from './components/Map/MapSection';
import Footer from './components/Footer/Footer';
import Header from './components/Header';
import Analysis from './components/Analysis';
function App() {

  return (
    <main className="main">
      <Header/>
      <ChartsSection/>
      <MapSection/>
      <Analysis/>
      <Footer/>
    </main>
  );
}

export default App;
