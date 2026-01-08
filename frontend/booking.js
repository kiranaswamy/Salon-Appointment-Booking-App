// let selectedSalon = null;
// let selectedService = null;


// const salons = [
//   { id: 1, name: "Glow Salon", ownerId: 101, location: "Bangalore", services: "Haircut, Facial, Spa" },
//   { id: 2, name: "Style Hub", ownerId: 102, location: "Bangalore", services: "Beard Trim, Haircut" },
//   { id: 3, name: "Elite Cuts", ownerId: 103, location: "Mysore", services: "Hair Coloring, Spa" },
//   { id: 4, name: "Urban Look", ownerId: 104, location: "Chennai", services: "Haircut, Grooming" }
// ];


// const services = [
//   { id: 1, name: "Haircut", price: 300, duration: 30 },
//   { id: 2, name: "Facial", price: 800, duration: 60 },
//   { id: 3, name: "Spa", price: 1500, duration: 90 },
//   { id: 4, name: "Beard Trim", price: 250, duration: 20 },
//   { id: 5, name: "Hair Coloring", price: 1200, duration: 90 },
//   { id: 6, name: "Grooming", price: 500, duration: 45 }
// ];

// const SLOT_MAP = {
//   1: [ 
//     { date: "2026-01-10", time: "10:00 AM" },
//     { date: "2026-01-10", time: "11:00 AM" },
//     { date: "2026-01-11", time: "09:30 AM" },
//     { date: "2026-01-11", time: "11:30 AM" },
//   ],
//   2: [
//     { date: "2026-01-10", time: "10:00 AM" },
//     { date: "2026-01-10", time: "12:00 PM" },
//     { date: "2026-01-10", time: "03:30 PM" },
//     { date: "2026-01-10", time: "06:00 PM" }
//   ],
//   3: [
//     { date: "2026-01-10", time: "09:00 AM" },
//     { date: "2026-01-10", time: "11:00 AM" },
//     { date: "2026-01-10", time: "01:00 PM" },
//     { date: "2026-01-10", time: "04:00 PM" }
//   ]
// };




// let bookings = [];

// const salonDiv = document.getElementById("salonCards");
// const serviceDiv = document.getElementById("serviceCards");
// const bookingDiv = document.getElementById("bookingCards");


// function renderSalons() {
//   salonDiv.innerHTML = "";
//   salons.forEach(salon => {
//     const card = document.createElement("div");
//     card.className = "salon-card";

//     card.innerHTML = `
//       <h3>${salon.name}</h3>
//       <p>${salon.location}</p>
//       <p><strong>Services:</strong> ${salon.services}</p>
//       <button>Select Salon</button>
//     `;

//     card.querySelector("button").onclick =async () => {
//       selectedSalon = salon;
//       selectedService = null; // reset service when new salon selected
//       renderSalons();
//       renderServices();

//       try {
//         const res = await fetch("http://localhost:3000/api/salon", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             name: salon.name,
//             ownerId: salon.ownerId,
//             location: salon.location,
//             services: salon.services
//           })
//         });

//         const data = await res.json();
//         if (res.ok) {
//           console.log("Salon stored in DB:", data.salon);
//         } else {
//           console.error("Failed to store salon:", data);
//         }
//       } catch (err) {
//         console.error("Error storing salon:", err);
//       }
//     };

//     if (selectedSalon && selectedSalon.id === salon.id) card.classList.add("selected");

//     salonDiv.appendChild(card);
//   });
// }

// // Render Services based on selected salon
// function renderServices() {
//   serviceDiv.innerHTML = "<h3>Select Service</h3>";

//   if (!selectedSalon) {
//     serviceDiv.innerHTML += "<p>Please select a salon first</p>";
//     return;
//   }

//   // Get array of service names offered by this salon
//   const salonServiceNames = selectedSalon.services.split(",").map(s => s.trim());

//   // Filter services
//   const availableServices = services.filter(s => salonServiceNames.includes(s.name));

//   availableServices.forEach(service => {
//     const card = document.createElement("div");
//     card.className = "service-card";

//     card.innerHTML = `
//       <p>${service.name}</p>
//       <p>₹${service.price} | ${service.duration} min</p>
//       <button>Select</button>
//     `;

//     card.querySelector("button").onclick = async() => {
//       selectedService = service;
//       renderServices();
//         try {
//         const res = await fetch("http://localhost:3000/api/service", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             name: service.name,
//             price: service.price,
//             duration: service.duration,
//             salonId:selectedSalon.id
//           })
//         });

