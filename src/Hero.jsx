import React from "react";
import ttwoImg from "./assets/two.jpg";
import threeImg from "./assets/three.jpg";
import fiveImg from "./assets/five.jpg";
import nineImg from "./assets/nine.jpg";
import img11 from "./assets/11.avif";
import img12 from "./assets/12.avif";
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
  const images1 = [ttwoImg, threeImg, fiveImg, nineImg];
  const images2 = [img11, img12];

  return (
    <>

      <Slider images={images1} autoPlay={true} interval={6000} />
      <section className="second-slider">
        <h2>'TIS THE SEASON</h2>
        <Slider images={images2} autoPlay={false} /> {/* independent slider */}


      </section>
    </>
  );
}