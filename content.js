const getTokens = () => {
  const refreshToken = localStorage.getItem('Auth__refresh');
  const accessToken = localStorage.getItem('Auth__token');
  const studentId = localStorage.getItem('childId');

  return { refreshToken, accessToken, studentId };
};

const tokens = getTokens();
if (tokens.refreshToken && tokens.accessToken && tokens.studentId) {
  const tokenText = `Refresh Token: ${tokens.refreshToken}\n\nAccess Token: ${tokens.accessToken}\n\nStudent ID: ${tokens.studentId}`;
  
  navigator.clipboard.writeText(tokenText).then(() => {
    alert('Токены скопированы в буфер обмена!');
  }).catch((err) => {
    alert('Не удалось скопировать токены: ' + err);
  });
} else {
  alert('Токены или student_id не найдены');
}
