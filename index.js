  // יצירת אלמנטים
  let formContainer = document.createElement('div');
  formContainer.className = 'form-container';

  let formTitle = document.createElement('h2');
  formTitle.textContent = 'טופס הרשמה';
  formContainer.appendChild(formTitle);

  let nameLabel = document.createElement('label');
  nameLabel.textContent = 'שם:';
  formContainer.appendChild(nameLabel);

  let nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.placeholder = 'הכנס שם';
  nameInput.required = true;
  formContainer.appendChild(nameInput);

  let codeLabel = document.createElement('label');
  codeLabel.textContent = 'קוד:';
  formContainer.appendChild(codeLabel);

  let codeInput = document.createElement('input');
  codeInput.type = 'password';
  codeInput.placeholder = 'הכנס קוד';
  codeInput.required = true;
  formContainer.appendChild(codeInput);

  let submitButton = document.createElement('button');
  submitButton.textContent = 'שלח';

//פונקציה בעת לחיצת שלח 
  submitButton.onclick = function() {
      let name = nameInput.value;
      let code = codeInput.value;
      if (name && code) { 
         // בדוק אם יש רשומים במאגר
          let check = localStorage.getItem('users');
          let flag = false;
  
          if (!check) {
              // אם אין משתמשים, צור מערך ריק
              let users = [];
              check=[];
              localStorage.setItem("users", JSON.stringify(users));
          }
           else {
              // אם יש משתמשים, נתח את המידע
              check = JSON.parse(check);
              for (let i = 0; i < check.length; i++) {
                  if (check[i].password === code) { // השווה את הקוד
                      flag = true;
                      localStorage.setItem("currentUser", JSON.stringify({ name: name, singUp: false,password:code ,game1: check[i]. game1,game2: check[i]. game2 ,game3: check[i]. game3 ,game4: check[i]. game4}));
                      break;
                  }
              }
          }
           
          // אם המשתמש לא קיים, הוסף אותו
          if (!flag) {
              check.push({ password: code, name: name , game1:"0" ,game2:"0" ,game3:"0" ,game4:"0"});
              let currentUser = {
                  name: name,
                  singUp: true,
                  password:code ,
                  game1:"0",
                  game2:"0",
                  game3:"0",
                  game4:"0",
              };
              localStorage.setItem("currentUser", JSON.stringify(currentUser));
              localStorage.setItem("users", JSON.stringify(check));
             
          }
          window.open('גלרייה/gallery.html', '_self');
      } else {
          alert('אנא מלא את כל השדות.');
      }
  };

  formContainer.appendChild(submitButton);
  document.body.appendChild(formContainer);