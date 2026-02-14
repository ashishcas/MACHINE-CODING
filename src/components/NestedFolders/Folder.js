import { useState } from "react";

const Folder = function ({ data }) {
  const [expand, setExpand] = useState(false);

  //   return (<h1> hiii </h1>)

  console.log(data);
  if (!data?.hasFolder) {
    return (
      <>
        <span style={{ display: "block", fontSize: "16px" }}>{data?.name}</span>
        <br />
      </>
    );
  }

  if (data.hasFolder) {
    return (
      <div>
        <span
          onClick={() => {
            setExpand(!expand);
          }}
          style={{ fontSize: "20px" }}
        >
          {data.name}
        </span>
        <br />
        <div style={{ display: expand ? "block" : "none" }}>
          {data.items.map((exp) => {
            return <Folder key={exp?.name} data={exp} />;
          })}
        </div>
      </div>
    );
  }
};

export default Folder;
