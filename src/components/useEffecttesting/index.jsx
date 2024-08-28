import { useState , useEffect } from "react";
import { ReactDOM } from "react";


const Child =( { data } ) =>{

    const [value,setValue] = useState(data)
    useEffect(()=>{
        // setValue(data)
        console.log("rendering", {value});
    })

    return(
        <>
        {data}
        </>
    )
}

const rootElement = document.getElementById('root');
// const root = ReactDOM.createRoot(rootElement);

const root = "";
const MyReact = {
    state: null,
    stateInitialized: false,
    setState(newState) {
      this.state = newState;
      root.render(<Parent/>, rootElement);
    },
    useState(initialValue) {
      if (!this.stateInitialized) {
        this.stateInitialized = true;
        this.state = initialValue;
        console.log(this.state)
      }
      return [this.state, this.setState];
    }
}
let value;

const useStateHook = function(initialValue){
        if(typeof value === 'undefined'){
            value = initialValue;
        }
        function setState(nextState){
             value = nextState;
             console.log(value)
            ReactDOM.render(<Parent/>, rootElement);
        }

        return [value,setState];
}


const Parent = function() {
    // const[value,setValue] =MyReact.useState(0);

    // const[value,setValue] = useStateHook(0);
    const[value,setValue] = useState(0);
    const handler = function(){
        setValue(0);
    }

    const submitCB = () => { console.log("HII")}

    return(
        <>
        <button onClick = {handler}> CLICK</button>
            <Child data={value} submitCB={submitCB}>

            </Child>
        </>
    )
}

export default Parent