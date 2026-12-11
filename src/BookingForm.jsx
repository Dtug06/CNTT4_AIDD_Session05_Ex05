import {useEffect, useState} from 'react';

const empty = {roomId: '', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({initialRoomId}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({...empty, roomId: initialRoomId ? String(initialRoomId) : empty.roomId});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/rooms', {signal: controller.signal})
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (controller.signal.aborted) return;
        setRooms(data);
        setForm((previous) => ({
          ...previous,
          roomId: data.some((room) => String(room.id) === previous.roomId)
            ? previous.roomId : initialRoomId == null ? String(data[0]?.id ?? '') : '',
        }));
        if (!data.length) setMessage('Chưa có phòng họp nào.');
        else if (initialRoomId != null && !data.some((room) => room.id === initialRoomId)) {
          setMessage('Phòng đã chọn không còn trong danh sách. Vui lòng chọn lại.');
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) setMessage(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [initialRoomId]);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    if (!form.roomId || submitting) return;
    setSubmitting(true);
    setMessage('');
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      setMessage(response.ok ? 'Đã đặt phòng' : result.error || 'Không thể đặt phòng');
    } catch {
      setMessage('Không thể kết nối để đặt phòng.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit}>
      <label>
        Phòng
        <select disabled={loading || !rooms.length} {...field('roomId')}>
          <option value="" disabled>Chọn phòng</option>
          {rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}
        </select>
      </label>
      <label>Nội dung <input required {...field('title')} /></label>
      <label>Ngày <input type="date" {...field('date')} /></label>
      <label>Từ <input type="time" {...field('startTime')} /></label>
      <label>Đến <input type="time" {...field('endTime')} /></label>
      <button disabled={loading || !form.roomId || submitting}>Đặt phòng</button>
      <p role="status">{loading ? 'Đang tải danh sách phòng...' : message}</p>
    </form>
  );
}
