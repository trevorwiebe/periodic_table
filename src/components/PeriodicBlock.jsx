import "./PeriodicBlock.css"

export default function PeriodicBlock({
    atomicNumber,
    symbol,
    name,
    atomicWeight,
    electronsPerShell,
    color
}){
    return (
        <div style={{backgroundColor: color}}className="PeriodicBlock">
            <p className="atomicNumber">{atomicNumber}</p>
            <p className="symbol">{symbol}</p>
            <p className="name">{name}</p>
            <p className="atomicWeight">{atomicWeight}</p>
            <p className="eps">{electronsPerShell}</p>
        </div>
    )
}