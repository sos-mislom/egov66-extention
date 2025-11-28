const api = typeof browser !== 'undefined' ? browser : chrome;

const tokenDisplay = document.getElementById('tokenDisplay');
const statusText = document.getElementById('statusText');
const copyButton = document.getElementById('copyTokens');

const formatTokens = (tokens) =>
  `Refresh Token: ${tokens.refreshToken}\n\nAccess Token: ${tokens.accessToken}\n\nStudent ID: ${tokens.studentId}`;

const promisify = (fn, ...args) =>
  new Promise((resolve, reject) => {
    try {
      const maybePromise = fn(...args, (result) => {
        const lastError = api.runtime.lastError;
        if (lastError) {
          reject(new Error(lastError.message));
        } else {
          resolve(result);
        }
      });

      if (maybePromise && typeof maybePromise.then === 'function') {
        maybePromise.then(resolve, reject);
      }
    } catch (err) {
      reject(err);
    }
  });

const getActiveTabId = async () => {
  const tabs = await promisify(api.tabs.query, { active: true, currentWindow: true });
  if (!tabs?.length) throw new Error('Не удалось найти активную вкладку');
  return tabs[0].id;
};

const fetchTokens = async () => {
  statusText.textContent = 'Читаем токены...';
  try {
    const tabId = await getActiveTabId();
    const response = await promisify(api.tabs.sendMessage, tabId, { type: 'GET_TOKENS' });
    if (!response?.ok) throw new Error(response?.error ?? 'Неизвестная ошибка');

    tokenDisplay.textContent = response.text || formatTokens(response.tokens);
    statusText.textContent = 'Готово';
    copyButton.disabled = false;
  } catch (err) {
    tokenDisplay.textContent = '';
    const message = err?.message?.includes('receiving end does not exist')
      ? 'Откройте dnevnik.egov66.ru и обновите страницу, затем попробуйте снова.'
      : err.message;
    statusText.textContent = message;
    copyButton.disabled = true;
  }
};

const copyTokens = async () => {
  if (!tokenDisplay.textContent) return;
  try {
    await navigator.clipboard.writeText(tokenDisplay.textContent);
    statusText.textContent = 'Токены скопированы';
  } catch (err) {
    statusText.textContent = 'Не удалось скопировать: ' + err.message;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  fetchTokens();
  copyButton.addEventListener('click', copyTokens);
});
