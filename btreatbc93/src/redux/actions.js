import { TOGGLE_SEAT, CHECKOUT } from './actionTypes';

export const toggleSeat = (seat) => ({
  type: TOGGLE_SEAT,
  payload: seat
});

export const checkout = () => ({
  type: CHECKOUT
});