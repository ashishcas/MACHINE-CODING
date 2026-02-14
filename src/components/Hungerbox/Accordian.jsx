import { useState, useId } from "react";
import './index.css'

function getAccordianHeaderId(id, value) {
  return id + "-header-" + value;
}

function getAccordionPanelId(accordionId, value) {
  return accordionId + "-panel-" + value;
}

export default function Accordion(props) {
    console.log({props});
  const { category, openSections, setOpenSections} = props;
  const accordionId = useId();
  console.log({ accordionId });

    const {key, data } = props;
    const headerId = getAccordianHeaderId(accordionId, key);
    const panelId = getAccordionPanelId(accordionId, key);
    const isExpanded = openSections.has(category);
  return (
    <div className="accordion">
          <button
              aria-controls={panelId}
              aria-expaneded={true}
              id={headerId}
              className="accordion-item-title"
              type="button"
              onClick={() => {
                const newOpenSections = new Set(openSections);
                newOpenSections.has(category)
                  ? newOpenSections.delete(category)
                  : newOpenSections.add(category);
                setOpenSections(newOpenSections);
              }}
            >
              {category}
              <span
                aria-hidden={true}
                className={[
                  "accordion-icon",
                  isExpanded && "accordion-icon--rotated",
                ]
                  .filter(Boolean)
                  .join(" ")}
              />
        </button>
      {isExpanded && data.map(({ category: value, name, contents }) => {
          
        return (
          <div className="accordion-item" key={value} hidden={!isExpanded}>
            <div 
            aria-labelledby={headerId}
            role="region"
            className="accordion-item-contents" hidden={!isExpanded}>
              {name} 
            </div>
          </div>
        );
      })}
    </div>
  );
}
