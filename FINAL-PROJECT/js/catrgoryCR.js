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


document.querySelector('.button-content').addEventListener('click', async(event)=>{
  event.preventDefault();

  const name = document.getElementsByClassName('input-content')[0].value;
  if (!name) {
    alert ('Пожалуйста, заполните все поля');
    return;
  }
    try{
  const response = await fetch('https://webfinalapi.mobydev.kz/category',{
    method:'POST',
    headers:{
      "Authorization": `Bearer ${authToken}`,   
      'Content-Type': 'application/json', 
      'Accept': 'application/json',
    },
    body:JSON.stringify({name:name})
  }); 
  if(response.ok){
    alert('Категория успешно создана');
    window.location.href = './categorya.html';
  }else{
    alert("ошибка при создании категории.");

  }
} catch(error){
  console.error('ошибка:',error)
}   
})