//         const data = await res.json();
//         if (res.ok) {
//           console.log("Salon stored in DB:", data.service);
//         } else {
//           console.error("Failed to store salon:", data);
//         }
//       } catch (err) {
//         console.error("Error storing salon:", err);
//       }
//     };

//     if (selectedService && selectedService.id === service.id) card.classList.add("selected");

//     serviceDiv.appendChild(card);
//   });
// }

// // Book Appointment
// document.getElementById("bookBtn").onclick = async () => {
//   const date = document.getElementById("date").value;
//   const time = document.getElementById("time").value;

//   if (!selectedSalon || !selectedService || !date || !time) {
//     alert("Select salon, service, date & time");
//     return;
//   }

//   const CURRENT_USER_ID = localStorage.getItem("userId");
//   const token = localStorage.getItem("token");

//   const newBooking = {
//     userId: CURRENT_USER_ID,
//     salonId: selectedSalon.id,
//     serviceId: selectedService.id,
//     date,
//     time,
//     status: "confirmed"
//   };

//   try {
//     const res = await fetch("http://localhost:3000/api/booking", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${token}`
//       },
//       body: JSON.stringify(newBooking)
//     });

//     const data = await res.json();

//     if (data.success) {
//       bookings.unshift({ ...data.booking,
//   salon: selectedSalon.name,
//   service: selectedService.name}); // push the booking returned from backend
//       renderBookings();
//     } else {
//       alert("Failed to book salon");
//     }
//   } catch (err) {
//     console.error(err);
//     alert("Error booking salon");
//   }
// };


// // Render Booking Cards
// function renderBookings() {
//   bookingDiv.innerHTML = "";

//   bookings.forEach(booking => {
//     const card = document.createElement("div");
//     card.className = "booking-card";
//     if (booking.status === "cancelled") card.classList.add("cancelled");

//     card.innerHTML = `
//       <h3>Salon: ${booking.salon}</h3>
//       <p>Service: ${booking.service}</p>
//       <p>Date: ${booking.date}</p>
//       <p>Time: ${booking.time}</p>
//       <p>Status: <span>${booking.status}</span></p>
//       ${
//         booking.status !== "cancelled"
//           ? `<button class="cancel-btn">Cancel</button>`
//           : ""
//       }
//     `;

//     const cancelBtn = card.querySelector(".cancel-btn");
//     if (cancelBtn) {
//       cancelBtn.onclick = () => {
//         booking.status = "cancelled";
//         renderBookings();
//       };
//     }

//     bookingDiv.appendChild(card);
//   });
// }

// // Initial render
// renderSalons();
// renderServices();
// renderBookings();


let selectedSalon = null;
let selectedService = null;
let selectedSlot = null;
let isReallotMode = false;


const salons = [
  { id: 1, name: "Glow Salon", ownerId: 101, location: "Bangalore", services: "Haircut, Facial, Spa" },
  { id: 2, name: "Style Hub", ownerId: 102, location: "Bangalore", services: "Beard Trim, Haircut" },
  { id: 3, name: "Elite Cuts", ownerId: 103, location: "Mysore", services: "Hair Coloring, Spa" },
  { id: 4, name: "Urban Look", ownerId: 104, location: "Chennai", services: "Haircut, Grooming" }
];

const services = [
  { id: 1, name: "Haircut", price: 300, duration: 30 },
  { id: 2, name: "Facial", price: 800, duration: 60 },
  { id: 3, name: "Spa", price: 1500, duration: 90 },
  { id: 4, name: "Beard Trim", price: 250, duration: 20 },
  { id: 5, name: "Hair Coloring", price: 1200, duration: 90 },
  { id: 6, name: "Grooming", price: 500, duration: 45 }
];

// SLOT_MAP updated to include date + time in arrays
const SLOT_MAP = {
  1: [
    { date: "2026-01-10", time: "10:00 AM" },
    { date: "2026-01-10", time: "11:00 AM" },
    { date: "2026-01-10", time: "02:00 PM" },
    { date: "2026-01-10", time: "04:00 PM" },
    { date: "2026-01-11", time: "09:30 AM" },
    { date: "2026-01-11", time: "11:30 AM" },
    { date: "2026-01-11", time: "03:00 PM" },
    { date: "2026-01-11", time: "05:00 PM" }
  ],
  2: [
    { date: "2026-01-10", time: "10:00 AM" },
    { date: "2026-01-10", time: "12:00 PM" },
    { date: "2026-01-10", time: "03:30 PM" },
    { date: "2026-01-10", time: "06:00 PM" }
  ],
  3: [
    { date: "2026-01-10", time: "09:00 AM" },
    { date: "2026-01-10", time: "11:00 AM" },
    { date: "2026-01-10", time: "01:00 PM" },
    { date: "2026-01-10", time: "04:00 PM" }
  ]
};

