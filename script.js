// ===== DATE AND TIME =====
function showDateTime() {
  var now = new Date();
  var el = document.getElementById("datetime");
  if (el) {
    el.textContent = now.toLocaleString();
  }
}
setInterval(showDateTime, 1000);
showDateTime();


// ===== COUNTDOWN TIMER =====
function countdown() {
  var festDate = new Date("2026-06-15T09:00:00");
  var now = new Date();
  var diff = festDate - now;

  var el = document.getElementById("countdown");
  if (!el) return;

  if (diff <= 0) {
    el.textContent = "The fest has started!";
    return;
  }

  var days  = Math.floor(diff / (1000 * 60 * 60 * 24));
  var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  var secs  = Math.floor((diff % (1000 * 60)) / 1000);

  el.textContent = days + " Days  " + hours + " Hours  " + mins + " Minutes  " + secs + " Seconds";
}
setInterval(countdown, 1000);
countdown();


// ===== SHOW / HIDE TEAM FIELDS =====
var radios = document.querySelectorAll("input[name='ptype']");
for (var i = 0; i < radios.length; i++) {
  radios[i].addEventListener("change", function() {
    var teamDiv = document.getElementById("teamDiv");
    if (teamDiv) {
      if (this.value === "Team") {
        teamDiv.style.display = "block";
      } else {
        teamDiv.style.display = "none";
      }
    }
  });
}


// ===== CLOSED EVENTS LIST =====
var closedEvents = ["Paper Presentation"];

// ===== STORE REGISTRATIONS =====
var registered = [];   // stores {regno, event} for duplicate check
var regCount = 0;


// ===== REGISTRATION FORM VALIDATION =====
function validateForm() {
  var sname   = document.getElementById("sname").value.trim();
  var regno   = document.getElementById("regno").value.trim();
  var email   = document.getElementById("email").value.trim();
  var mobile  = document.getElementById("mobile").value.trim();
  var dept    = document.getElementById("dept").value;
  var year    = document.getElementById("year").value;
  var event   = document.getElementById("event").value;
  var msg     = document.getElementById("msg");

  // Get selected participation type
  var ptypeEl = document.querySelector("input[name='ptype']:checked");

  // ---- 1. Empty field check ----
  if (sname === "" || regno === "" || email === "" || mobile === "" || dept === "" || year === "" || event === "") {
    msg.textContent = "Please fill all required fields.";
    msg.className = "msg-error";
    return;
  }

  // ---- 2. Name: only alphabets and spaces ----
  if (!/^[A-Za-z ]+$/.test(sname)) {
    msg.textContent = "Student name should contain only alphabets and spaces.";
    msg.className = "msg-error";
    return;
  }

  // ---- 3. Register number format: CB.EN.U4CSE23001 ----
  if (!/^BL\.EN\.U4[A-Z]{3}\d{5}$/.test(regno)) {
    msg.textContent = "Register number format is wrong. Example: CB.EN.U4CSE23001";
    msg.className = "msg-error";
    return;
  }

  // ---- 4. Email format ----
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = "Please enter a valid email address.";
    msg.className = "msg-error";
    return;
  }

  // ---- 5. Mobile: exactly 10 digits ----
  if (!/^[0-9]{10}$/.test(mobile)) {
    msg.textContent = "Mobile number must contain exactly 10 digits.";
    msg.className = "msg-error";
    return;
  }

  // ---- 6. Participation type must be selected ----
  if (!ptypeEl) {
    msg.textContent = "Please select participation type (Individual or Team).";
    msg.className = "msg-error";
    return;
  }

  // ---- 7. Closed event check ----
  if (closedEvents.indexOf(event) !== -1) {
    msg.textContent = "Sorry, registration for " + event + " is CLOSED.";
    msg.className = "msg-error";
    return;
  }

  // ---- 8. Team field validation ----
  if (ptypeEl.value === "Team") {
    var tname   = document.getElementById("tname").value.trim();
    var tmembers = parseInt(document.getElementById("tmembers").value);

    if (tname === "") {
      msg.textContent = "Please enter the team name.";
      msg.className = "msg-error";
      return;
    }
    if (isNaN(tmembers) || tmembers < 2 || tmembers > 4) {
      msg.textContent = "Team size must be between 2 and 4.";
      msg.className = "msg-error";
      return;
    }
  }

  // ---- 9. Duplicate check ----
  for (var i = 0; i < registered.length; i++) {
    if (registered[i].regno === regno && registered[i].event === event) {
      msg.textContent = "You have already registered for " + event + " with this register number.";
      msg.className = "msg-error";
      return;
    }
  }

  // ---- 10. SUCCESS ----
  registered.push({ regno: regno, event: event });
  regCount++;

  msg.textContent = "Registration successful! Welcome, " + sname + "!";
  msg.className = "msg-success";

  // Show the results section
  document.getElementById("regSection").style.display = "block";

  // Update count
  document.getElementById("regCount").textContent = "Total: " + regCount;

  // Add row to results table
  var table = document.getElementById("regTable");
  var row = table.insertRow();
  row.insertCell(0).textContent = regCount;
  row.insertCell(1).textContent = sname;
  row.insertCell(2).textContent = regno;
  row.insertCell(3).textContent = event;
  row.insertCell(4).textContent = ptypeEl.value;

  // Clear form
  document.getElementById("regForm").reset();
  document.getElementById("teamDiv").style.display = "none";
}


