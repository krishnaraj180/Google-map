import './App.css'
import LocationSearch from './Componets/LocationSearch'
import Maps from './Componets/Maps'
import type { Place } from './Componets/api/place';
import { useState } from 'react';

function App() {

  const [place, setPlace] = useState<Place | null>(null)
  
    return (
    <>
      <div className='h-screen w-screen grid grid-cols-12'>
        <div className='col-span-3 p-2'>
          <LocationSearch onPlaceClick={(p)=>setPlace(p)}/>
        </div>
        <div className='col-span-9 p-2'>
          <Maps place={place}/>
        </div>
      </div>
      
    </>
  )
}


export default App
