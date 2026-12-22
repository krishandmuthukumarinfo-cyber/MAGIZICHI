import React from 'react'
import "./Card.css"

function Card(props) {
    return (
        <>
            
            <div className='props-container'>
                <img className='props-img' src={props.img} alt={props.name} />
                <h1 className='props-name'>{props.name}</h1>
                <p className='props-price'>{props.price}</p>
                <p className='props-rate'>⭐ {props.rate}</p>
                <button className='props-btn'>Add To Cart</button>
            </div>
        </>
    )
}

export default Card