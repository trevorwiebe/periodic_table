import {useState} from "react"

import "./PeriodicTable.css"
import elementsData from "../periodic_table.json"

import PeriodicBlock from "./PeriodicBlock"
import Search from "./Search"

export default function PeriodicTable(){

    const [elements, setElements] = useState(elementsData.elements)

    // safe defaults
    const groups = 18

    const handleSearch = (query) => {
    const q = String(query || '').trim().toLowerCase();

    setElements((prev) =>
        prev.map((el) => ({
        ...el,
        visible: q === '' ? true : el.name.toLowerCase().includes(q),
        }))
    );
    };

    return (
        <div>
            <Search onSearch={handleSearch}/>
            <div
            className="PeriodicTable"
            style={{ gridTemplateColumns: `repeat(${groups}, 70px)`, gridAutoRows: '70px' }}
            >
            {
                elements.map(el => {
                const col = el.xpos || el.group || el.xpos
                const row = el.ypos || el.period

                const primaryColor = el.cpk_hex ?? "acaaaa"
                const backgroundColor = el.visible ? `#${primaryColor}FF` : `#${primaryColor}4D`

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
                            color={backgroundColor ?? "white"}
                        />
                    </div>
                )
                })
            }
            </div>
        </div>
    )
}