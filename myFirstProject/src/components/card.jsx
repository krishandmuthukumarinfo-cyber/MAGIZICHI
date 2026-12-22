import React from 'react'
import "./card.css"

function Card() {
    return (
        <div className='container-shoe'>
            <img className='img-shoe' src="https://i.pinimg.com/1200x/ea/a1/0d/eaa10dff10a2667cee33aabcea88555d.jpg" alt="shoe" />
            <h1 className='name-shoe'>Shoe</h1>
            <p className='price-shoe'>₹1002</p>
            <p className='rate-shoe'>⭐ 4.75/5</p>
            <button className='btn-shoe'>Add To Cart</button>
        </div>
    )
}

export default Card