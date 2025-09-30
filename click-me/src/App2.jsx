export default function Button() {
    return (
        <button>
            I don't do anything
        </button>
    );
}

//Puoi fare in modo che mostri un messaggio quando un utente fa clic seguendo questi tre passaggi:
//Dichiara una funzione chiamata all'interno del tuo componente.handleClickButton
//Implementa la logica all'interno di quella funzione (usa per mostrare il messaggio).alert
//Aggiungi al JSX.onClick={handleClick}<button>

export default function Button() {
    function handleClick() {
        alert('You clicked me!');
    }

    return (
        <button onClick={handleClick}>
            Click me
        </button>
    );
}

//handleClick è il gestore dell’evento click.


export default function Button() {
    function handleClick() {
        alert('You clicked me');
    }
    return (
        <button onClick={handClick}>
            Click me
        </button>
    );
}