// we create state of our application  in reducer
// state is an object
const initialState = {
    NumberOfBooks : 20
}
   

import {buyBook} from './BookTypes'; // import constants 

const BookReducer = (state = initialState, action) => {  // state bydefault value initialState
    switch(action.type){                                // in reducer we use switch because we can have multiple action types
        case buyBook:                                   //case for buyBook action type  we can even add more cases here like addBook for that in state.NumberOfBooks + 1 
            return {                                   // we return new state
                ...state,                               // we use spread operator to copy all properties of state object
                NumberOfBooks: state.NumberOfBooks - 1 //numOfBooks is decremented by 1 //reducer removed 1 book from state
            }
        default: return state                           // if action type not match then return current state
    }
}

export default BookReducer;                           // export reducer 

//reducer is a function which takes two parameter state and action
// state = initialState means if state is undefined then take initialState as default value
// action is an object which has type property   