function convertTo24Hour(timeStr) {
  const [time, modifier] = timeStr.split(" ");
  let [hours, minutes] = time.split(":");
  if (modifier === "PM" && hours !== "12") hours = parseInt(hours) + 12;
  if (modifier === "AM" && hours === "12") hours = 0;
  hours = hours.toString().padStart(2, "0");
  return `${hours}:${minutes}:00`;
}


let bookings = [];

const salonDiv = document.getElementById("salonCards");
const serviceDiv = document.getElementById("serviceCards");
const bookingDiv = document.getElementById("bookingCards");
const slotDiv = document.getElementById("slotCards");
const slotSection = document.getElementById("slotSection");

// Render salons
function renderSalons() {
  salonDiv.innerHTML = "";
  salons.forEach(salon => {
    const card = document.createElement("div");
    card.className = "salon-card";
    card.innerHTML = `
      <h3>${salon.name}</h3>
      <p>${salon.location}</p>
      <p><strong>Services:</strong> ${salon.services}</p>
      <button>Select Salon</button>
    `;

    card.querySelector("button").onclick = async () => {
        if (isReallotMode) return;

      selectedSalon = salon;
      selectedService = null;
      selectedSlot = null;
      renderSalons();
      renderServices();
      renderSlots(); // render slots when salon selected

      try {
        const res = await fetch("http://localhost:3000/api/salon", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: salon.name,
            ownerId: salon.ownerId,
            location: salon.location,
            services: salon.services
          })
        });
        const data = await res.json();
        if (res.ok) console.log("Salon stored in DB:", data.salon);
        else console.error("Failed to store salon:", data);
      } catch (err) {
        console.error("Error storing salon:", err);
      }
    };

    if (selectedSalon && selectedSalon.id === salon.id) card.classList.add("selected");
    salonDiv.appendChild(card);
  });
}

// Render services
function renderServices() {
  serviceDiv.innerHTML = "<h3>Select Service</h3>";

  if (!selectedSalon) {
    serviceDiv.innerHTML += "<p>Please select a salon first</p>";
    return;
  }

  const salonServiceNames = selectedSalon.services.split(",").map(s => s.trim());
  const availableServices = services.filter(s => salonServiceNames.includes(s.name));

  availableServices.forEach(service => {
    const card = document.createElement("div");
    card.className = "service-card";
    card.innerHTML = `
      <p>${service.name}</p>
      <p>₹${service.price} | ${service.duration} min</p>
      <button>Select</button>
    `;

    card.querySelector("button").onclick = async () => {
       if (isReallotMode) return; 

      selectedService = service;
      selectedSlot = null;
      renderServices();
      renderSlots(); // refresh slots on service select

      try {
        const res = await fetch("http://localhost:3000/api/service", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: service.name,
            price: service.price,
            duration: service.duration,
            salonId:selectedSalon.id
          })
        });
        const data = await res.json();
        if (res.ok) console.log("Service stored in DB:", data.service);
        else console.error("Failed to store service:", data);
      } catch (err) {
        console.error("Error storing service:", err);
      }
    };

    if (selectedService && selectedService.id === service.id) card.classList.add("selected");
    serviceDiv.appendChild(card);
  });
}

// Render slots (date+time)
// function renderSlots() {
//   slotDiv.innerHTML = "";
//   if (!selectedSalon || !selectedService) {
//     slotSection.classList.add("hidden");
//     return;
//   }

//   slotSection.classList.remove("hidden");

//   const slots = SLOT_MAP[selectedSalon.id] || [];
//   slots.forEach(slot => {
//     const card = document.createElement("div");
//     card.className = "slot-card";

//     // Show both date and time
//     card.innerHTML = `
//       <span class="slot-date">${slot.date}</span>
//       <span class="slot-time">${slot.time}</span>
//     `;

//     // Mark selected
//     if (selectedSlot && selectedSlot.date === slot.date && selectedSlot.time === slot.time)
//       card.classList.add("selected");

//     card.onclick = () => {
//       selectedSlot = slot;
//       renderSlots();
//     };

