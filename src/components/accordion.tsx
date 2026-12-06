import { useState } from "react";
import "./style.css";

import type { AccordionItemType } from "./types";
const data: AccordionItemType[] = [
    {
        id: 1,
        title: "Demo Title 1",
        description: "Demo Description 1",
    },
    {
        id: 2,
        title: "Demo Title 2",
        description: "Demo Description 2",
    },
    {
        id: 3,
        title: "Demo Title 3",
        description: "Demo Description 3",
    },
    {
        id: 4,
        title: "Demo Title 4",
        description: "Demo Description 4",
    },
];

const Accordion = () => {
    const [allowMulti, setAllowMulti] = useState(false);
    const [selected, setSelected] = useState<number[]>([]);

    return (
        <div className="accordion">
            <h2>Accordion</h2>
            <button
                className="accordion-switch"
                onClick={() => setAllowMulti((prev) => !prev)}
            >
                {allowMulti ? "Disable" : "Enable"} Multiple Selection
            </button>
            {data && data.length > 0 ? (
                data.map((item) => (
                    <div className="item">
                        <div className="acc-title">
                            <h3>{item.title}</h3>
                            <span
                                onClick={() =>
                                    setSelected((prev) => {
                                        const isCurrentSelected = prev.includes(
                                            item.id,
                                        );
                                        return allowMulti
                                            ? isCurrentSelected
                                                ? prev.filter(
                                                      (a) => a !== item.id,
                                                  )
                                                : [...prev, item.id]
                                            : isCurrentSelected
                                              ? []
                                              : [item.id];
                                    })
                                }
                            >
                                +
                            </span>
                        </div>
                        {selected.includes(item.id) && (
                            <p style={{ paddingTop: "1rem" }}>
                                {item.description}
                            </p>
                        )}
                    </div>
                ))
            ) : (
                <h2>No data for accordion</h2>
            )}
        </div>
    );
};
export default Accordion;
