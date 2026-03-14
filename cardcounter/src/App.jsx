import React from 'react'
import Card from './components/card'
import './App.css'
import { useState } from 'react'




function App() {
  const places = [
    {
      name: "Paris",
      pic: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
      desc: "Paris is the capital of France, famous for the Eiffel Tower, art museums, and romantic atmosphere."
    },
    {
      name: "Dubai",
      pic: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
      desc: "Dubai is known for luxury shopping, ultramodern architecture, and the Burj Khalifa."
    },
    {
      name: "Tokyo",
      pic: "https://images.unsplash.com/photo-1505067216369-2f6a1c7e5a2e",
      desc: "Tokyo is Japan's capital, famous for technology, anime culture, and amazing food."
    },
    {
      name: "New York",
      pic: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59",
      desc: "New York City is known for Times Square, Central Park, and its powerful business culture."
    },
    {
      name: "Istanbul",
      pic: "https://images.unsplash.com/photo-1524230572899-a752b3835840",
      desc: "Istanbul connects Europe and Asia and is famous for its history, mosques, and markets."
    },
    {
      name: "Makkah",
      pic: "https://images.unsplash.com/photo-1564769625905-50e93615e769",
      desc: "Makkah is the holiest city in Islam and home to the Kaaba in Masjid al-Haram."
    },
    {
      name: "Rome",
      pic: "https://images.unsplash.com/photo-1526481280691-7816e5f0f5c7",
      desc: "Rome is known for ancient history, the Colosseum, and its incredible architecture."
    },
    {
      name: "London",
      pic: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
      desc: "London is famous for Big Ben, Buckingham Palace, and its rich cultural history."
    },
    {
      name: "Bali",
      pic: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      desc: "Bali is an Indonesian island known for beaches, temples, and tropical beauty."
    },
    {
      name: "Cappadocia",
      pic: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      desc: "Cappadocia in Turkey is famous for hot air balloons and unique rock formations."
    }
  ];


const itemsToShow = 3;


  const [index, setIndex] = useState(0)

  const visibleCards = Array.from({ length: itemsToShow }, (v, i) => {
    return places[(index + i) % places.length];
  });
 
   
  
  const increse = () => {


    setIndex((prev) => { return prev === places.length - 1 ? 0 : prev + 1 })


  }

  const decrease = () => {
    setIndex((prev) => {
      return prev === 0 ? places.length - 1 : prev - 1
    })



  }





  return (
    <>
      <div className='container'>

        <button onClick={decrease} > &lt; </button>
        {visibleCards.map((place, idx) => (
          <Card key={idx} data={place} />


        ))}


        <button onClick={increse}  > &gt; </button>

      </div>





    </>
  )
}

export default App
