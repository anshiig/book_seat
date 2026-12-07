
// 1. Get HTML elements using DOM
const seatMatrix = document.getElementById("seat-matrix");
const selectedSeatsDisplay = document.getElementById("selected-seats");
const seatCountDisplay = document.getElementById("seat-count");
const totalPriceDisplay = document.getElementById("total-price");
const bookBtn = document.getElementById("book-btn");

// 2. Define seat categories and prices
const categories = {
    A: { name: "Platinum", price: 300 },
    B: { name: "Gold", price: 200 },
    C: { name: "Silver", price: 150 }
};

// 3. Define rows and columns
const rows = 6;
const columns = 8;

// 4. Already occupied seats
const occupiedSeats = ["A3", "A5", "B2", "B6", "C4", "D7", "E1", "F5"];

// 5. Store selected seats
let selectedSeats = [];

// 6. Dynamically generate seats
function generateSeats() {

    for (let i = 0; i < rows; i++) {

        // Create a row
        const row = document.createElement("div");
        row.classList.add("seat-row");

        // Row label A, B, C...
        const rowName = String.fromCharCode(65 + i);

        const label = document.createElement("span");
        label.classList.add("row-label");
        label.textContent = rowName;

        row.appendChild(label);

        // Generate columns
        for (let j = 1; j <= columns; j++) {

            const seatNumber = rowName + j;

            // Create seat element
            const seat = document.createElement("div");
            seat.classList.add("seat");

            // Store seat information
            seat.dataset.seat = seatNumber;
            seat.dataset.price = categories[rowName].price;

            // Check occupied seats
            if (occupiedSeats.includes(seatNumber)) {

                seat.classList.add("occupied");

            } else {

                seat.classList.add("available");

                // Add click event
                seat.addEventListener("click", function() {
                    toggleSeat(seat, seatNumber);
                });
            }

            row.appendChild(seat);
        }

        seatMatrix.appendChild(row);
    }
}

// 7. Select or deselect seats
function toggleSeat(seat, seatNumber) {

    if (selectedSeats.includes(seatNumber)) {

        // Deselect seat
        selectedSeats = selectedSeats.filter(
            item => item !== seatNumber
        );

        seat.classList.remove("selected");
        seat.classList.add("available");

    } else {

        // Select seat
        selectedSeats.push(seatNumber);

        seat.classList.remove("available");
        seat.classList.add("selected");
    }

    updateSummary();
}

// 8. Update booking summary
function updateSummary() {

    let total = 0;

    selectedSeats.forEach(seatNumber => {

        const rowName = seatNumber.charAt(0);

        total += categories[rowName].price;
    });

    selectedSeatsDisplay.textContent =
        selectedSeats.length ? selectedSeats.join(", ") : "None";

    seatCountDisplay.textContent = selectedSeats.length;

    totalPriceDisplay.textContent = total;
}

// 9. Book tickets
bookBtn.addEventListener("click", function() {

    if (selectedSeats.length === 0) {

        alert("Please select at least one seat!");

    } else {

        alert(
            "Booking Successful!\n" +
            "Seats: " + selectedSeats.join(", ") +
            "\nTotal Amount: ₹" + totalPriceDisplay.textContent
        );

        // Mark booked seats as occupied
        selectedSeats.forEach(seatNumber => {

            const seat = document.querySelector(
                `[data-seat="${seatNumber}"]`
            );

            seat.classList.remove("selected");
            seat.classList.add("occupied");

            occupiedSeats.push(seatNumber);
        });

        selectedSeats = [];
        updateSummary();
    }
});

// 10. Initialize the seat matrix
generateSeats();
updateSummary();
