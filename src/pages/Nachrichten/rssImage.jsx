
export default function RssImage({ image }) {
  
    return (
        <div className="rss-image-container">
            {image &&
             <img src={image.url}
              alt="RSS Image"
              style={{display:'block', maxWidth: '100%', height: 'auto',margin: '1rem auto' }} />
            }
            
        </div>
    );
}