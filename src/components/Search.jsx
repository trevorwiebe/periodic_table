import {useState} from "react"

import "./Search.css"

export default function Search({onSearch}){

    const [query, updateQuery] = useState()

    const onChange = (e) => {
        const inpt = e.target.value
        updateQuery(inpt)
        onSearch(inpt)
    }

    return (
        <input className="Search" placeholder="Search" value={query} onChange={onChange}/>
    )
}