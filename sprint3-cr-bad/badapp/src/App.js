import logo from './logo.svg';
import TableClaims from './TableClaims';
import ClaimForm from './ClaimForm';
import './App.css';
import {useState, useEffect} from 'react'

/*function App() {
  return (
    <div className="App">
      <header className="App-header">
        getTable()
      </header>
    </div>
  );
} */



function App() {
  
  const [myData, setMyData] = useState()
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const data = await fetch('/claims')
    var holder = await data.json()


    console.log("Hold up", holder)

    setMyData(holder)

    setLoading(false)
  }

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return (
      <div className="App">
        <header className="App-header">
          <h1>Loading...</h1>
        </header>
      </div>
    );
  }

  console.log('I made it');
  console.log("Point 2", myData)
  return (
    <div className="App">
      <header className="App-header">
        <ClaimForm />
        <hr id="dividingLine" />
        <h1>Claims</h1>
        <TableClaims data={myData} />
      </header>
    </div>
  );

}

function GetData() {

  const [data, setData] = useState({})

  useEffect(() => {
    fetch('/claims')//.then(res => res.json())
    .then(data => console.log(data))
  }, [])

  console.log(fetch('/claims'))

}

export default App;



