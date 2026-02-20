import React from "react";

const Segundo2 = () => {
    const saludo2 = "Hola desde el componente Segundo2";
    function mostrarsaludo2() {
        alert(saludo2);
    }

    return (
        <div>
            <h1>{saludo2}</h1>
           {mostrarsaludo2()}
        </div>
    );
}

export default Segundo2;