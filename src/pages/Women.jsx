import React from "react";
import S1 from '../assets/women/s1.png'
import S2 from '../assets/women/s2.png'
import S3 from '../assets/women/s3.png'
import S4 from '../assets/women/s4.png'
import S5 from '../assets/women/s5.png'
// import App from './App.jsx'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBackward, faForward } from '@fortawesome/free-solid-svg-icons';
import './Women.css';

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

export default function Women() {
  const images11 = [S1, S2,S3,S4,S5];
//   const images12 = [img11, img12];

  return (
    <>
    {/* <App/> */}
      <Slider images={images11} autoPlay={true} interval={6000} />
      <section className="second-slider">
        {/* <h2>'TIS THE SEASON</h2> */}
        {/* <Slider images={images2} autoPlay={false} /> independent slider */}


      </section>
    </>
  );
}