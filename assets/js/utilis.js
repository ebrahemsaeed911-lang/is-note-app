export function togglePin(card, pinBtn, pinnedList, otherList, pinnedGroup) {
  const pinned = card.classList.toggle("is-pinned");

  if (pinned) {
    pinnedList.append(card);
  } else {
    otherList.append(card);
  }

  pinnedGroup.hidden = pinnedList.children.length === 0;
  pinBtn.setAttribute("aria-label", pinned ? "Unpin note" : "Pin note");
  pinBtn.setAttribute("aria-pressed", String(pinned));
}

export function deleteCard(card, pinnedList, pinnedGroup) {
  card.remove();
  pinnedGroup.hidden = pinnedList.children.length === 0;
}
