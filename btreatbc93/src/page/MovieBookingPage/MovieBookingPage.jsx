import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleSeat, checkout } from '../../redux/actions';
import './MovieBookingPage.css';

const MovieBookingPage = () => {
  const [customerName, setCustomerName] = useState('');
  const [numberOfSeats, setNumberOfSeats] = useState(2);
  const [isSelecting, setIsSelecting] = useState(false);

  const rows = useSelector(state => state.rows);
  const selectedSeats = useSelector(state => state.selectedSeats);
  const dispatch = useDispatch();

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.gia, 0);

  const handleStartSelecting = () => {
    if (!customerName.trim()) {
      alert('Vui lòng nhập tên!');
      return;
    }
    setIsSelecting(true);
  };

  const handleConfirmSelection = () => {
    if (selectedSeats.length === 0) {
      alert('Vui lòng chọn ghế!');
      return;
    }
    dispatch(checkout());
    setIsSelecting(false);
    setCustomerName('');
    setNumberOfSeats(2);
  };

  return (
    <div className="bookingMovie">
      <div className="main-container">
        <div className="seats-section">
          <h1 className="main-title">ĐẶT VÉ XEM PHIM CYBERLEARN.VN</h1>
          
          {/* Form nhập thông tin */}
          <div className="booking-form">
            <div className="form-group">
              <label>Name *</label>
              <input 
                type="text" 
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nhập tên của bạn"
                disabled={isSelecting}
              />
            </div>
            <div className="form-group">
              <label>Number of Seats *</label>
              <input 
                type="number" 
                value={numberOfSeats}
                onChange={(e) => setNumberOfSeats(parseInt(e.target.value))}
                min="1"
                max="10"
                disabled={isSelecting}
              />
            </div>
            {!isSelecting ? (
              <button className="btn-start" onClick={handleStartSelecting}>
                Start Selecting
              </button>
            ) : (
              <div className="selecting-info">
                Please Select your Seats NOW!
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="legend-inline">
            <div className="legend-item">
              <div className="legend-box selected"></div>
              <span>Selected Seat</span>
            </div>
            <div className="legend-item">
              <div className="legend-box booked"></div>
              <span>Reserved Seat</span>
            </div>
            <div className="legend-item">
              <div className="legend-box available"></div>
              <span>Empty Seat</span>
            </div>
          </div>

          {/* Screen */}
          <div className="screen-container">
            <div className="screen"></div>
            <div className="screen-direction">SCREEN THIS WAY</div>
          </div>

          {/* Seat Rows - Chia làm 2 khối */}
          <div className="all-rows">
            {rows.map((row, index) => (
              <div key={index} className="row-container">
                <div className="firstChar">{row.hang}</div>
                <div className="seats-wrapper">
                  {/* Khối trái: Ghế 1-5 */}
                  <div className="seat-block">
                    {row.danhSachGhe.slice(0, 5).map((seat) => {
                      const isSelected = selectedSeats.some(s => s.soGhe === seat.soGhe);
                      return (
                        <button
                          key={seat.soGhe}
                          className={
                            seat.daDat ? 'gheDuocChon' :
                            isSelected ? 'gheDangChon' :
                            'ghe'
                          }
                          onClick={() => dispatch(toggleSeat(seat))}
                          disabled={seat.daDat || !isSelecting}
                        >
                          {seat.soGhe.replace(row.hang, '')}
                        </button>
                      );
                    })}
                  </div>
                  
                  {/* Khối phải: Ghế 6-12 */}
                  <div className="seat-block">
                    {row.danhSachGhe.slice(5, 12).map((seat) => {
                      const isSelected = selectedSeats.some(s => s.soGhe === seat.soGhe);
                      return (
                        <button
                          key={seat.soGhe}
                          className={
                            seat.daDat ? 'gheDuocChon' :
                            isSelected ? 'gheDangChon' :
                            'ghe'
                          }
                          onClick={() => dispatch(toggleSeat(seat))}
                          disabled={seat.daDat || !isSelecting}
                        >
                          {seat.soGhe.replace(row.hang, '')}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Confirm Button */}
          {isSelecting && (
            <button className="btn-confirm" onClick={handleConfirmSelection}>
              Confirm Selection
            </button>
          )}

          {/* Summary Table */}
          <div className="summary-table-container">
            <table className="summary-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Number of Seats</th>
                  <th>Seats</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{customerName || '-'}</td>
                  <td>{selectedSeats.length}</td>
                  <td>{selectedSeats.map(s => s.soGhe).join(', ') || '-'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel - Giữ nguyên */}
        <div className="booking-panel">
          <h2 className="panel-title">DANH SÁCH GHẾ BẠN CHỌN</h2>
          
          <div className="legend">
            <div className="legend-item">
              <div className="legend-box booked"></div>
              <span>Chỗ đã đặt</span>
            </div>
            <div className="legend-item">
              <div className="legend-box selected"></div>
              <span>Chỗ đang chọn</span>
            </div>
            <div className="legend-item">
              <div className="legend-box available"></div>
              <span>Chỗ chưa đặt</span>
            </div>
          </div>

          <div className="seats-table-container">
            <table className="seats-table">
              <thead>
                <tr>
                  <th>Số ghế</th>
                  <th>Giá</th>
                  <th>Hủy</th>
                </tr>
              </thead>
              <tbody>
                {selectedSeats.map((seat, index) => (
                  <tr key={index}>
                    <td>{seat.soGhe}</td>
                    <td>{seat.gia.toLocaleString('vi-VN')}đ</td>
                    <td>
                      <button 
                        className="btn-cancel"
                        onClick={() => dispatch(toggleSeat(seat))}
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
                {selectedSeats.length === 0 && (
                  <tr>
                    <td colSpan="3" className="no-seats">Chưa chọn ghế nào</td>
                  </tr>
                )}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="2"><strong>Tổng tiền:</strong></td>
                  <td><strong>{totalPrice.toLocaleString('vi-VN')}đ</strong></td>
                </tr>
              </tfoot>
            </table>
          </div>

          <button 
            className="btn-checkout"
            onClick={handleConfirmSelection}
            disabled={selectedSeats.length === 0 || !isSelecting}
          >
            ĐẶT VÉ
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieBookingPage;