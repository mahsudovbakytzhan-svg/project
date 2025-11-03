const BASSE_URL = "https://webfinalapi.mobydev.kz";

window.deleteNews = async function(id) {
  const authToken = localStorage.getItem("authToken");

  const isconfirmed = confirm('Вы уверены что хотите удалить данную категорию?');
  if (!isconfirmed) return;

  try {
    const response = await fetch(`https://webfinalapi.mobydev.kz/news/${id}`, {
      method: 'DELETE',
      headers: {
        "Authorization": `Bearer ${authToken}`,
      },
    });

    if (response.ok) {
      alert('Категория успешно удалена');
     fetchAndRenderNews();
    } else {
      alert('Ошибка при удалении категории');
    }
  } catch (error) {
    console.error('Ошибка:', error);
  }
};

async function fetchAndRenderNews() {
  try{
    const response = await fetch("https://webfinalapi.mobydev.kz/news");
    if (!response.ok) throw new Error('Ошибка HTTP:${response.status}');
    
    const newsArray = await response.json();
    document.querySelector('.cards').innerHTML = newsArray.map(news =>`
      <div class="card">
        <div class="image">
          <img class="img" src="${BASSE_URL}${news.thumbnail.startsWith('/')?'':'/'}${news.thumbnail}" alt="${news.title}">
        </div>
        <div class="main__conteiner">
            <a href="./news.html?id = ${news.id}">
              <h2>${news.title}</h2>
              <p>${news.createdAt}.${news.category.name || " категория"}</p>
            </a>
            <div class="admin">
              <h2 class="main__h1">A</h2>
              <p>${news.author.name || "Неизвести автор"}</p>
            </div>
            <div class="button">
              <a class="cnopka" href="./edit.html?id=${news.id}" style=color:#ffffff>Редактировать</a>
              <button class="delete" onclick = "deleteNews(${news.id}) ">Удалить</button>
            </div>
        </div> 
      </div>
    `).join(' ');
  
  } catch (error){
    console.console.error('Ошибка при палучении новостей:',error);
  
  }
  
}
async function logOut(){
  button = document.getElementsByClassName('header_author')[0]
  if(localStorage.getItem("authToken")) {button.style.backgroundColor = "red"
  button.innerHTML = "Выйти"
  button.onclick = function(){
    localStorage.removeItem("authToken")
    window.location.reload()
  };
button = document.getElementsByClassName('conteiner_button')[0];

  
}}



document.addEventListener('DOMContentLoaded',fetchAndRenderNews);
document.addEventListener('DOMContentLoaded',logOut);








