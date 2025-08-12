import React from 'react'
import { HiOutlineStar, HiStar } from 'react-icons/hi2';
import { IoStarOutline } from "react-icons/io5";

const CurrencyDropDown = ({
  currencies,
  currency,
  setCurrency,
  favorites,
  handleFavorite,
  title = "",
}) => {

  const isFavorite = curr=>favorites.includes(curr)

  return (
    <div>
      <label htmlFor={title}
      className='block text-sm font-medium text-gray-900'
      >{title}
      </label>

      <div className='mt-1 relative'>
        <select value={currency} onChange={(e)=>setCurrency(e.target.value)} className='w-full p-2 border border-gray-300 shadow-md rounded-md
        focus:outline-none focus:ring-2 focus:ring-black'>
         
         {favorites.map((currency) => {
            return (<option className='bg-gray-300' value={currency} key={currency}>
              {currency}
            </option>
            );
          })}
          <hr />
          {currencies
          ?.filter((curr) => !favorites.includes(curr))
          .map((currency) => {
            return (<option value={currency} key={currency}>
              {currency}
            </option>
            );
          })}
        </select>

        <button 
        onClick={() => handleFavorite(currency)}
        className='absolute inset-y-0 right-0 pr-5 flex items-center
        text-sm leading-5'>
          {isFavorite(currency) ? <HiStar /> : <HiOutlineStar />}
        </button>
      </div>
    </div>
  )
}

export default CurrencyDropDown