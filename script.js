
const campusPlaces = {
    "library": {
        name: "Central Library",
        building: "Main Building",
        floor: "First Floor",
        description: "Books, journals and reading area."
    },

    "computer lab": {
        name: "Computer Laboratory",
        building: "CSE Block",
        floor: "Second Floor",
        description: "Programming and practical sessions."
    },

    "classroom": {
        name: "CSE Classroom",
        building: "Academic Block",
        floor: "Third Floor",
        description: "Department classroom."
    },

    "canteen": {
        name: "College Canteen",
        building: "Food Court Block",
        floor: "Ground Floor",
        description: "Food and refreshments."
    },

    "auditorium": {
        name: "Main Auditorium",
        building: "Activity Block",
        floor: "Ground Floor",
        description: "College events and seminars."
    },

    "office": {
        name: "Administrative Office",
        building: "Main Building",
        floor: "Ground Floor",
        description: "College administration."
    }
};

function showPlace(place) {

    const key = place.toLowerCase();
    const data = campusPlaces[key];

    if (!data) {
        document.getElementById("locationDetails").innerHTML =
            "Location not found.";
        return;
    }

    document.getElementById("locationDetails").innerHTML = `
        <h3>📍 ${data.name}</h3>
        <p><b>Building:</b> ${data.building}</p>
        <p><b>Floor:</b> ${data.floor}</p>
        <p><b>Details:</b> ${data.description}</p>
    `;

    document.getElementById("resultSection")
        .scrollIntoView({ behavior: "smooth" });
}

function searchPlace() {

    const search = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    if (!search) {
        document.getElementById("searchResult").innerText =
            "Please enter a location.";
        return;
    }

    const key = Object.keys(campusPlaces).find(place =>
        place.includes(search) ||
        campusPlaces[place].name.toLowerCase().includes(search)
    );

    if (key) {
        document.getElementById("searchResult").innerText =
            "Location found!";
        showPlace(key);
    } else {
        document.getElementById("searchResult").innerText =
            "Sorry! Location not found. Try another search.";
    }
}
