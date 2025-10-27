import { useEffect, useState } from "react";

export default function Counter({ target, speed = 20 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const increment = Math.ceil(target / 100);

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        setCount(current);
        setTimeout(updateCounter, speed);
      } else {
        setCount(target);
      }
    };

    updateCounter();
  }, [target, speed]);

  return <h1>{count}</h1>;
}