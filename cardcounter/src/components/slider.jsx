import React, { useState } from 'react';

const DataSlider = () => {
  // 1. Your Data Array
  const slides = [
    { id: 1, title: "First Slide", text: "Welcome to our slider!" },
    { id: 2, title: "Second Slide", text: "Here is some more data." },
    { id: 3, title: "Third Slide", text: "You reached the end!" }
  ];

  // 2. State to track which slide we are on
  const [index, setIndex] = useState(0);

  // 3. Logic for buttons
  const nextSlide = () => {
    // If at the last item, go back to 0, otherwise add 1
    setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    // If at the first item, go to the last one, otherwise subtract 1
    setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // 4. Extract the current slide data
  const { title, text } = slides[index];

  return (
    <div style={{ textAlign: 'center', padding: '20px', border: '1px solid #ccc' }}>
      {/* Displaying the data from the current index */}
      <h1>{title}</h1>
      <p>{text}</p>

      <div style={{ marginTop: '20px' }}>
        <button onClick={prevSlide}>Back</button>
        <span style={{ margin: '0 15px' }}>
          {index + 1} / {slides.length}
        </span>
        <button onClick={nextSlide}>Next</button>
      </div>
    </div>
  );
};

export default DataSlider;