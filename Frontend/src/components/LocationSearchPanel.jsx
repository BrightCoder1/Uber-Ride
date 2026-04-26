import React from 'react'

const LocationSearchPanel = ({ setVehicalPanel, setPanelOpen }) => {

  const locations = [
    "24B, Near Kaporta, Najibabad, Bijnor, U.P",
    "22B, Near Hospital, Bijnor, U.P",
    "24B, Near Kolkata house, Bijnor, U.P",
    "2B, Near Sharma Cafe, Najibabad, Bijnor, U.P"
  ]

  return (
    <>
      {locations.map((loc, index) => (
        <div
          key={index}
          onClick={() => {
            setVehicalPanel(true)
            setPanelOpen(false)
          }}
          className='flex gap-4 items-center my-2 justify-start border-2 p-2 rounded-xl border-gray-100 active:border-black cursor-pointer'
        >
          <h2 className='bg-[#eee] p-2 rounded-full w-10 h-10 flex items-center justify-center'>
            <i className="ri-map-pin-fill text-xl"></i>
          </h2>
          <h4 className='font-normal'>{loc}</h4>
        </div>
      ))}
    </>
  )
}

export default LocationSearchPanel