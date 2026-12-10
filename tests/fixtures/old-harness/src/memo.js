export function createBook() {
  return { memos: [] };
}

export function addMemo(book, text) {
  const trimmed = text.trim();
  if (trimmed === '') throw new Error('memo text required');
  const memo = { id: book.memos.length + 1, text: trimmed };
  book.memos.push(memo);
  return memo;
}

export function listMemos(book) {
  return [...book.memos].reverse();
}
