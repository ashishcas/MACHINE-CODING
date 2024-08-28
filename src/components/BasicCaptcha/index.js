import React , { useState } from "react";


const ONE =
  "https://images.pexels.com/photos/2249528/pexels-photo-2249528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const TWO =
  "https://images.pexels.com/photos/1061141/pexels-photo-1061141.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const THREE =
  "https://images.pexels.com/photos/2249530/pexels-photo-2249530.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const FOUR =
  "https://images.pexels.com/photos/1061139/pexels-photo-1061139.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const FIVE =
  "https://images.pexels.com/photos/1010973/pexels-photo-1010973.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const SIX =
  "https://images.pexels.com/photos/4772874/pexels-photo-4772874.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";

function App() {
  return <Captcha />;
}

const Captcha = () => {
  const [showImages, setImages] = useState(false);
  const [given, setGiven] = useState("");
  const clickHandler = () => {
    setImages(true);
    setGiven(Math.floor(Math.random() * 6));
  };

  const selectImage = (event) => {
    // console.log(event.target.id);
    console.log(event.target.id, { given });
    if (event.target.id == given) {
      console.log("correct");
      setImages(false);
    } else {
      alert("WRONG ANSWER");
    }
  };
  return (
    <div className="parent">
      {showImages ? (
        <>
          <div className="image-holder" onClick={selectImage}>
            <img src={ONE} id="1" />
            <img src={TWO} id="2" />
            <img src={THREE} id="3" />
            <img src={FOUR} id="4" />
            <img src={FIVE} id="5" />
            <img src={SIX} id="6" />
          </div>
        </>
      ) : (
        <button className="btn" onClick={clickHandler}>
          display Button
        </button>
      )}
    </div>
  );
};

export default App;