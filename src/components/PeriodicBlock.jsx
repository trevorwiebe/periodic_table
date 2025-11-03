import "./PeriodicBlock.css"
import {getContrastColor} from "../utils/"

export default function PeriodicBlock({
    number,
    atomicNumber,
    symbol,
    name,
    atomicWeight,
    electronsPerShell,
    color,
    visible,
    onHandleClick
}){

    const hexColor = `#${color}`
    const backgroundColor = visible ? `${hexColor}FF` : `${hexColor}4D`
    const contrastTextColor = getContrastColor(hexColor)
    const textColor = visible ? `${contrastTextColor}FF` : `${contrastTextColor}4D`

    const click = () => {
        onHandleClick(number)
    }

    return (
        <div style={{backgroundColor: backgroundColor, color: textColor}} className="PeriodicBlock" onClick={click}>
            <p className="atomicNumber">{atomicNumber}</p>
            <p className="symbol">{symbol}</p>
            <p className="name">{name}</p>
            <p className="atomicWeight">{atomicWeight}</p>
            <p className="eps">{electronsPerShell}</p>
        </div>
    )
}