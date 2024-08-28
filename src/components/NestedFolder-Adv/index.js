import { useState } from "react";
import data from "./data";
import Folder from "./Folder";
import useTraverseTree from "./hooks/useTraverseTree";


export default function Main() {

  const [explorerData, setExplorerData] = useState(data);

  const { insertNode } = useTraverseTree();
  const handleInsertNode = (folderId, item, isFolder) => {
     const finalTree = insertNode(explorerData, folderId,item, isFolder);
     setExplorerData(finalTree);
  }
  return (
    <div>
      <Folder 
      data={explorerData} 
      handleInsertNode={handleInsertNode}
      />
    </div>
  );
}