import { useEffect, useState } from "react";

export default function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 30 }}>
      <GrowingButton />
    </div>
  );
}

const GrowingButton = () => {
  // YOUR CODE HERE
  const [grow, setGrow] = useState(true);
  const [size, setSize] = useState({ height: 40, width: 80 });

  const cb = function (height, width) {
    if (grow && size.height < 200) {
      setSize({ height: height + 10, width: width + 10 });
    }
    if (!grow && size.height > 20) {
      setSize({ height: height - 10, width: width - 10 });
    }
  };

  useEffect(() => {
    console.log(size);
    const timer = setInterval(() => {
      cb(size.height, size.width);
    }, 1000);
    return () => {
      clearInterval(timer);
    };
  }, [size]);

  const clickHandler = (event) => {
    setGrow(!grow);
  };

  return (
    <>
      <button
        style={{
          height: size.height,
          width: size.width
        }}
        onClick={clickHandler}
      >
        {grow ? "Grow" : "Shrink"}
      </button>
    </>
  );
};
