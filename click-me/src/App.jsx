
function App() {
  // funzione dichiarata separatamente
  const handleClick = () => {
    console.log("Clicked the first button");
  };

  return (
    <>
      <button onClick={handleClick}>
        Click me
      </button>

      <button onClick={() => alert("Clicked the other button")}>
        Click Me again
      </button>

      <button onClick={function () {
        console.log("clicked function declaration");
      }}>
        Click Me again two
      </button>
    </>
  );
}

export default App;


