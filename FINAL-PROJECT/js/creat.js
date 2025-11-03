
const authToken = localStorage.getItem("authToken");

const headerAuth = document.querySelector('.header_author');
if (authToken) {
  headerAuth.innerHTML = '<a href="#" id="logout-link" style="color:#ffffff">Выйти</a>';
  headerAuth.style.backgroundColor = 'red';
  document.getElementById('logout-link').addEventListener('click', () => {
    localStorage.removeItem('authToken');
    window.location.href = './login.html';
  });
}

document.querySelector('.button-blue').addEventListener('click', async (event) => {
  event.preventDefault();

  const title = document.querySelector('.news_input').value.trim();
  const categoryId = document.querySelector('.news-categorya').value;
  const content = document.querySelector('.news-contents').value.trim();
  const thumbnail = document.querySelector('.cover-input').files[0];

  if (!title || !categoryId || !content || !thumbnail) {
    alert('Пожалуйста, заполните все поля');
    return;
  }

  const formData = new FormData();
  formData.append('title', title);
  formData.append('categoryId', categoryId);
  formData.append('content', content);
  formData.append('thumbnail', thumbnail);

  try {
    const response = await fetch('https://webfinalapi.mobydev.kz/news', {
      method: 'POST',
      headers: {
        "Authorization": `Bearer ${authToken}`,
        'Accept': 'application/json',
      },
      body: formData
    });

    if (response.ok) {
      alert('Новость успешно создана');
      window.location.href = './index.html';
    } else {
      const errorText = await response.text();
      alert('Ошибка при создании новости: ' + errorText);
      console.log('Ошибка:', errorText);
    }
  } catch (error) {
    console.error('Ошибка сети:', error);
    alert('Ошибка соединения с сервером');
  }
});

