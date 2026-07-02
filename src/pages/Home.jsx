import elementos from "../data/elementos";
import Elemento from "../components/elementos/elements.jsx";

export default function Home() {
    return (
        <>
            {elementos.map((element) => (
                <Elemento
                    key={element.numeroAtomico}
                    element={element}
                />
            ))}
        </>
    );
}