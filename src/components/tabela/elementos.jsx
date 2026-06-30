export default function Elemento({elemento}){
    return(
        <div className="elemento">
            <span>
                {elemento.numeroAtomico}
            </span>
            <h2 className="elemento">
                {elemento.simbolo}
            </h2>
            <span className="elemento">
                {elemento.nome}
            </span>
            <span className="elemento">
                {elemento.massaAtomica}
            </span>
        </div>
    );
}