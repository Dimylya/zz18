import { useState } from "react";

function PasswordToggle () {

    const [text, setText] = useState();
    const [passwordShow, setPasswordShow] = useState(false);

    return(
    <>
        <input 
        onInput={(e)=> setText(e.target.value)}
        type= {passwordShow ? 'text' : 'password'} 
        placeholder='Введите пароль ' />

        <button onClick={()=> setPasswordShow(!passwordShow)}> {passwordShow ? 'скрыть' : 'показать'} </button>
    </>
    )
}

export default PasswordToggle;