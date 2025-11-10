import { useEffect, useState } from 'react';
import MapSection from './components/Map/MapSection';

/**
 * CrimePreview component
 * Fetches a small sample of crime data and displays it.
 * Used to verify full-stack connectivity.
 */
export default function InteractiveMap() {
  const [crimes, setCrimes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/crimes').
      then(res => res.json()).
      then(data => {
        setCrimes(data);
        setLoading(false);
      }).
      catch(err => {
        console.error('Error fetching crimes:', err);
        setLoading(false);
      });
  }, []);
    
  if (loading) return <p>Loading crime data...</p>;
    
  return (
    <div>
      <MapSection crimes={crimes} />
    </div>
  );
}