import { useRef, useEffect, useState } from 'react';
import '../App.css';

export default function FadeOnScroll({ children }) {
  //Leveraged off of the internet:
  ////https://stackoverflow.com/questions/58341787/intersectionobserver-with-react-hooks
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      //changes the classname based on if its visible or not
      className={visible ? 'fade-in' : 'fade-out'}
    >
      {children}
    </div>
  );
}