//     slotDiv.appendChild(card);
//   });
// }
async function renderSlots() {
  slotDiv.innerHTML = "";

  if (!selectedSalon || !selectedService) {
    slotSection.classList.add("hidden");
    return;
  }

  slotSection.classList.remove("hidden");

  // 1️⃣ Get booked slots from backend
  const res = await fetch(
    `http://localhost:3000/api/booking/booked-slots?salonId=${selectedSalon.id}`
  );
  const bookedSlots = await res.json();

  // Convert booked slots to easy lookup
  const bookedSet = new Set(
    bookedSlots.map(b => `${b.date}_${b.time}`)
  );

  // 2️⃣ Get static slots
  const allSlots = SLOT_MAP[selectedSalon.id] || [];

    let availableCount = 0; 

  // 3️⃣ Show ONLY available slots
  allSlots.forEach(slot => {
    const time24 = convertTo24Hour(slot.time);
    const key = `${slot.date}_${time24}`;

    if (bookedSet.has(key)) return;
     availableCount++;

    const card = document.createElement("div");
    card.className = "slot-card";

    card.innerHTML = `
      <span class="slot-date">${slot.date}</span>
      <span class="slot-time">${slot.time}</span>
    `;

    if (
      selectedSlot &&
      selectedSlot.date === slot.date &&
      selectedSlot.time === slot.time
    ) {
      card.classList.add("selected");
    }

    card.onclick = () => {
      selectedSlot = slot;
      renderSlots();
    };

    slotDiv.appendChild(card);
  });
    if (availableCount === 0) {
    slotDiv.innerHTML = `<p class="no-slots">No more slots available</p>`;
  }
}


// Book appointment
document.getElementById("bookBtn").onclick = async () => {
  if (!selectedSalon || !selectedService || !selectedSlot) {
    alert("Select salon, service, and slot first");
    return;
  }

  const CURRENT_USER_ID = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  const newBooking = {
  userId: CURRENT_USER_ID,
  salonId: selectedSalon.id,
  serviceId: selectedService.id,
  date: selectedSlot.date,      // from SLOT_MAP
  time: convertTo24Hour(selectedSlot.time), // convert AM/PM to HH:MM:SS
  status: "confirmed"
  };

  try {
    const res = await fetch("http://localhost:3000/api/booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(newBooking)
    });

    const data = await res.json();
    if (data.success) {
      bookings.unshift({
        ...data.booking,
        salon: selectedSalon.name,
        service: selectedService.name
      });
        isReallotMode = false; 
      renderBookings();
      const userName = localStorage.getItem("name");
  alert(
    `${userName}, your slot on ${selectedSlot.date} at ${selectedSlot.time} is booked successfully`
  );
    } else alert("Failed to book salon");
  } catch (err) {
    console.error(err);
    alert("Error booking salon");
  }
};

// Render bookings
function renderBookings() {
  bookingDiv.innerHTML = "";

  bookings.forEach(booking => {
    const card = document.createElement("div");
    card.className = "booking-card";
    if (booking.status === "cancelled") card.classList.add("cancelled");

    card.innerHTML = `
      <h3>Salon: ${booking.salon}</h3>
      <p>Service: ${booking.service}</p>
      <p>Date: ${booking.date}</p>
      <p>Time: ${booking.time}</p>
      <p>Status: <span>${booking.status}</span></p>
      ${
         booking.status === "confirmed"
    ? `<button class="cancel-btn">Cancel</button>`
    : booking.status === "cancelled"
    ? `<button class="reallot-btn">Re-allot</button>`
    : ""
      }
    `;

    const cancelBtn = card.querySelector(".cancel-btn");
    if (cancelBtn) {
      cancelBtn.onclick = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`http://localhost:3000/api/booking/${booking.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        status: "cancelled"
      })
    });

    if (res.ok) {
      booking.status = "cancelled"; // update UI
      renderBookings();
    } else {
      alert("Failed to cancel booking");
    }
  } catch (err) {
    console.error(err);
    alert("Error cancelling booking");
  }
};
    }
    const reallotBtn = card.querySelector(".reallot-btn");
if (reallotBtn) {
  reallotBtn.onclick = () => {
      bookings = bookings.filter(b => b.id !== booking.id);

    selectedSalon = salons.find(s => s.id === booking.salonId);
    selectedService = services.find(s => s.id === booking.serviceId);
    selectedSlot = null;

     isReallotMode = true;

    renderSalons();
    renderServices();
    renderSlots();
     renderBookings();
  };
}


    bookingDiv.appendChild(card);
  });
}

// Initial render
renderSalons();
renderServices();
renderBookings();
renderSlots();
