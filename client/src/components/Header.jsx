export default function Header() {
  return (
    <>
      <header style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <img
          height={200}
          width={200}
          className="fit-picture"
          src="../../../../dist/logo.png"
          alt="Justice scale with a boxing glove on one side and money on the other 
          with the text Poverty & Crime in Montreal"
        />  
        <div>
          <h1>Poverty & Crime in Montreal</h1>  
        </div>
      </header>  
      <p>
        Montreal is the largest city in Quebec and the second-largest in Canada, home to over 4.3 million residents. Known for its rich culture, vibrant festivals, and bustling streets, Montreal attracts millions of tourists and families each year.
        Despite its charm and diversity, the city faces significant challenges related to poverty and crime. In many neighborhoods, especially along the busy streets of Sainte-Catherine, homelessness is a visible issue, and crime remains a persistent concern. 
        This project explores the relationship between poverty and crime in Montreal, using interactive charts and a crime heatmap with map markers to visualize how social and economic conditions shape the city&apos;s safety and well-being.
      </p>
    </>
  );
}
