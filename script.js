// =============================================
// NOTES APP — Beginner Level JavaScript
// Concepts: localStorage, CRUD, DOM, Arrays
// =============================================


// ===== STEP 1: VARIABLES =====

// Yeh array mein saare notes store honge (RAM mein)
let notes = [];

// Edit mode ke liye — kaunsa note edit ho raha hai
let editIndex = -1;   // -1 matlab koi edit nahi ho raha

// Selected color (default yellow)
let selectedColor = "#fff9c4";


// ===== STEP 2: APP START — PAGE LOAD PE =====
// Jab page load ho, localStorage se notes lao aur display karo

window.onload = function () {
  loadFromStorage();   // localStorage se data lao
  renderNotes();       // screen pe dikhao
};


// ===== STEP 3: LOCAL STORAGE FUNCTIONS =====

// localStorage se notes lao (string → array)
function loadFromStorage() {
  let saved = localStorage.getItem("myNotes");

  if (saved !== null) {
    // JSON.parse: string ko array mein convert karta hai
    notes = JSON.parse(saved);
  } else {
    notes = [];   // pehli baar — empty array
  }
}

// notes array ko localStorage mein save karo (array → string)
function saveToStorage() {
  // JSON.stringify: array ko string mein convert karta hai
  localStorage.setItem("myNotes", JSON.stringify(notes));
}


// ===== STEP 4: RENDER — NOTES SCREEN PE DIKHAO =====

function renderNotes() {
  let grid = document.getElementById("notesGrid");
  let emptyState = document.getElementById("emptyState");
  let noteCount = document.getElementById("noteCount");

  // Note count update karo
  noteCount.textContent = notes.length + " notes";

  // Agar koi note nahi — empty state dikhao
  if (notes.length === 0) {
    grid.innerHTML = "";
    emptyState.style.display = "block";
    return;
  }

  // Notes hain — empty state hide karo
  emptyState.style.display = "none";

  // Har note ka card banao using map()
  grid.innerHTML = notes.map(function (note, index) {
    return `
      <div class="note-card" style="background: ${note.color}">
        <div>
          <p class="note-card-title">${note.title}</p>
          <p class="note-card-content">${note.content}</p>
        </div>
        <div>
          <p class="note-card-date">📅 ${note.date}</p>
          <div class="note-card-actions">
            <button class="edit-btn" onclick="openEditModal(${index})">✏️ Edit</button>
            <button class="delete-btn" onclick="deleteNote(${index})">🗑️ Delete</button>
          </div>
        </div>
      </div>
    `;
  }).join("");  // array ko ek string mein convert karo
}


// ===== STEP 5: ADD NOTE =====

function saveNote() {

  // Input values lao
  let title   = document.getElementById("noteTitle").value.trim();
  let content = document.getElementById("noteContent").value.trim();

  // Validation — dono fields zaruri hain
  if (title === "") {
    alert("Please enter a title!");
    return;
  }
  if (content === "") {
    alert("Please enter some content!");
    return;
  }

  // Aaj ki date banao
  let today = new Date();
  let dateString = today.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });

  // Naya note object banao
  let newNote = {
    title:   title,
    content: content,
    color:   selectedColor,
    date:    dateString
  };

  // ===== EDIT MODE check =====
  if (editIndex === -1) {
    // Add mode — array mein push karo
    notes.push(newNote);
  } else {
    // Edit mode — us index pe replace karo
    notes[editIndex] = newNote;
    editIndex = -1;   // edit mode band karo
  }

  // localStorage mein save karo
  saveToStorage();

  // Screen pe update karo
  renderNotes();

  // Modal band karo
  closeModal();
}


// ===== STEP 6: DELETE NOTE =====

function deleteNote(index) {
  // Confirm karo pehle
  let confirmed = confirm("Delete this note?");

  if (confirmed) {
    // splice: array se ek item hatata hai
    // index = kahan se hatana hai, 1 = kitne hatane hain
    notes.splice(index, 1);

    // Save aur re-render
    saveToStorage();
    renderNotes();
  }
}


// ===== STEP 7: EDIT NOTE =====

function openEditModal(index) {
  // Edit index set karo
  editIndex = index;

  // Us note ki values modal mein fill karo
  let note = notes[index];
  document.getElementById("noteTitle").value   = note.title;
  document.getElementById("noteContent").value = note.content;
  selectedColor = note.color;

  // Color dot select dikhao
  let dots = document.querySelectorAll(".color-dot");
  dots.forEach(function (dot) {
    if (dot.style.background === note.color) {
      dot.classList.add("selected");
    } else {
      dot.classList.remove("selected");
    }
  });

  // Modal title change karo
  document.getElementById("modalTitle").textContent = "Edit Note";

  // Modal kholo
  document.getElementById("modalOverlay").style.display = "flex";
}


// ===== STEP 8: SEARCH NOTES =====

function searchNotes() {
  let searchText = document.getElementById("searchInput").value.toLowerCase();

  // Saare note cards lao
  let allCards = document.querySelectorAll(".note-card");

  // Har card check karo — title ya content mein search text hai?
  allCards.forEach(function (card, index) {
    let title   = notes[index].title.toLowerCase();
    let content = notes[index].content.toLowerCase();

    if (title.includes(searchText) || content.includes(searchText)) {
      card.style.display = "flex";   // dikhao
    } else {
      card.style.display = "none";  // chupao
    }
  });
}


// ===== STEP 9: COLOR SELECT =====

function selectColor(color, clickedDot) {
  selectedColor = color;

  // Pehle sab dots se "selected" class hatao
  let allDots = document.querySelectorAll(".color-dot");
  allDots.forEach(function (dot) {
    dot.classList.remove("selected");
  });

  // Clicked dot pe "selected" class lagao
  clickedDot.classList.add("selected");
}


// ===== STEP 10: MODAL OPEN / CLOSE =====

function openModal() {
  // Reset fields
  editIndex = -1;
  document.getElementById("noteTitle").value   = "";
  document.getElementById("noteContent").value = "";
  document.getElementById("modalTitle").textContent = "Add New Note";

  // Default color reset
  selectedColor = "#fff9c4";
  let allDots = document.querySelectorAll(".color-dot");
  allDots.forEach(function (dot) { dot.classList.remove("selected"); });
  allDots[0].classList.add("selected");   // pehla dot select

  // Modal kholo
  document.getElementById("modalOverlay").style.display = "flex";
}

function closeModal() {
  document.getElementById("modalOverlay").style.display = "none";
}

// Modal ke bahar click karne pe band ho
function closeModalOutside(event) {
  let overlay = document.getElementById("modalOverlay");
  if (event.target === overlay) {
    closeModal();
  }
}
