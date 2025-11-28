(() => {
  const getTokens = () => {
    const refreshToken = localStorage.getItem('Auth__refresh');
    const accessToken = localStorage.getItem('Auth__token');
    const studentId = localStorage.getItem('childId');

    return { refreshToken, accessToken, studentId };
  };

  const formatTokens = (tokens) =>
    `Refresh Token: ${tokens.refreshToken}\n\nAccess Token: ${tokens.accessToken}\n\nStudent ID: ${tokens.studentId}`;

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type !== 'GET_TOKENS') return;

    const tokens = getTokens();
    if (tokens.refreshToken && tokens.accessToken && tokens.studentId) {
      sendResponse({ ok: true, tokens, text: formatTokens(tokens) });
    } else {
      sendResponse({ ok: false, error: 'Токены или student_id не найдены' });
    }
  });
})();
