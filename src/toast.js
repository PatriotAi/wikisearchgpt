export function showToast(message, { error = false } = {}) {
  const toast = document.createElement("div");
  toast.innerText = message;
  toast.className = error ? "toast toast-error" : "toast";
  toast.setAttribute("role", error ? "alert" : "status");
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), error ? 4000 : 2000);
}

export const COPY_FAILED_MESSAGE =
  "Не вдалося скопіювати. Скопіюйте посилання вручну.";

// Returns a promise that resolves to true on success, false on failure,
// so callers (and tests) can react; the user always sees a toast either way.
export function copyWithToast(text, message) {
  let pending;
  try {
    // navigator.clipboard is undefined outside secure contexts (http, some webviews)
    pending = navigator.clipboard.writeText(text);
  } catch (err) {
    pending = Promise.reject(err);
  }
  return Promise.resolve(pending)
    .then(() => {
      showToast(message);
      return true;
    })
    .catch(() => {
      showToast(COPY_FAILED_MESSAGE, { error: true });
      return false;
    });
}
