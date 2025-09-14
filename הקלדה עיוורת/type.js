
// הצגת אותיות נכונות ולא נכונות
let showNumC = document.createElement('div'); 
showNumC.id = "numC";
showNumC.innerText = " ";
all.appendChild(showNumC);
let showNumUC = document.createElement('div'); 
showNumUC.id = "numUC";
showNumUC.innerText = " ";
all.appendChild(showNumUC);

// יצירת דיב בשביל שהמשתמש יראה את הטקסט 
let textDiv = document.createElement('div'); 
textDiv.id = "txtDiv";
textDiv.innerText = "מה שלומך שיהיה לך יום נעים"; 
all.appendChild(textDiv);


// יצירת האינפוט בשביל הקלדת הטקסט
let input = document.createElement('input'); 
input.id = "inp";
input.type = "text"; 
all.appendChild(input);

// יצירת דיב נוסף בשביל להציג את התגובה עם הצבעים
let resultDiv = document.createElement('div');
resultDiv.id = "resultDiv";
resultDiv.innerHTML = ""; 
all.appendChild(resultDiv);

let countCorrect = 0, countUnCorrect = 0;


let  currentUser=localStorage.getItem('currentUser');
currentUser=JSON.parse(currentUser);
 
let users = localStorage.getItem('users');
users = JSON.parse(users);
let point;

const updateUsers=(point)=>
    {
         
      
        for (let i = 0; i < users.length; i++) {
          if (users[i].password === currentUser.password) { // השווה את הקוד
              users[i].game3=point;
              localStorage.setItem("users", JSON.stringify(users));
              break;
          }
      }
  
    }




// בדיקה עבור תו שהוקלד
let currentIndex = 0;
const checkTypeLettur = (event) => {
    // לבדוק שהאינדקס לא חורג מהאורך של הטקסט
    if (currentIndex < textDiv.innerText.length) {
        if (input.value.charAt(currentIndex) === textDiv.innerText.charAt(currentIndex)) {
            console.log("the same");
            countCorrect++;
        
            let coloredChar = input.value.charAt(currentIndex);
            let result = resultDiv.innerHTML + `<span style="color: green;">${coloredChar}</span>`;
            resultDiv.innerHTML = result;
        } 
        else {
            console.log("not the same");
            countUnCorrect++; 
            let coloredChar = input.value.charAt(currentIndex);
            let result = resultDiv.innerHTML + `<span style="color: red;">${coloredChar}</span>`;
            resultDiv.innerHTML = result;
        }
        
        currentIndex++;
    }
}


const seeResult = (event) => {

    if (event.key === "Enter") {
    showNumC.innerText = `${countCorrect} מספר אותיות נכונות`;
    showNumUC.innerText = `${countUnCorrect} מספר אותיות לא נכונות`;

    point=countCorrect*2;  
    currentUser.game3=point;
    console.log( currentUser.game3);
    localStorage.setItem("currentUser", JSON.stringify( currentUser ));   
    updateUsers(point);
    }

}

input.addEventListener("input", checkTypeLettur); 
input.addEventListener("keydown",seeResult)