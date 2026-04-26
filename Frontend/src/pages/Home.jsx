import React, { useRef, useState } from 'react'
import { useGSAP } from "@gsap/react"
import gsap from 'gsap'
import 'remixicon/fonts/remixicon.css'
import LocationSearchPanel from '../components/LocationSearchPanel'

const Home = () => {
  const [pickup, setPickup] = useState('')
  const [destination, setDestination] = useState('')
  const [panelOpen, setPanelOpen] = useState(false)

  const panelRef = useRef(null)
  const panelCloseRef = useRef(null)

  const [vehicalPanel, setVehicalPanel] = useState(false)
  const vehicalPanelRef = useRef(null)

  const submitHandler = (e) => {
    e.preventDefault()
  }

  useGSAP(() => {
    if (panelOpen) {
      gsap.to(panelRef.current, {
        height: '70%',
        padding: 24,
        duration: 0.4
      })
      gsap.to(panelCloseRef.current, {
        opacity: 1
      })
    } else {
      gsap.to(panelRef.current, {
        height: '0%',
        padding: 0,
        duration: 0.4
      })
      gsap.to(panelCloseRef.current, {
        opacity: 0
      })
    }
  }, [panelOpen])

  useGSAP(() => {
    if (vehicalPanel) {
      gsap.to(vehicalPanelRef.current, {
        y: 0,
        duration: 0.4
      })
    } else {
      gsap.to(vehicalPanelRef.current, {
        y: '100%',
        duration: 0.4
      })
    }
  }, [vehicalPanel])

  return (
    <div
      className='h-screen relative'
      onClick={() => {
        if (vehicalPanel) setVehicalPanel(false)
      }}
    >

      {/* Logo */}
      <img className='w-16 absolute left-5 top-5 z-10' src="/logo.png" alt="" />

      {/* 🗺️ Map */}
      <div className="h-screen w-screen relative z-0">
        <img className='h-full w-full object-cover' src="/map.png" alt="" />
      </div>

      {/* Bottom Panel */}
      <div className='flex flex-col justify-end absolute h-screen top-0 w-full'>

        {/* Input Section */}
        <div className='h-[30%] p-5 bg-white relative z-10'>
          <h5
            ref={panelCloseRef}
            onClick={() => setPanelOpen(false)}
            className='absolute right-3 text-2xl top-3 cursor-pointer'
          >
            <i className="ri-arrow-down-s-line"></i>
          </h5>

          <h4 className='text-2xl font-semibold'>Find a trip</h4>

          <form onSubmit={submitHandler}>
            <div className="absolute h-16 w-1 top-[50%] rounded-full left-10 bg-gray-900"></div>

            <input
              className='bg-[#eee] px-12 py-2 text-base rounded-lg w-full mt-5'
              type="text"
              placeholder='Add a pick-up location'
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              onClick={() => setPanelOpen(true)}
            />

            <input
              className='bg-[#eee] px-12 py-2 text-base rounded-lg w-full mt-3'
              type="text"
              placeholder='Enter your destination'
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              onClick={() => setPanelOpen(true)}
            />
          </form>
        </div>

        {/* 📍 Location Search Panel */}
        <div ref={panelRef} className='bg-white h-0 overflow-hidden z-10'>
          <LocationSearchPanel
            setPanelOpen={setPanelOpen}
            setVehicalPanel={setVehicalPanel}
          />
        </div>
      </div>

      {/* 🚗 Vehicle Panel */}
      <div
        ref={vehicalPanelRef}
        onClick={(e) => e.stopPropagation()} // ❗ Prevent closing when clicking inside
        className="fixed w-full bottom-0 px-3 bg-white py-8 z-50 translate-y-full"
      >
        <h4 className='text-xl font-semibold mb-5'>Choose a Vehicle</h4>

        {/* Car */}
        <div className='border-2 border-black rounded-xl w-full flex items-center justify-between p-3 mb-3'>
          <img className='h-12' src="/car.png" alt="" />
          <div className='w-1/2'>
            <h4 className='font-medium text-base'>
              Car <span><i className="ri-user-fill"></i>4</span>
            </h4>
            <h5 className='text-sm'>2 mins away</h5>
            <p className='text-xs text-gray-600'>Affordable rides</p>
          </div>
          <h2 className='text-lg font-semibold'>₹190</h2>
        </div>

        {/* Auto */}
        <div className='border-2 border-black rounded-xl w-full flex items-center justify-between p-3 mb-3'>
          <img className='h-12' src="/Auto.png" alt="" />
          <div className='w-1/2'>
            <h4 className='font-medium text-base'>
              Auto <span><i className="ri-user-fill"></i>3</span>
            </h4>
            <h5 className='text-sm'>2 mins away</h5>
            <p className='text-xs text-gray-600'>Affordable rides</p>
          </div>
          <h2 className='text-lg font-semibold'>₹150</h2>
        </div>

        {/* Bike */}
        <div className='border-2 border-black rounded-xl w-full flex items-center justify-between p-3'>
          <img className='h-12' src="/bike.png" alt="" />
          <div className='w-1/2'>
            <h4 className='font-medium text-base'>
              Bike <span><i className="ri-user-fill"></i>1</span>
            </h4>
            <h5 className='text-sm'>2 mins away</h5>
            <p className='text-xs text-gray-600'>Affordable rides</p>
          </div>
          <h2 className='text-lg font-semibold'>₹110</h2>
        </div>

      </div>
    </div>
  )
}

export default Home