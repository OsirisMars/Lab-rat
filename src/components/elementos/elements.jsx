import ".//elements.css"

export default function Element({element}){
    return(
        <div className="element">
            <span className="numero">
                {element.numeroAtomico}
            </span>
            <h2 className="simbolo">
                {element.simbolo}
            </h2>
            <span className="nome">
                {element.nome}
            </span>
            <span className="massa">
                {element.massaAtomica}
            </span>
        </div>
    );
}