import React from "react";
import bancos from "./bancos";

const Tercer = () => {

    return (
        <div>
            <h1>Lista de bancos</h1>
            {bancos.map(banco => (
                <ul>
                    {banco.map((b) => (
                        <li key={b.id}>
                            {b.id} - {b.name} — {b.country}
                        </li>
                    ))}
                </ul>
            ))}
        </div>
    )
};

export default Tercer;
