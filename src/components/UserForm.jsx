/* eslint-disable no-unused-vars */
import React, {useState, useContext} from "react";
import { UserContext } from "./UserContext";

export default function UserForm() {
    const [inputName, setInputName] = useState("");
    const {setName} = useContext(UserContext);

    function handleSumbmit(e) {
        e.preventDefault();
        setName(inputName); //set the name in context
        window.history.pushState({},'','/quiz' ); //change de url without reloading
        const navEvent = new PopStateEvent('popstate'); 
        window.dispatchEvent(navEvent); //dispatch the navegation event
    }

    return(
        <form onSubmit={handleSumbmit}>
            <label htmlFor="name">Enter your name: </label>
            <input
                id="name"
                type="text"
                value={inputName}
                onChange={function(e) {
                    setInputName(e.target.value);
                }}
                required
            />
            <button type="submit">Start Quiz</button>
        </form>
    );
}