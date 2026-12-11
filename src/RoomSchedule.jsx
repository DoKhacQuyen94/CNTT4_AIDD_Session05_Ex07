import {useEffect, useState} from 'react';

const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const weekday = WEEKDAYS[new Date(year, month - 1, day).getDay()];
  return `${weekday}, ${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`;
}

export default function RoomSchedule() {
  const [rooms, setRooms] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [bookings, setBookings] = useState([]);
  const [roomsLoading, setRoomsLoading] = useState(true);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setRooms(data);
          setSelectedRoomId(data.length > 0 ? String(data[0].id) : '');
          setBookingsLoading(data.length > 0);
          setRoomsLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setRoomsLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedRoomId) {
      setBookings([]);
      setBookingsLoading(false);
      return undefined;
    }

    let active = true;
    setBookings([]);
    setBookingsLoading(true);
    setError('');
    fetch(`/api/bookings?roomId=${encodeURIComponent(selectedRoomId)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được lịch đặt phòng');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setBookings(data);
          setBookingsLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setBookingsLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [selectedRoomId]);

  if (roomsLoading) {
    return <p className="status-text">Đang tải danh sách phòng...</p>;
  }

  if (error && rooms.length === 0) {
    return <p className="error-text">{error}</p>;
  }

  if (rooms.length === 0) {
    return (
      <div className="empty-state">
        <p>Chưa có phòng họp nào để xem lịch.</p>
      </div>
    );
  }

  return (
    <section className="room-schedule" aria-label="Lịch theo phòng">
      <label className="room-schedule-filter">
        Chọn phòng
        <select
          value={selectedRoomId}
          onChange={(event) => {
            setBookings([]);
            setBookingsLoading(true);
            setError('');
            setSelectedRoomId(event.target.value);
          }}
        >
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>{room.name}</option>
          ))}
        </select>
      </label>
      {error && <p className="error-text" role="alert">{error}</p>}
      {error ? null : bookingsLoading ? (
        <p className="status-text">Đang tải lịch đặt phòng...</p>
      ) : bookings.length === 0 ? (
        <div className="empty-state">
          <p>Phòng này chưa có lịch đặt phòng.</p>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-info">
                <h2 className="booking-title">{booking.title}</h2>
                <p className="booking-room">Người đặt: {booking.owner}</p>
                <p className="booking-time">
                  {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
