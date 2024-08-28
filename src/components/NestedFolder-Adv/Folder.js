import { useState } from "react";
import explorer from "./data";

const Folder = function ({ data , handleInsertNode}) {
  const [expand, setExpand] = useState(false);
   const [ showInput, setShowInput] = useState({
    visible: false,
    isFolder: null
   })

   const handleNewFolder = (event, isFolder) =>{
      console.log(event);
      event.stopPropagation()
      setShowInput({
        visible: true,
        isFolder
      })
   }

   const addFolder  = (event) =>{
    // add logic is pending
      if(event.keyCode === 13 && event.target.value){
        handleInsertNode(data.id, event.target.value, showInput.isFolder);
        setShowInput({...showInput, visible: false});
      }
   }

    if(data.isFolder){
      return(
        <div style={{ marginTop: 5}} >
          <div onClick={() => {setExpand(!expand)}} className={"folder"}>
            <span> 🗂 {data.name}</span>

            <div onClick={(event) => event.stopPropagation()}>
              <button onClick={(e) => {handleNewFolder(e,true)}}>Folder +</button>
              <button onClick={(e) => {handleNewFolder(e,false)}}>File +</button>
            </div>
          </div>
  
          <div style={{display: expand||showInput.visible  ? "block": "none", paddingLeft: 25}}>

            {
              showInput.visible && (
                <div className="inputContainer">
                  <span>{showInput.isFolder ? "🗂":  "📄"}</span>
                  <input className="inputContainer_input" 
                  type="text" 
                  onKeyDown={addFolder}
                  autoFocus
                  onBlur={() => setShowInput({...showInput, visible: false})}
                  />
                </div>
              )
            }
            { data.items.map((item) =>{
                return(
                  <Folder 
                  data={item} 
                  key={item.id}
                  handleInsertNode={handleInsertNode}
                  />
                )
              })
            }
          </div>
        </div>
      )
    } else{
      return <span className="file">📄 {data.name}</span>;
    }

};

export default Folder;
