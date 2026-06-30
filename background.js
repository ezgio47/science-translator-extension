chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type !== 'EXPLAIN') return;

  (async () => {
    try {
      const { apiKey } = await chrome.storage.local.get('apiKey');

      if (!apiKey) {
        sendResponse({ error: 'Kein API-Key gesetzt. Bitte in den Erweiterungs-Einstellungen hinterlegen.' });
        return;
      }

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 300,
          messages: [{
            role: 'user',
            content: `${msg.levelPrompt}. Antworte auf Deutsch, maximal 4 Sätze.\n\nText: "${msg.text}"`
          }]
        })
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        const errMsg = errData?.error?.message ?? `HTTP ${res.status}`;
        sendResponse({ error: `API-Fehler: ${errMsg}` });
        return;
      }

      const data = await res.json();
      sendResponse({ explanation: data.content[0].text });
    } catch (err) {
      sendResponse({ error: 'Netzwerkfehler oder API nicht erreichbar.' });
    }
  })();

  return true;
});