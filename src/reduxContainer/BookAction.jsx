// BookAction is action creator
// to create action we use function
//so we write function which return js object 

import {buyBook} from './BookTypes'; // import constants
export  function purchase_book(){
    return {
        type: buyBook                       // action object has type property which is constant value imported from BookTypes files
    }
}

