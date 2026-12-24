import React, { useState } from 'react'
import "./Card.css"

function Card(props) {

    let [count, setCount] = useState(0);

    let incbtncounter= ()=>{
        setCount(count+1);
    }

    let decbtnCounter = ()=>
    {
        if(count > 0)
        {
            setCount(count-1);
        }
    }


    return (
        <div className='props-card'>

            <img
                className='props-img'
                src={props.img}
                alt={props.name}
            />

            <h1 className='props-name'>{props.name}</h1>

            <p className='props-price'>₹{props.price}</p>

            <p className='props-rate'>⭐ {props.rate}</p>

            <div className='counter'>

                <button className='inc-btn' onClick={decbtnCounter}>-</button>

                <p className='para-counter'>{count}</p>

                <button className='dec-btn' onClick={incbtncounter}>+</button>

            </div>

            <button className='props-btn'>
                Add To Cart
            </button>

        </div>
    )
}

export default Card