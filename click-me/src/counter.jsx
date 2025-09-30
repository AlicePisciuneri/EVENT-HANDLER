import { useState } from "react";

export default function Counter() { //inizializziamo uno state counter da 0
    const [counter, setcount] = useState(0)

    const increment = () => {
        setCounter(counter + 1); //aggiorna lo stato 
    };


    //let counter = 0;

    //function handleClick() {
    //console.log("Clicked");
    //counter++;
    //console.log(counter);
    //}

    return (
        <div className="counter">
            <p> Il contatore vale :{counter}</p>

            <button onClick={increment}> s
            </button>
        </div>
    );
}
