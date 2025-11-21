import './App.css';
import ChartsSection from './components/data-charts/ChartsSection';
import MapSection from './components/Map/MapSection';
import Footer from './components/Footer/Footer';
import Header from './components/Header';
import Analysis from './components/Analysis';
import FadeOnScroll from './components/FadeOnScroll';
function App() {

  return (
    <main className="main">
      <FadeOnScroll>
        <Header/>
      </FadeOnScroll>
      <FadeOnScroll>
        <ChartsSection/>
      </FadeOnScroll>
      <FadeOnScroll>
        <MapSection/>
      </FadeOnScroll>
      <FadeOnScroll>
        <Analysis/>
      </FadeOnScroll>
      <FadeOnScroll>
        <Footer/>
      </FadeOnScroll>
    </main>
  );
}

export default App;
