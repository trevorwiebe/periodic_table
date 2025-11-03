import {useState} from "react"

import "./PeriodicTable.css"
import elementsData from "../periodic_table.json"

import PeriodicBlock from "./PeriodicBlock"
import Search from "./Search"
import ShowElement from "./ShowElement"

export default function PeriodicTable(){

    const [elements, setElements] = useState(elementsData.elements);
    const [shownElement, setShownElement] = useState({});

    // safe defaults
    const groups = 18

    const handleSearch = (query) => {
        const q = String(query || '').trim().toLowerCase();
        setElements((prev) =>
            prev.map((el) => ({
            ...el,
            visible: el.name.toLowerCase().includes(q),
            }))
        );
    };

    const onClicked = (number) => {
        const elementToShow = elements.filter((el) => el.number === number)[0]
        setShownElement(elementToShow)
    }

    const onClose = () => {
        setShownElement({})
    }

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
                            number={el.number}
                            atomicNumber={el.number || el.atomicNumber || el.atomic_number}
                            symbol={el.symbol}
                            name={el.name}
                            atomicWeight={el.atomic_mass || el.atomicWeight || el.atomic_weight}
                            electronsPerShell={el.shells || el.electronsPerShell}
                            color={backgroundColor ?? "white"}
                            onHandleClick={onClicked}
                        />
                    </div>
                )
                })
            }
            </div>
            <ShowElement element={shownElement} onClose={onClose}/>
        </div>
    )
}