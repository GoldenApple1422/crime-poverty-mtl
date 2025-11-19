export default function CrimeGraphDescription(){
  return(
    <section>
      <h2> Crimes in Montreal</h2>
      {/* eslint-disable-next-line max-len */}
      <p className="oswald-font">A chart illustrating the number of reported crimes in Montreal by month, based on police records. Users can select different types of crimes—such as vehicle theft, mischief, or crimes resulting in death—to view how reported incidents fluctuate throughout the year. For example, selecting “All Crimes” displays the total number of incidents per month across Montreal, highlighting overall trends and seasonal variations in crime rates.</p>
    </section>
  );
}