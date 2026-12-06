import { useReducer } from "react";
import "./style.css";
import type { colorGeneratorI } from "./types";

function reducer(
    state: colorGeneratorI,
    action: colorGeneratorI,
): colorGeneratorI {
    state = action;
    state.color = action.color ?? state.color;
    return state;
}

const ColorGenerator = () => {
    const [state, dispatch] = useReducer(reducer, {
        convention: "hex",
    });

    function generateColor() {
        if (state.convention == "hex") {
            const color = Math.floor(Math.random() * 0xffffff)
                .toString(16)
                .padStart(6, "0");
            dispatch({ convention: "hex", color: `#${color}` });
        } else {
            const red = Math.floor(Math.random() * 256);
            const blue = Math.floor(Math.random() * 256);
            const green = Math.floor(Math.random() * 256);
            dispatch({
                convention: "rgb",
                color: `rgb(${red},${blue},${green})`,
            });
        }
    }

    return (
        <div className="color-generator-component">
            <h2 style={{ textDecoration: "underline" }}>
                Random Color Generator
            </h2>
            <div style={{ display: "flex", gap: "1rem" }}>
                <button
                    className="convention-btn"
                    onClick={() => {
                        dispatch({ convention: "hex" });
                    }}
                >
                    HEX
                    {state.convention === "hex" && (
                        <span className="selection"></span>
                    )}
                </button>
                <button
                    className={`convention-btn ${state.convention === "rgb" ? "selected" : ""}`}
                    onClick={() => {
                        dispatch({ convention: "rgb" });
                    }}
                >
                    RGB
                    {state.convention === "rgb" && (
                        <span className="selection"></span>
                    )}
                </button>
                <button className="applier-btn" onClick={generateColor}>
                    Random
                </button>
            </div>
            <div
                className="color-window"
                style={{ backgroundColor: state.color ?? "black" }}
            >
                <span
                    className="window-color"
                    style={{ backgroundColor: state.color ? "white" : "black" }}
                >
                    {state.color ?? ""}
                </span>
            </div>
        </div>
    );
};
export default ColorGenerator;
