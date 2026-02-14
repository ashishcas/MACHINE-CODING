import React, {useEffect, useState} from 'react'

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

export default useCurrentDate;