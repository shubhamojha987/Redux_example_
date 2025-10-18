import React from 'react'
import { useSelector} from 'react-redux' // importing useSelector  from react-redux
import { useDispatch } from 'react-redux'  // importing useDispatch from react-redux
import { purchase_book } from './BookAction' // importing action creator function from BookAction file

function BookContainer() {
  const noOfBooks = useSelector((state) => state.NumberOfBooks) // accessing books from the Redux store
  const dispatch = useDispatch() // using useDispatch hook to dispatch actions
  return (
    <div>
        <h1>Number of Books : {noOfBooks}</h1>   {/* displaying number of books */}
        <button onClick={() => dispatch(purchase_book())}>Buy Book</button>  {/* dispatching purchase_book action on button click */}
    </div>
  )
}

export default BookContainer
