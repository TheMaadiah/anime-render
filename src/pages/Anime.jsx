import React from 'react'
import topAnime from '../Data/animedata'
import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function Anime() {
  const [anime, setAnimeFave] = useState([]);
  const navigate = useNavigate();
  
  return (
    <div className='container'>
      <button className="btn" onClick={() => navigate(-1)}>
        Go back
      </button>
      <div className="title">
        <h2>Pop Anime</h2>
      </div>
      <div className="anime-container">
        {
          topAnime.map((anime) => (
            <div className="anime-card">
              <img src={anime.img} alt="anime-image" className='anime-img'/>
              <div className="anime-info">
                <div className="content-text">
                  <h3 className="anime-name">
                    {anime.name}
                    <br />
                    <span className="info">{anime.desc}</span><br />
                    
                  </h3>
                </div>
                <Link>
                    <div className="btn">Read</div>
                </Link>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Anime;