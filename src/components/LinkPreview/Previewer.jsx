import React, { useState, useEffect } from 'react';
import './style.css';
import { encode, decode } from 'qss';
import { motion } from 'framer-motion';


export default function LinkPreviewer({url, children}) {
  // Write your code here
  // Documentation on how to screenshot any website:
  // https://microlink.io/screenshot

  const params =  encode({
    url,
    screenshot: true,
    meta: false,
    embed: 'screenshot.url',
    colorScheme: 'dark',
    'viewport.isMobile': true,
    'viewport.deviceScaleFactor': 1,
    'viewport.width': 200 * 3,
    'viewport.height': 125 * 3,
  })

  const src =  `https://api.microlink.io/?${params}`;
  console.log(src);

  const dropIn = {
    hidden: {
        y: '-10vh',
        opacity: 1,
      },
      visible: {
        y: 0,
        opacity: 1,
        transition: {
          duration: 0.1,
          type: 'spring',
          damping: 25,
          stiffness: 500,
        },
      },
      exit: {
        y: '-100vh',
        opacity: 0,
      },
  }

  const [isMounted, setIsMounted] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(()=>{
    setIsMounted(true);
  },[])

  useEffect(()=>{
    console.log({isMounted},{show})
  },[isMounted,show])

  return (
    <div style={{ position: 'relative', display: 'inline-block', 'z-index':500}}>
        { isMounted && show && (
            <motion.div
            variants={dropIn}
            initial="hidden"
            animate="animate"
            exit="exit"
            style={{
                position: 'absolute',
                top: '-200px',
                left: '-50px',
                right: '0',
                zIndex: 10,
                backgroundColor: 'transparent',
              }}
            >
            <motion.img
                className={`image`}
                src={src}
                width={400}
                height={300}
            />
            </motion.div>
        )
        }
        <a
            href={url}
            target="__blank"
            className="pointer"
            onMouseEnter={() => {  console.log("here");setShow(true)}}
            onMouseLeave={() => setShow(false)}
        >
        {/* <img src={src}></img> */}
        {children}
      </a>
    </div>

  );
}
