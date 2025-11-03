import "./PeriodicBlock.css"

export default function PeriodicBlock({
    number,
    atomicNumber,
    symbol,
    name,
    atomicWeight,
    electronsPerShell,
    color,
    onHandleClick
}){

    const click = () => {
        onHandleClick(number)
    }

    return (
        <div style={{backgroundColor: color}} className="PeriodicBlock" onClick={click}>
            <p className="atomicNumber">{atomicNumber}</p>
            <p className="symbol">{symbol}</p>
            <p className="name">{name}</p>
            <p className="atomicWeight">{atomicWeight}</p>
            <p className="eps">{electronsPerShell}</p>
        </div>
    )
}