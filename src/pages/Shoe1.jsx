import React, { useState } from 'react'
import P1 from '../assets/sneaker/p6.avif'
import P2 from '../assets/sneaker/p5.avif'
import P3 from '../assets/sneaker/p4.avif'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBackward, faForward } from '@fortawesome/free-solid-svg-icons';


function Slider({ images, autoPlay = true, interval = 6000 }) {
  const [index, setIndex] = React.useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % images.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

  React.useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(nextSlide, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div className="slider">
      <button className="nav-btn left" onClick={prevSlide}> <FontAwesomeIcon icon={faBackward}></FontAwesomeIcon></button>
      <div className="slides-wrapper">
        <div className="slides" style={{ transform: `translateX(-${index * 100}%)` }}>
          {images.map((src, ind) => (
            <img key={ind} src={src} loading="lazy" />
          ))}
        </div>
      </div>
      <button className="nav-btn right" onClick={nextSlide}> <FontAwesomeIcon icon={faForward}></FontAwesomeIcon></button>
    </div>
  );
}

export default function Hero() {
  const images1 = [P1, P2, P3];
//   const images2 = [img11, img12];

  return (
    <>

      <Slider images={images1} autoPlay={true} interval={6000} />
      <section className="second-slider">
        <h2>Drop Zone</h2>
        {/* <Slider images={images2} autoPlay={false} /> independent slider */}


      </section>
    </>
  );
}