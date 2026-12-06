import Accordion from "./components/accordion";
import ColorGenerator from "./components/color-generator";

function App() {
    return (
        <>
            <h1
                style={{
                    textDecoration: "underline",
                    textAlign: "center",
                    marginTop: "1rem",
                }}
            >
                Welcome to Compos !!!
            </h1>
            <Accordion />
            <ColorGenerator />
        </>
    );
}

export default App;
