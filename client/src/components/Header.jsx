export default function Header() {
  return (
    <div style={{paddingBottom:'2rem',  display: 'flex', alignItems: 'center', flexDirection:'column' }}>
      <header style={{}}>
        <img
          rel="preload"
          height={200}
          width={200}
          className="fit-picture"
          src="/logo.png"
          alt="Justice scale with a boxing glove on one side and money on the other"
        />  
        <div>
          <h1 className="oswald-font">Poverty & Crime in Montreal</h1>
        </div>
      </header>  
      <h3 style={{padding:'1rem'}} className="oswald-font">
        Montreal is the largest city in Quebec and the second-largest in Canada, home to over 4.3 million residents. Known for its rich culture, vibrant festivals, and bustling streets, Montreal attracts millions of tourists and families each year.
        Despite its charm and diversity, the city faces significant challenges related to <p style={{display: 'inline', textDecoration:'underline'}}>poverty</p> and <p style={{display: 'inline', textDecoration:'underline'}}>crime</p>. In many neighborhoods, especially along the busy streets of Sainte-Catherine, homelessness is a visible issue, and crime remains a persistent concern. 
        This project explores the relationship between poverty and crime in Montreal, using interactive charts and a crime heatmap with map markers to visualize how social and economic conditions shape the city&apos;s safety and well-being.
      </h3>
      <hr style={{width:'100%'}}></hr>
    </div>
  );
}
