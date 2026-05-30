import { createStore } from 'redux';
import seatReducer from './reducer';

const store = createStore(seatReducer);

export default store;