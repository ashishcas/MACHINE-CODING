import React, {useEffect, useState} from 'react'
// import useCurrentDate from './hooks/useCurrenDate';
import './style.css';

function useCurrentDate(){
    const [date, setdate] = useState(new Date());

    useEffect(()=>{
        const timer = setInterval(()=> {
            setdate(new Date())
        },[100]);

        return () => {
            window.clearInterval(timer);
          };
    },[])

    return date;
}

const ROTATION_DEGREES = 360; 

const padToTwoDigit = (number) => {
    return number >= 10 ? String(number) : `0${number}`;
}

const Hand = ({height = 1, width = 1 , angle}) => {

    return (
        <div 
            aria-hidden={true}
            className='clock-hand'
            style={{
                transform: `rotate(${angle}deg) scaleY(${height}) scaleX(${width})`
            }}
        />
    )
}
const ClockImpl = ({ hours, mins, seconds, size}) => {

    const secondsPercentage = seconds/60;

    const minutesPercentage = (mins+ secondsPercentage)/ 60;

    const hoursPercentage = ((hours%12) + minutesPercentage) / 12;


    const hoursAngle = hoursPercentage*ROTATION_DEGREES;
    const minsAngle = minutesPercentage*ROTATION_DEGREES;
    const secondsAngle = secondsPercentage*ROTATION_DEGREES;

    const timeDisplay = `${padToTwoDigit(hours)}:${padToTwoDigit(mins)}:${padToTwoDigit(seconds)}`;
    console.log({timeDisplay})

    console.log({hoursAngle})
    return(
        <time
        className='clock'
        dateTime={timeDisplay}
        style={{
            '--size': `${size}px`
        }}
        >
        <Hand height={0.5} angle={hoursAngle} width={3}/>
        <Hand height={0.5} angle={minsAngle} width={3}/>
        <Hand height={0.5} angle={secondsAngle} width={3}/>

        </time>
    )

}

export default function Clock() {
  const date = useCurrentDate();
  const hours = date.getHours()%12;
  const mins = date.getMinutes();
  const seconds = date.getSeconds();


  return (
    
    <ClockImpl 
        hours={hours}
        mins={mins}
        seconds={seconds}
        size={300}
    />
  )
}

