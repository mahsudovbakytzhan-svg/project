document.querySelector('.conteiner__2').addEventListener('submit',async(event) =>{
  event.preventDefault();
  const name = document.querySelector('.text-input').value;
  const email = document.querySelector('.email-input').value;
  const password = document.querySelector('.password-input').value;



  try{
    console.log('Попытка регистрации с данными:', { email, name, password });
    console.log(typeof email, typeof name, typeof password);
    console.log(JSON.stringify({ email, name, password, }))

    const response = await fetch ('https://webfinalapi.mobydev.kz/register',{
      method:'POST',
      headers:{'Content-Type': 'application/json'},
      body:JSON.stringify({ email, name, password, })
      
    });

    console.log(response.body)

    if(response.ok){
      alert('Регистрация прошла успешно.');
      window.location.href = './index.html';
    }else{
      alert("неверные данные.");
      console.log(response.body)
      console.log(email, name, password);

      
    }
  }
  catch(error){
    console.error('Ошибка при регистрации: 2',error);
  }
});