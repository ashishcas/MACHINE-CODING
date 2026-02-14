import React from 'react';
import { data as WholeData } from "./data.js";
import { useState, useCallback, memo } from "react";
import "./style.css";



const updateChildren = (node, isChecked, state) => {
  node.children?.forEach((item) => {
    console.log(item.id);
    state[item.id] = isChecked;
    if (item.children) {
      updateChildren(item, isChecked, state);
    }
  });
};

const verifyChecked = (node, state) => {
  console.log(node.id, state);
  if (!node.children || node.children.length === 0) {
    return state[node.id] || false;
  }
  const allChildrenChecked = node.children.every((child) =>
    verifyChecked(child, state)
  );
  state[node.id] = allChildrenChecked;

  return allChildrenChecked;
};

const Checkboxes = memo(({ data, checboxData, setChecboxData }) => {
  // console.log({ data });
  const handleChange = useCallback(
    (isChecked, node) => {
      const id = node.id;
      // event.stopPropagation();
      // if children are present mark all the children as checked
      setChecboxData((prev) => {
        const newState = { ...prev, [id]: isChecked };

        updateChildren(node, isChecked, newState);
        WholeData.forEach((root) => verifyChecked(root, newState));

        return newState;
      });
    },
    [WholeData, setChecboxData]
  );

  return (
    <div>
      {data.map((node) => {
        return (
          <div className="checkbox-node" key={node.id}>
            <input
              type="checkbox"
              checked={checboxData[node?.id] || false}
              onChange={(e) => handleChange(e.target.checked, node)}
            />
            <span>{node?.name}</span>
            {node.children && (
              <Checkboxes
                data={node.children}
                checboxData={checboxData}
                setChecboxData={setChecboxData}
              />
            )}
          </div>
        );
      })}
    </div>
  );
});


const NestedCheckboxes = () => {
  const [checboxData, setChecboxData] = useState({});

  return (
    <div className="nested-checkboxes-wrapper">
      <Checkboxes
        data={WholeData}
        checboxData={checboxData}
        setChecboxData={setChecboxData}
      />
    </div>
  );
};

export default NestedCheckboxes;
