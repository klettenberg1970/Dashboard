
export default function RssAusgeben({ feeds }) {
    return (
        <div className="rss-feed-container">
            {feeds && feeds.map((item, index) => (
                <div key={index} className="rss-feed-card">

                    <h5>
                        {new Date(item.pubDate).toLocaleString('de-DE', {
                            year: 'numeric',
                            month: '2-digit',
                            day: '2-digit',
                            hour: '2-digit',
                            minute: '2-digit'
                        })}
                    </h5>

                    <h3>{item.title}</h3>
                    <hr />
                    <p>{item.contentSnippet}</p>
                    <a href={item.link} target="_blank" rel="noopener noreferrer">zum Artikel</a>
                </div>
            ))}
        </div>
    );
}