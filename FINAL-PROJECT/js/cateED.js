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

document.querySelector('.button-title').addEventListener('click', async(event)=>{
  event.preventDefault();

  const name = document.getElementsByClassName('input-title')[0].value;
  if (!name) {
    alert ('Пожалуйста, заполните все поля');
    return;
  }
    try{
  const response = await fetch('https://webfinalapi.mobydev.kz/category/2',{
    method:'PUT',
    headers:{
      "Authorization": `Bearer ${authToken}`,   
      'Content-Type': 'application/json', 
      'Accept': 'application/json',   
    },
    body:JSON.stringify({name:name})
  });
  if(response.ok){
    alert('Категория успешно обновлена');
    window.location.href = './categorya.html';
  }else{
    alert("ошибка при обновлении категории.");
  }
} catch(error){
  console.error('ошибка:',error)
} 
})


