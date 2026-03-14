import React from 'react'
import Btn from './btn'

function Card(props) {
    return (
        <>
            <section className='card'>
                <img className='img' src={props.data.pic} alt="" />
                <h1>{props.data.name}</h1>
                <p>{props.data.desc}</p>
               <Btn />
            </section>
        </>)
}

export default Card
