import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import "./card.css"

function Card() {

    const [list, setList] = useState([]);

    useEffect(()=>{
        async function getList() {
            const response = await fetch(" https://dummyjson.com/products");
            const data = await response.json();
            setList(data);
        }
         getList();
    },[])


  return (
    <>
      <div className="Container">
        <h1> Product List Application </h1>

        {lists.map((listt) => (
          <div key={listt.id}>
            <img src={listt.img} alt="product" />
            <h1>{listt.title}</h1>
            <p>{listt.prize}</p>
            <p>⭐ {listt.rating}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Card;
