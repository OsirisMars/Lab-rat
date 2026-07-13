import elementos from "../data/elementos.js";
import Elemento from "../components/elementos/elements.jsx";
import "../components/elementos/elements.css";

export default function PeriodicTable() {
    return (
        <div className="periodic-table-container">
            <div className="periodic-table-grid">
                {elementos.map((element) => {
                    let gridRow = element.periodo;
                    let gridColumn = element.grupo;

                    if (element.categoria === "lantanídeo") {
                        gridRow = 9;
                        gridColumn = element.numeroAtomico - 57 + 3; 
                    }

                    if (element.categoria === "actinídeo") {
                        gridRow = 10;
                        gridColumn = element.numeroAtomico - 89 + 3; 
                    }

                    return (
                        <div 
                            key={element.numeroAtomico} 
                            style={{ gridRow: gridRow, gridColumn: gridColumn }}
                        >
                            <Elemento element={element} />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}