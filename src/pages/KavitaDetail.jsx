import React from "react";
import { useParams } from "react-router-dom";
function KavitaDeatil(){
    const {id} = useParams();
    const kavitaList = JSON.parse(localStorage.getItem("kavita")) ||[];

    const kavita = kavitaList.find((item)=>item.id === id);
    if(!kavita){
        return <h2>KAVITA NOT FOUND</h2>
    }

    return(
        <div className="container">
            <h1>{kavita.title}</h1>
            <p className="date">{kavita.date}</p>
            <p className="kavita-text">{kavita.content}</p>
        </div>
    )
}
export default KavitaDeatil