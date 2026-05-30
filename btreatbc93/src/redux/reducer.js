import { TOGGLE_SEAT, CHECKOUT } from './actionTypes';

// Tự động tạo dữ liệu cho 10 hàng (A-J), mỗi hàng 12 ghế (1-12)
const generateRows = () => {
  const rows = [];
  const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  
  letters.forEach(hang => {
    const danhSachGhe = [];
    for (let i = 1; i <= 12; i++) {
      danhSachGhe.push({
        soGhe: `${hang}${i}`,
        gia: 75000,
        // Giả lập vài ghế đã đặt sẵn ở hàng A (A11, A12)
        daDat: hang === 'A' && i > 10 
      });
    }
    rows.push({ hang, danhSachGhe });
  });
  return rows;
};

const initialState = {
  rows: generateRows(),
  selectedSeats: [] 
};

const seatReducer = (state = initialState, action) => {
  switch (action.type) {
    case TOGGLE_SEAT: {
      const { soGhe, gia, daDat } = action.payload;
      if (daDat) return state; 

      const isSelected = state.selectedSeats.some(s => s.soGhe === soGhe);
      const newSelected = isSelected
        ? state.selectedSeats.filter(s => s.soGhe !== soGhe)
        : [...state.selectedSeats, { soGhe, gia }];

      return { ...state, selectedSeats: newSelected };
    }
    case CHECKOUT: {
      if (state.selectedSeats.length === 0) return state;
      
      const bookedIds = state.selectedSeats.map(s => s.soGhe);
      const newRows = state.rows.map(row => ({
        ...row,
        danhSachGhe: row.danhSachGhe.map(seat =>
          bookedIds.includes(seat.soGhe) ? { ...seat, daDat: true } : seat
        )
      }));

      alert("Đặt vé thành công! 🎬");
      return { ...state, rows: newRows, selectedSeats: [] };
    }
    default:
      return state;
  }
};

export default seatReducer;