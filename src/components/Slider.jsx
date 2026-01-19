import { useEffect, useRef, useState } from "react";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";

const images = [img1, img2, img3];

export default function Slider() {
  const [index, setIndex] = useState(0);
  const trackRef = useRef();

  // duplicate images for infinite illusion
  const slides = [...images, ...images,...images,...images];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // handle infinite loop jump
  useEffect(() => {
    const total = images.length;
    const track = trackRef.current;

    if (index === total) {
      setTimeout(() => {
        // jump back without transition
        track.style.transition = "none";
        setIndex(0);
        track.style.transform = `translateX(0%)`;
      }, 600); // match transition duration
    } else {
      track.style.transition = "transform 0.6s ease-in-out";
      track.style.transform = `translateX(-${index * 100}%)`;
    }
  }, [index]);

  return (
    <div className="slider-container">
      <div className="slider">
        <div className="track" ref={trackRef}>
          {slides.map((img, i) => (
            <img src={img} key={i} alt="slide" />
          ))}
        </div>
      </div>
    </div>
  );
}
