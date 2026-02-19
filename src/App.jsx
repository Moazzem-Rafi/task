import './App.css'
import Card from './components/Card'
import shoe from "/src/assets/shoeNew.png";
import cap from "/src/assets/capNew.png";

function App () {
  return (
    <>
    <div className="bg-amber-300 p-[300px] ">
      <div className=" flex gap-x-10 justify-center">
      <Card product={shoe}/>
      <Card product={shoe}/>
    </div>
    </div>
    </>
  )
}

export default App


