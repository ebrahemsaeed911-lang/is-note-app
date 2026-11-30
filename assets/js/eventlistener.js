import * as elements from "./elements.js";
import { togglePin, deleteCard } from "./utilis.js";
import { createCard, showNote, clearNote } from "./render.js";
import { loadNotes, saveNotes } from "./storage.js";

let notes = loadNotes();

function updateGroups() {
  const hasVisibleCards = (list) =>
    Array.from(list.children).some((card) => !card.hidden);

  elements.pinnedGroup.hidden = !hasVisibleCards(elements.pinnedList);
  elements.otherGroup.hidden = !hasVisibleCards(elements.otherList);
}

function applySearch() {
  const query = elements.searchInput.value.trim().toLocaleLowerCase();
  const cards = elements.notes.querySelectorAll('[data-testid="note"]');

  cards.forEach((card) => {
    const searchableText = `${card.dataset.title} ${card.dataset.text}`;
    card.hidden = !searchableText.toLocaleLowerCase().includes(query);
  });

  updateGroups();

  const hasVisibleCards = Array.from(cards).some((card) => !card.hidden);
  const noSearchResults = query !== "" && cards.length > 0 && !hasVisibleCards;

  elements.notes.classList.toggle("is-search-empty", noSearchResults);
  elements.emptyTitle.textContent = cards.length
    ? "No matching notes"
    : "No notes yet";
  elements.emptyText.textContent = cards.length
    ? "Try a different search or clear the search field."
    : "Your notes will show up here. Start by adding your first one.";
}

function persistNotes() {
  const cards = [
    ...elements.pinnedList.children,
    ...elements.otherList.children,
  ];
  const notesById = new Map(notes.map((note) => [note.id, note]));
  const orderedNotes = cards.map((card) => notesById.get(card.dataset.noteId));

  saveNotes(orderedNotes);
}

function bindCard(note, card) {
  const pinBtn = card.querySelector('[data-testid="pin-note"]');
  const deleteBtn = card.querySelector('[data-testid="delete-note"]');

  pinBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    togglePin(
      card,
      pinBtn,
      elements.pinnedList,
      elements.otherList,
      elements.pinnedGroup,
    );
    note.pinned = card.classList.contains("is-pinned");
    persistNotes();
    applySearch();
  });

  deleteBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    clearNote(card);
    deleteCard(card, elements.pinnedList, elements.pinnedGroup);
    notes = notes.filter((savedNote) => savedNote.id !== note.id);
    persistNotes();
    applySearch();
  });

  card.addEventListener("click", () => {
    showNote(elements.noteView, card, note);
  });
}

function renderNotes() {
  elements.pinnedList.replaceChildren();
  elements.otherList.replaceChildren();

  notes.forEach((note) => {
    const card = createCard(note);
    bindCard(note, card);
    (note.pinned ? elements.pinnedList : elements.otherList).append(card);
  });

  applySearch();
}

export function initEventListeners() {
  renderNotes();

  elements.searchInput.addEventListener("input", applySearch);

  elements.searchBtn.addEventListener("click", () => {
    elements.menuToggle.checked = true;
    elements.searchBtn.setAttribute("aria-expanded", "true");
    elements.searchInput.focus();
  });

  elements.menuToggle.addEventListener("change", () => {
    elements.searchBtn.setAttribute(
      "aria-expanded",
      String(elements.menuToggle.checked),
    );
  });

  elements.noteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = elements.titleInput.value.trim();
    const text = elements.textInput.value.trim();

    if (!text) {
      elements.textInput.focus();
      return;
    }

    const note = {
      id: crypto.randomUUID(),
      title,
      text,
      pinned: event.submitter === elements.pinnedBtn,
      createdAt: new Date().toISOString(),
    };
    const card = createCard(note);

    notes.push(note);
    bindCard(note, card);
    (note.pinned ? elements.pinnedList : elements.otherList).append(card);
    persistNotes();
    applySearch();
    showNote(elements.noteView, card, note);
    elements.noteForm.reset();
  });
}
