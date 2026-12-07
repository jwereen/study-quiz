/* API:et ligger på samma adress som sajten (under /api). Öppnas sidan som en lokal fil
   (file://) finns inget API, och då sparas resultaten bara i webbläsaren. */
window.QUIZ_CONFIG = {
  api: /^https?:$/.test(location.protocol) ? location.origin : '',
  person: 'tim'
};
