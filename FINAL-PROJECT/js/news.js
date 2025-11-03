function getNewsIdFromUrl(){
  const params = new URLSearchParams(windos.location.search);
  return params.get('id')
}

const newsId = getNewsIdFromUrl();

const BASSE_URL = "https://webfinalapi.mobydev.kz"


async function fetchAndRenderNewsById() {
  try{
    const response = await fetch("https://webfinalapi.mobydev.kz/news");
    if (!response.ok) throw new Error('Ошибка HTTP:${response.status}');
    
    const news = await response.json();
   document.querySelector('.news-title').textContent = news.title;
   document.querySelector('.').textContent = news.title;
   document.querySelector('.news-title').textContent = news.title;
   document.querySelector('.news-title').textContent = news.title;
   document.querySelector('.news-title').textContent = news.title;
   document.querySelector('.news-title').textContent = news.title;
  } catch (error){
    console.console.error('Ошибка при палучении новостей:',error);
    
  }
  
}
const authToken = localStorage.getItem("authToken");

const headerAuth = document.querySelector('.header_author');
if (authToken) {
  headerAuth.textContent = 'Выйти';
  headerAuth.style.backgroundColor = 'red';     
  headerAuth.addEventListener('click', () => {
    localStorage.removeItem('authToken');
    window.location.reload();
  });
} else {
  headerAuth.textContent = 'Войти';
  headerAuth.style.backgroundColor = '';
  headerAuth.addEventListener('click', () => {
    window.location.href = './login.html';
  });
}

document.addEventListener('DOMContentLoaded',fetchAndRenderNews);
