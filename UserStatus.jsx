import { useState } from "react"

function UserStatus () {

    const [toogleStatus, setToggleStatus] = useState('Онлайн');

    return (
        <div className="">
            <p>Пользователь: <strong>Анна</strong> — статус: {toogleStatus} </p>
            <button onClick={()=> toogleStatus === "Онлайн" ? setToggleStatus('Офлайн') : setToggleStatus('Онлайн')}>Переключить статус</button>
        </div>
    )

}
export default UserStatus;