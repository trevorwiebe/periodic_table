import "./PeriodicTable.css"
import elementsData from "../periodic_table.json"

import PeriodicBlock from "./PeriodicBlock"

export default function PeriodicTable(){

    // JSON sometimes has a top-level `elements` array
    const elements = elementsData.elements || elementsData

    // safe defaults
    const groups = 18

    return (
        <div
        className="PeriodicTable"
        style={{ gridTemplateColumns: `repeat(${groups}, 70px)`, gridAutoRows: '70px' }}
        >
        {
            elements.map(el => {
            const col = el.xpos || el.group || el.xpos
            const row = el.ypos || el.period

            return (
                <div
                key={el.number || el.atomic_mass || el.symbol}
                style={{ gridColumn: col, gridRow: row }}
                >
                <PeriodicBlock
                    atomicNumber={el.number || el.atomicNumber || el.atomic_number}
                    symbol={el.symbol}
                    name={el.name}
                    atomicWeight={el.atomic_mass || el.atomicWeight || el.atomic_weight}
                    electronsPerShell={el.shells || el.electronsPerShell}
                    color={el.cpk_hex ? `#${el.cpk_hex}` : undefined}
                />
                </div>
            )
            })
        }
        </div>
    )
}