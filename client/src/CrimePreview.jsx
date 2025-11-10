import { useEffect, useState } from 'react';
import MapSection from './components/Map/MapSection';

/**
 * CrimePreview component
 * Fetches a small sample of crime data and displays it.
 * Used to verify full-stack connectivity.
 */
export default function CrimePreview() {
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
      <h2>Crime Preview</h2>
      <ul>
        {/* show only first 3 records */}
        {crimes.slice(0, 3).map((crime, index) => 
          <li key={index}>
            {crime.CATEGORIE} — {new Date(crime.DATE).toLocaleDateString()}
          </li>
        )}
      </ul>
      <MapSection crimes={crimes} />
    </div>
  );
}