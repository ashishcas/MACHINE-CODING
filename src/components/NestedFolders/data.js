const ParentFolder = {
    name: "root",
    hasFolder: true,
    items: [
      {
        name: "root-1",
        hasFolder: true,
        items: [
          {
            name: "root-1-1",
            hasFolder: false
          },
          {
            name: "root-1-2",
            hasFolder: true,
            items: [
              {
                name: "root-1-2-1",
                hasFolder: false
              }
            ]
          },
          {
            name: "root-1-3",
            hasFolder: false
          }
        ]
      },
      {
        name: "root-2",
        hasFolder: false
      },
      {
        name: "root-3",
        hasFolder: false
      }
    ]
  };
  
  export default ParentFolder;
  