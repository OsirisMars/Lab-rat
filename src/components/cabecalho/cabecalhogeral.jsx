import "./cabecalho.css"

export default function Cabecalho(){
    return(
        <header className="cabeca">
            <h1>ChemLab</h1>
            <ul className="opcao">
                <li>Início</li>
                <li>WIP</li>
            </ul>
        </header>
    );
}