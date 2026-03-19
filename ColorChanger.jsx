import { useState } from "react";

function ColorChanger () {
    const [color, setColor] = useState('white');

    return (
        <div className="" style={{
            padding: '20px',
            backgroundColor: color,
            border: '1px solid #ccc' 

        }}>
            <h2>Цвет фона: {color} </h2>
            <button onClick={()=> setColor('red')}>Красный</button>
            <button onClick={()=> setColor('blue')}>Синий</button>
        </div>
    )
}

export default ColorChanger;