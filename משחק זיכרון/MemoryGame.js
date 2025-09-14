let numOfCards=document.getElementById("numOfCards")
let count_cards;
const cards=document.getElementById("cards")

let num_cards=numOfCards.value;
const  arrColor=new Array(num_cards);
const arrCardsColor=new Array(num_cards*2);

let  currentUser=localStorage.getItem('currentUser');
currentUser=JSON.parse(currentUser);
 
let users = localStorage.getItem('users');
users = JSON.parse(users);

const updateUsers=(point)=>
    {
         
      
        for (let i = 0; i < users.length; i++) {
          if (users[i].password === currentUser.password) { // השווה את הקוד
              users[i].game1=point;
              localStorage.setItem("users", JSON.stringify(users));
              break;
          }
      }
  
    }
  

let isplay1=true;
let point1=0;
let point2=0;

const startGame=()=>{
    console.log("in the func");
    clearScreen();
    creatCards()
}


const clearScreen=()=>{
    num_cards=numOfCards.value
    if(num_cards<=1&&num_cards!="")
    {
        alert("קלט שגוי , הכנס מספר גדול מ-2")
     
    }   
    numOfCards.remove();
    document.getElementById("p").remove()
}





function randomColor(){

    let allowed = "ABCDEF0123456789", S = "#";
    while(S.length < 7){
        S += allowed.charAt(Math.floor((Math.random()*16)+1));
    }
    console.log(S);
    return S;
 }
 let play1 = document.createElement('div');
 play1.className = 'play1';
 play1.innerText="player 1"
 let play2 = document.createElement('div');
 play2.className = 'play2';
 play2.innerText="player 2"


function creatCards() {
 
    document.body.appendChild(play1);
    document.body.appendChild(play2);


    for (let i = 0; i <  num_cards; i++) {
        arrColor[i]=randomColor();
    }
    console.log(arrColor);

     
    let index=0;
    for (let i = 0; i <num_cards*2; i++) {
     if(i%2==0)
        arrCardsColor[i]=arrColor[index]
    else
     arrCardsColor[i]=arrColor[index++]
    }
    //mix the array
    for (let i =  num_cards*2-1; i >0; i--)
    {
     let j=Math.floor(Math.random()*(i+1));
     [arrCardsColor[i],arrCardsColor[j]]=[arrCardsColor[j],arrCardsColor[i]];
    }
    console.log(arrCardsColor)

 for (let i = 0; i < num_cards*2; i++) {
     //שלב 1 - יצירת אלמנט ריק

     const newCard=document.createElement('div');

     //  שאפשר להגדיר עליו תכונות שונותHTML  מכיל אוביקט new card כרגע האלמנט 
     //שלב 2 - הוספת תכונות לאלמנט

     newCard.innerText="❤";
     newCard.style.backgroundColor="#f4c2c2";
     newCard.classList.add("card");
     newCard.id=`card${i}`
     newCard.addEventListener("click", checkMe)


     //HTML שלב 3 - הכנסת האלמנט החדש ל

     cards.appendChild(newCard)

   
 }

}
let selectedButtons = [];
let isProcessing = false;
function hideCardsAfterDelay(card1, card2, delay) {
    // המתנה לפני החזרת הכרטיסים
    setTimeout(() => {
      // הסתרת הכרטיסים
      card1.style.visibility = "hidden"; // הסתרת הכרטיס הראשון
      card2.style.visibility = "hidden"; // הסתרת הכרטיס השני
    }, delay);

  
}


function closeCardsAfterDelay(card1, card2, delay) {
  

    // המתנה לפני החזרת הכרטיסים
    setTimeout(() => {
      // הסתרת הכרטיסים
      card1.style.backgroundColor="#f4c2c2"
      card1.innerText="❤"
      card2.style.backgroundColor="#f4c2c2"
      card2.innerText="❤" 
      
    }, delay);

}

const checkMe=(event)=>{
    let cardPress;
    let i;
    if (isProcessing) 
        return;
    if(selectedButtons.length<2)
      {
               cardPress =document.getElementById(event.target.id);
               i=parseInt(event.target.id.replace(/\D/g,""))
               cardPress.style.backgroundColor=arrCardsColor[i];
               selectedButtons.push(i);
      }
    if(selectedButtons.length==2)
      {
           
            isProcessing = true;
            let id1=`card${selectedButtons[0]}` 
            let id2=`card${selectedButtons[1]}` 
            let btn1=document.getElementById(id1)
            let btn2=document.getElementById(id2) 

         if(arrCardsColor[selectedButtons[0]]===arrCardsColor[selectedButtons[1]]&&id1!=id2)
         {
            console.log("the same");
            hideCardsAfterDelay(btn1, btn2, 1500);
            setTimeout(() => isProcessing = false, 1500); // מחזירים את הדגל לאחר שהקלפים הוחזרו
            selectedButtons.pop();
            selectedButtons.pop();
            if(isplay1)
            {
                 point1+=5;
                 play1.innerHTML=` player 1: ${point1}`
            }   
            else
            {
                 point2+=5;
                 play2.innerHTML=` player 2: ${point2}`
            }
            isplay1=!isplay1;
            
            currentUser.game1=point1;
            console.log( currentUser.game1);
            localStorage.setItem("currentUser", JSON.stringify( currentUser ));   
            updateUsers(point1);


         }
         else if(id1!=id2)
         {
            console.log("not the same");
            isProcessing = true;
            closeCardsAfterDelay(btn1, btn2, 2000);
            selectedCards = []; 
            setTimeout(() => isProcessing = false, 2000); // מחזירים את הדגל לאחר שהקלפים הוחזרו
            selectedButtons.pop();
            selectedButtons.pop();
            isplay1=!isplay1;
         }
          
         if(id1==id2)
            {
                selectedButtons.pop();
                isProcessing = false;
            }




           
    }



   //--------------------בדיקה------------------- 
   console.log("in the checkMe");
   console.log(event.target.id)
   console.log(parseInt(event.target.id.replace(/\D/g,"")));
}

numOfCards.addEventListener("blur",startGame)

