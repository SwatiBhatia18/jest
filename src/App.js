import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  const [data, setData] = useState("")
  const [data1, setData1] = useState("")


  const handleInputChange = (e) => {
     setData(e.target.value + " test")
  }


  return (
    <div className="App">
      <p>This is for testing dd</p>
      <input type='text' placeholder='Enter Username' name='username' id='userId' value={data} onChange={handleInputChange}/>
      <button onClick={()=> setData1("expected output")}>Click Me</button>
      <p>{data1}</p>
      {/* <img src='https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' title='image testing' alt='swati'/> */}
    </div>
  );
}

export default App;
