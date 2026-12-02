/*
    Author: Christopher Cruz
    Purpose: Stores the Greenway Park trails, displays each one as a card with a
             loop, and recommends a trail based on the visitor's pet and hiking
             experience choices.
*/

/* =========================================
   GREENWAY PARK TRAIL DATA
========================================= */

const trails = [
    { name: "River Walk", difficulty: "low", time: 20 },
    { name: "Forest Loop", difficulty: "medium", time: 45 },
    { name: "Hill Summit Trail", difficulty: "high", time: 90 },
    { name: "Lake Side Path", difficulty: "low", time: 30 },
    { name: "Rock Ridge Trail", difficulty: "high", time: 75 },

    // Three new trails I added
    { name: "Sunny Hollow Walk", difficulty: "low", time: 18 },
    { name: "Mossy Creek Crossing", difficulty: "medium", time: 40 },
    { name: "chrcru5699 Thunder Falls Trail", difficulty: "high", time: 95 }
];

/* =========================================
   DISPLAY TRAILS VIA LOOP
========================================= */

// Grab the empty section where the trail cards will go
const trailContainer = document.getElementById("trailContainer");

// Build one card for every trail in the array
for (const trail of trails) {
    trailContainer.innerHTML += `
        <article class="card">
            <h3>${trail.name}</h3>
            <p>Difficulty: ${trail.difficulty}</p>
            <p>Average Time: ${trail.time} minutes</p>
        </article>
    `;
}


/* =========================================
   FORM LOGIC
========================================= */

// Grab the form and the results area
const trailForm = document.getElementById("trailForm");
const result = document.getElementById("result");

// Run this code when the form is submitted
trailForm.addEventListener("submit", function(event) {
    // Stop the page from reloading so the result stays on screen
    event.preventDefault();

    // Get the visitor's choices
    const pets = document.querySelector('input[name="pets"]:checked').value;
    const experience = document.getElementById("experience").value;

    // Prep the recommended trail
    let recommendation = "";

    // Pick a trail based on pets and hiking experience
    if (pets === "yes" && experience === "low") {
        // Pets AND low experience
        recommendation = "River Walk";
    }
    else if (pets === "yes" && (experience === "medium" || experience === "high")) {
        // Pets AND medium OR high experience
        recommendation = "Forest Loop";
    }
    else if (pets === "no" && experience === "low") {
        // No pets AND low experience
        recommendation = "Lake Side Path";
    }
    else if (pets === "no" && experience === "medium") {
        // No pets AND medium experience
        recommendation = "Forest Loop";
    }
    else if (pets === "no" && experience === "high") {
        // No pets AND high experience
        recommendation = "Rock Ridge Trail";
    }
    else {
        // Default if none of the conditions are met
        recommendation = "River Walk";
    }

    // Show the recommendation in the results area
    result.innerHTML = `
        <h3>Recommended Trail</h3>
        <p>Your recommended trail is <strong>${recommendation}</strong>.</p>
    `;
});
