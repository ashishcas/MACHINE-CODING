import React, { useState} from 'react'

const CHECKOUT_STEPS = [
    {
      name: "Customer Info",
      Component: () => <div>Provide your contact details.</div>,
    },
    {
      name: "Shipping Info",
      Component: () => <div>Enter your shipping address.</div>,
    },
    {
      name: "Payment",
      Component: () => <div>Complete payment for your order.</div>,
    },
    {
      name: "Delivered",
      Component: () => <div> Your order has been delivered.</div>,
    },
  ];

 const Index = () => {
    const [currentStep, setcurrentStep] = useState(1);
    const [isComplete, setisComplete] = useState(false);
    const ActiveComponent = CHECKOUT_STEPS[currentStep - 1]?.Component;

    const handleClick = () => {
        setcurrentStep((prev) => {
            if(prev === CHECKOUT_STEPS.length){
                setisComplete(true);
                return prev;
            }else{
                return prev+1;
            }
        })
    }
    const calculateProgressBarWidth = () => {
        return ((currentStep - 1) / (CHECKOUT_STEPS.length - 1)) * 100;
    };

  return (
    <>
     <div class="container">

        <div className='stepper'>{
            CHECKOUT_STEPS.map((item,index) => {
                return(
                    <div key={index} className={`step 
                    ${ currentStep > index+1 || isComplete ? "complete" : ""} 
                    ${currentStep === index+1 ? "active" : ""}`
                    }>
                        <div className='step-number'>{ (currentStep > index+1 || isComplete)? 
                        (
                            <span>&#10003;</span>
                        ) : (index+1)}</div>
                        <div className='step-name'>{item.name}</div>
                    </div>
                )
            })
            
            
        }
        <div className='progress-bar'>
            <div className='progress'   style={{width: `${calculateProgressBarWidth()}%`}}></div>
        </div>
        </div>
        


        <ActiveComponent />
        {
            !isComplete && (
                <button onClick={handleClick}>
                    {
                    currentStep === CHECKOUT_STEPS.length ? "Finish" : "Next"
                }
                </button>
            )

        }

    </div>
    </>
  )
}

export default Index;