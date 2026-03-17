import React from 'react'
import P11 from '../assets/sneaker/p11.avif'
import P12 from '../assets/sneaker/p12.avif'
import P13 from '../assets/sneaker/p13.avif'
import P14 from '../assets/sneaker/p14.avif'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBackward, faForward } from '@fortawesome/free-solid-svg-icons';



function Slider({ images11, autoPlay = true, interval = 6000 }) {
  const [index, setIndex] = React.useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % images11.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + images11.length) % images11.length);

  React.useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(nextSlide, interval);
    return () => clearInterval(timer);
  }, [images11.length, interval]);

  return (
    <div className="slider">
      <button className="nav-btn left" onClick={prevSlide}> <FontAwesomeIcon icon={faBackward}></FontAwesomeIcon></button>
      <div className="slides-wrapper">
        <div className="slides" style={{ transform: `translateX(-${index * 100}%)` }}>
          {images11.map((src, ind) => (
            <img key={ind} src={src} loading="lazy" />
          ))}
        </div>
      </div>
      <button className="nav-btn right" onClick={nextSlide}> <FontAwesomeIcon icon={faForward}></FontAwesomeIcon></button>
    </div>
  );
}

export default function Shoe2() {
const images = [P11, P12,P13,P14]
return (
<>
<Slider images11={images} autoPlay={true} interval={6000} />
<section className='second-slider'>

</section>
</>
  )
}