// ===== FEEDBACK STORE =====
var feedbacks = [];


// ===== FEEDBACK FORM VALIDATION =====
function submitFeedback() {
  var fbname  = document.getElementById("fbname").value.trim();
  var fbreg   = document.getElementById("fbreg").value.trim();
  var fbevent = document.getElementById("fbevent").value;
  var rating  = document.getElementById("rating").value;
  var comments = document.getElementById("comments").value.trim();
  var fbmsg   = document.getElementById("fbmsg");

  // ---- 1. Register number not empty ----
  if (fbreg === "") {
    fbmsg.textContent = "Register number is required.";
    fbmsg.className = "msg-error";
    return;
  }

  // ---- 2. Event must be selected ----
  if (fbevent === "") {
    fbmsg.textContent = "Please select the event you attended.";
    fbmsg.className = "msg-error";
    return;
  }

  // ---- 3. Rating must be selected ----
  if (rating === "") {
    fbmsg.textContent = "Please select a rating.";
    fbmsg.className = "msg-error";
    return;
  }

  // ---- 4. Comments minimum 20 characters ----
  if (comments.length < 20) {
    fbmsg.textContent = "Comments must be at least 20 characters. Current: " + comments.length;
    fbmsg.className = "msg-error";
    return;
  }

  // ---- SUCCESS ----
  feedbacks.push({ name: fbname, regno: fbreg, event: fbevent, rating: parseInt(rating), comments: comments });

  fbmsg.textContent = "Feedback submitted successfully! Thank you.";
  fbmsg.className = "msg-success";

  // Show feedback section
  document.getElementById("fbSection").style.display = "block";

  // Calculate average rating
  var total = 0;
  for (var i = 0; i < feedbacks.length; i++) {
    total += feedbacks[i].rating;
  }
  var avg = (total / feedbacks.length).toFixed(1);
  document.getElementById("avgRating").textContent = "Average Rating: " + avg + " / 5";

  // Show feedback card
  var fbResult = document.getElementById("fbResult");
  var card = document.createElement("div");
  card.className = "fb-card";
  card.innerHTML = "<strong>" + fbname + "</strong> | " + fbevent + " | Rating: " + rating + "/5"
                 + "<br><em>" + comments + "</em>";
  fbResult.appendChild(card);

  // Clear form
  document.getElementById("fbForm").reset();
}
