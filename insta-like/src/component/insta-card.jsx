import React, { useState } from 'react'
import './insta-card.css'

function LikeCard() {

    const [liked, setLiked] = useState(false);
    const [likes, setLikes] = useState(120);

    const handleLike = () => {
        setLiked(!liked);
        setLikes(liked ? likes - 1 : likes + 1);
    };

    return (
        <div className="insta-Container">
            <div className="insta-ImgContainer">
                <img
                    className="insta-img"
                    src="https://i.pinimg.com/736x/5e/3b/c5/5e3bc55657f26ed0db8df0858d992464.jpg"
                    alt="vijay"
                />
            </div>

            <div className="insta-contentContainer">
                <h1 className="insta-name">
                    #vijay #memes #funny #CM
                </h1>

                <p className="insta-description">INSTA LIKE</p>

                <div className="like-section">
                    <span
                        className={`insta-heart ${liked ? 'liked' : ''}`}
                        onClick={handleLike}
                    >
                        ♥
                    </span>

                    <p className="like-count">{likes} Likes</p>
                </div>
            </div>
        </div>
    );
}

export default LikeCard;