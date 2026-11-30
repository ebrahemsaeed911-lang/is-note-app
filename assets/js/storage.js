const STORAGE_KEY = "almdrasa-notes-v1";

function isNote(note) {
  return (
    note !== null &&
    typeof note === "object" &&
    typeof note.id === "string" &&
    typeof note.title === "string" &&
    typeof note.text === "string" &&
    typeof note.pinned === "boolean" &&
    typeof note.createdAt === "string" &&
    !Number.isNaN(Date.parse(note.createdAt))
  );
}

export function loadNotes() {
  const savedNotes = localStorage.getItem(STORAGE_KEY);
  if (savedNotes === null) return [];

  const notes = JSON.parse(savedNotes);
  if (!Array.isArray(notes) || !notes.every(isNote)) {
    throw new Error("Saved notes have an invalid format.");
  }

  return notes;
}

export function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}
