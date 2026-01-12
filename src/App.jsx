import "./App.css";
import Counter from "./component/Counter";
import Player from "./component/Player";

function App() {
  // function clickBtn (){
  //   alert('Iam Clicked')
  // }
  const AddNumber = (num) => {
    const newNumber = num + 5;
    alert(newNumber);
  };
  return (
    <>
      <button
        onClick={() => {
          AddNumber(15);
        }}
      >
        Click Me
      </button>
     <Counter></Counter>
     <Player></Player>
    </>
  );
}

export default App;
