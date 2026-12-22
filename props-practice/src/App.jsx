import './App.css'
import Card from './component/card'

function App() {
  return (
    <>
      <h1 className='props-h1'>KRISHAND STORE</h1>
      <div className='props-container'>
        <Card
          img="https://i.pinimg.com/originals/af/e2/d4/afe2d45ea7b4559fe288fbf5dd298174.png"
          name="Perfume"
          rate="4.75"
          price="5000"
        />

        <Card
          img="https://i.pinimg.com/736x/a3/2e/ba/a32eba38d63fa345efc37e26855d0c56.jpg"
          name="Badminton Bat"
          rate="4.95"
          price="15000"
        />

        <Card
          img="https://i.pinimg.com/1200x/58/e6/45/58e6454cce3dd044b89ba39a302526fa.jpg"
          name="Cooling Glass"
          rate="4.56"
          price="12000"
        />

        <Card
          img="https://i.pinimg.com/736x/42/09/d5/4209d5f82f412df07a903d69f593e23e.jpg"
          name="Shoe Formals"
          rate="4.8"
          price="20000"
        />
      </div>
    </>
  )
}

export default App
