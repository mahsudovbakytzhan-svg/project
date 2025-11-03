document.addEventListener('DOMContentLoaded', async () => {
  const authToken = localStorage.getItem("authToken");  
  const headerAuth = document.querySelector('.header_author');
  if (authToken) {
     headerAuth.innerHTML = '<a href="#" id="logout-link" style= color:#ffffff>Выйти</a>';
    headerAuth.style.backgroundColor = 'red';
  }       
  const urlParams = new URLSearchParams(window.location.search);
  const newsId = urlParams.get('id');
  if (newsId){
    try{
      const response = await fetch(`https://webfinalapi.mobydev.kz/news/${newsId}`);
      if (response.ok){
        const newsData = await response.json();
        console.log(newsData);
        document.querySelector('#news-input').value = newsData.title;
        document.querySelector('.news-categorya').value = newsData.categoryId;
        document.querySelector('.news-textarea').value = newsData.content || '';
      }else{
        alert(' Ошибка при загрузке данных');
      }
    }catch (error){
      console.error('Ошибка', error);
    }
  }

  document.querySelector('.conteiner_3').addEventListener('submit', async(event)=>{
  event.preventDefault();

  const title = document.querySelector("#news-input").value;
  const categoryaId = document.getElementsByClassName('news-categorya')[0].value;
  const content = document.getElementsByClassName('news-textarea')[0].value;
  const thumbnail = document.getElementsByClassName('cover-input')[0].files;

  if (!title || !categoryaId || !content || !thumbnail) {
    alert ('Пожалуйста, заполните все поля');
    console.log(title, categoryaId, content, thumbnail);
    return;
  }

  const formData = new FormData();
  formData.append('title', title);
  formData.append('categoryId', categoryaId);
  formData.append('content', content);
  formData.append('thumbnail', thumbnail);

   try{
  const response = await fetch(`https://webfinalapi.mobydev.kz/news/1${newsId}`,{
    method:'PUT',
    headers:{
      "Authorization": `Bearer ${authToken}`,
    },
    body:formData
  });


  if(response.ok){
    alert('Новость успешно обновлена');
    window.location.href = './index.html';
  }else{
    const ErrorResponse = await response.json();  
    alert("ошибка при создании новости."+ (errorResponse.message || 'проверьте данные'));
   
  }
} catch(error){
  console.error('ошибка:',error)
}

})

  });