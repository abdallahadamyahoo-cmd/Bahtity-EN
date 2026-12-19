const STORAGE_KEY = 'bahtity_bookings';
const bookingForm = document.getElementById('bookingForm');
const statusMsg = document.getElementById('statusMsg');
const savedBookingsContainer = document.getElementById('savedBookingsContainer');

function getBookings() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function saveBookings(bookings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

function renderBookings() {
  const bookings = getBookings();
  savedBookingsContainer.innerHTML = '';

  if (bookings.length === 0) {
    return;
  }

  bookings.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = 'booking-item';
    div.innerHTML = `
      <div class="booking-item-info">
        <strong>${item.studentName} - ${item.gradeLevel}</strong>
        <span>${item.planType} | ${item.attendanceType} | هاتف الطالب: ${item.studentPhone}</span>
      </div>
      <button type="button" class="btn-delete" onclick="deleteBooking(${index})">حذف</button>
    `;
    savedBookingsContainer.appendChild(div);
  });
}

window.deleteBooking = function (index) {
  const bookings = getBookings();
  bookings.splice(index, 1);
  saveBookings(bookings);
  renderBookings();
};

bookingForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const newBooking = {
    studentName: document.getElementById('studentName').value.trim(),
    studentPhone: document.getElementById('studentPhone').value.trim(),
    parentPhone: document.getElementById('parentPhone').value.trim(),
    gradeLevel: document.getElementById('gradeLevel').value,
    planType: document.getElementById('planType').value,
    attendanceType: document.getElementById('attendanceType').value
  };

  const bookings = getBookings();
  bookings.push(newBooking);
  saveBookings(bookings);

  bookingForm.reset();
  statusMsg.textContent = 'تم حفظ بيانات الحجز بنجاح.';
  statusMsg.style.display = 'block';
  renderBookings();
});

renderBookings();
