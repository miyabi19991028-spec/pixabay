import { useRef, useState } from 'react'
import './App.css'
import ImageGallery from './assets/components/ImageGallery'

function App() {

  const [fetchData, setFetchData] = useState([])
  const ref = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(ref.current.value);

    const endpointURL =
    `https://pixabay.com/api/?key=53855625-eb0cdf7f7a20d1f2e4c1b5d3a&q= ${ref.current.value} &image_type=photo`

    fetch(endpointURL)
    .then((res) => {
      return res.json();
    })
    .then((data) => {
      console.log(data.hits);
      setFetchData(data.hits);

    })
  }


  return (
    <>
    <div className="container">
      <h2>My Pixabay</h2>
      <form onSubmit={(e) => handleSubmit(e)}>
        <input 
        type="text" 
        placeholder='画像を探す'
        ref={ref}
        />
      </form>
      <ImageGallery fetchData={fetchData} />

    </div>
      
    </>
  )
}

export default App
