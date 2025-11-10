import { useEffect, useState } from 'react';
import Map from './components/Map';

/**
 * CrimePreview component
 * Fetches a small sample of crime data and displays it.
 * Used to verify full-stack connectivity.
 */
export default function CrimePreview() {
  const [crimes, setCrimes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/crimes')
      .then(res => res.json())
      .then(data => {
        //show only first 3 records
        setCrimes(data);
        console.log(data.slice(0, 3));
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching crimes:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading crime data...</p>;

  return (
    <div>
      <h2>Crime Preview</h2>
      <ul>
        {crimes.slice(0, 3).map((crime, index) => (
          <li key={index}>
            {crime.CATEGORIE} — {new Date(crime.DATE).toLocaleDateString()}
          </li>
        ))}
      </ul>
      <Map crimes={crimes} />
    </div>
  );
}