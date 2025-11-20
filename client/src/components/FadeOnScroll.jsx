import { useRef, useEffect, useState } from 'react';
import '../App.css';

export default function FadeOnScroll({ children }) {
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
      className={visible ? 'fade-in' : 'fade-out'}
      style={{ transition: 'opacity 0.5s ease-in-out' }}
    >
      {children}
    </div>
  );
}
