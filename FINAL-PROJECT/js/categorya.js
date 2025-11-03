const BASE_URL = ("https://webfinalapi.mobydev.kz/categories")

window.deleteCategorya = async function(id) {
  const authToken = localStorage.getItem("authToken");

  const isconfirmed = confirm('Вы уверены что хотите удалить данную категорию?');
  if (!isconfirmed) return;

  try {
    const response = await fetch(`https://webfinalapi.mobydev.kz/category/${id}`, {
      method: 'DELETE',
      headers: {
        "Authorization": `Bearer ${authToken}`,
      },
    });

    if (response.ok) {
      alert('Категория успешно удалена');
      fetchAndRenderCategories();
    } else {
      alert('Ошибка при удалении категории');
    }
  } catch (error) {
    console.error('Ошибка:', error);
  }
};




async function fetchAndRenderCategories() { 
  try{
    const response = await fetch ("https://webfinalapi.mobydev.kz/categories");
    if (!response.ok) throw new Error('Ошибка HTTP:${response.status}');
     const newsArray = await response.json();
     document.querySelector('.main1').innerHTML = newsArray.map(categories =>`
     
  <div class="conteiner">
   <div class="nav">
      <h3 class="text">${categories.name}</h3>
      <div class="content">
      <button id="button" class="buttos"}><a href="./cateED.html" style=color:#ffffff>Редактировать</a></button>
      <button id="buttons" class="buttos" onclick="deleteCategorya(${categories.id}) ">Удалить</button>
      </div>
    </div>
   
  </div>
  <a href="./categoryCR.html" class="img1">
      +
  </a> `).join('');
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

document.addEventListener('DOMContentLoaded',headerAuth);

document.addEventListener('DOMContentLoaded',fetchAndRenderCategories); 

