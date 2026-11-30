let selectedCard = null;
let detailBlock = null;
const DEFAULT_NOTE_TITLE = "Untitled Note";

export function showNote(noteView, card, note) {
  if (selectedCard) selectedCard.classList.remove("is-selected");
  if (detailBlock) detailBlock.remove();

  selectedCard = card;
  card.classList.add("is-selected");

  const details = document.createElement("div");

  const heading = document.createElement("h1");
  heading.className = "note-title";
  heading.textContent = note.title || DEFAULT_NOTE_TITLE;

  const content = document.createElement("div");
  content.className = "note-text";

  const paragraph = document.createElement("p");
  paragraph.textContent = note.text;

  content.append(paragraph);
  details.append(heading, content);
  noteView.prepend(details);

  detailBlock = details;
  window.location.hash = "note-view";
}

export function createCard(note) {
  const card = document.createElement("li");
  card.className = "note-card";
  card.dataset.testid = "note";
  card.dataset.noteId = note.id;
  card.dataset.title = note.title;
  card.dataset.text = note.text;
  if (note.pinned) card.classList.add("is-pinned");

  const header = document.createElement("div");
  header.className = "card-head";

  const heading = document.createElement("h3");
  heading.className = "card-title";
  heading.textContent = note.title || DEFAULT_NOTE_TITLE;

  const pinBtn = document.createElement("button");
  pinBtn.type = "button";
  pinBtn.className = "pin-btn";
  pinBtn.dataset.testid = "pin-note";
  pinBtn.setAttribute("aria-label", note.pinned ? "Unpin note" : "Pin note");
  pinBtn.setAttribute("aria-pressed", String(note.pinned));

  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.classList.add("icon");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute(
    "d",
    "M16 9V4l1-1V2H7v1l1 1v5c0 1-2 2-3 3v1h6v8h2v-8h6v-1c-1-1-3-2-3-3z",
  );

  icon.append(path);
  pinBtn.append(icon);
  header.append(heading, pinBtn);

  const preview = document.createElement("p");
  preview.className = "preview";
  preview.textContent = note.text;

  const footer = document.createElement("div");
  footer.className = "card-foot";

  const date = document.createElement("time");
  date.className = "date";
  date.dateTime = note.createdAt;
  date.textContent = new Date(note.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "delete-btn";
  deleteBtn.dataset.testid = "delete-note";
  deleteBtn.textContent = "Delete";

  footer.append(date, deleteBtn);
  card.append(header, preview, footer);

  return card;
}

export function clearNote(card) {
  if (selectedCard !== card) return;

  selectedCard.classList.remove("is-selected");
  selectedCard = null;

  if (detailBlock) detailBlock.remove();
  detailBlock = null;

  window.location.hash = "notes-column";
}
