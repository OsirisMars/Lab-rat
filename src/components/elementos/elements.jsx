import "./elements.css"

export default function Element({element}){
    return(
        <a
                href={`https://pt.wikipedia.org/wiki/${element.nome}`} 
                target="_blank" 
                rel="noreferrer"
                className="element"
        >
            <span className="numero"> {element.numeroAtomico} </span>
            <h2 className="simbolo">  {element.simbolo}</h2>
            <span className="nome">
                {element.nome}
            </span>
            <span className="massa">
                {element.massaAtomica}
            </span>
        </a>
    );
}

