

export default function LinksShow({links, linksDelete, onDelete}) {



   return(
    <div className="links-container">

    {Object.keys(links).map((kategorie) => (

        <div key={kategorie} 
        className="link-card">
            <h3 className="kategorie">{kategorie}</h3>

            <hr />
            
            {Object.keys(links[kategorie]).map((link) => (
                <div key={link} className="link-item">
                    <div className="link-name">
                    <a href={links[kategorie][link]} target="_blank" rel="noopener noreferrer">
                        {link}
                    </a>
                    {linksDelete && (
                        <button onClick={() => onDelete(link, links[kategorie][link], kategorie)} className="delete-button">x</button>
                    )}
                    </div>
                </div>
            ))}
        
        
        </div>
      
        
    ))} 
    
     </div>
   )

}

  