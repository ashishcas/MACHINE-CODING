
const useTraverseTree = (data) => {
    function insertNode(tree, folderId, item , isFolder){
        console.log(tree.id, {folderId}, {isFolder})
        if(tree.id === folderId && tree.isFolder){

            tree.items.unshift({
                id: new Date().getTime(),
                name: item,
                isFolder,
                items: []
            })

            return tree;
        }

        let latestNode = [];
        latestNode = tree.items.map((obj)=> {
            return insertNode(obj, folderId, item, isFolder)
        })

        console.log({latestNode})
        return {...tree, items: latestNode}
    }

    return { 
        insertNode
    }
}

export default useTraverseTree;