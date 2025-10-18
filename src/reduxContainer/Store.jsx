import { createStore } from "redux"; // importing createStore from redux 
import BookReducer from "./BookReducer"; // importing reducer function from BookReducer file

const store = createStore(BookReducer); // creating store and passing reducer function because in BookReducer we are indirectly having state. and as store holds the state of the application so we need to pass the reducer function to the store and we create the store using createStore method

export default store; // exporting store as default


// rather than createStore we can also use configureStore from @reduxjs/toolkit. 