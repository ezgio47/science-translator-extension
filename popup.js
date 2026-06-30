const input = document.getElementById('apiKey');
const status = document.getElementById('status');

chrome.storage.local.get('apiKey', ({ apiKey }) => {
  if (apiKey) input.value = apiKey;
});

document.getElementById('save').addEventListener('click', () => {
  const key = input.value.trim();
  if (!key) {
    status.textContent = 'Bitte einen API-Key eingeben.';
    status.style.color = 'red';
    return;
  }
  chrome.storage.local.set({ apiKey: key }, () => {
    status.textContent = 'Gespeichert!';
    status.style.color = 'green';
  });
});
