
let display =document.getElementById("display")
let currentValue=1;
const  arr=[9];

let  currentUser=localStorage.getItem('currentUser');
currentUser=JSON.parse(currentUser);
 
let users = localStorage.getItem('users');
users = JSON.parse(users);

let point=0;
const updateUsers=(point)=>
  {
       
    
      for (let i = 0; i < users.length; i++) {
        if (users[i].password === currentUser.password) { // השווה את הקוד
            users[i].game4=point;
            localStorage.setItem("users", JSON.stringify(users));
            break;
        }
    }

  }

function appendNumber(number,event)
{
    
    currentDiv=document.getElementById(number);
    
    if(currentValue==1&&arr[number-1]!=1&&arr[number-1]!=2)
    {
        currentDiv.value="x";
        currentValue=2;
        arr[number-1]=1;
         if(win()==1)
         {
             display.value="x is the winner";
             point=10;  
             currentUser.game4=point;
             console.log( currentUser.game4);
             localStorage.setItem("currentUser", JSON.stringify( currentUser ));   
             updateUsers(point);
             currentValue=0;
         }
           
    }
    else if(currentValue==2&&arr[number-1]!=1&&arr[number-1]!=2)
    {
        currentDiv.value="o";
        currentValue=1; 
        arr[number-1]=2;
        if(win()==2)
        {
              display.value="o is the winner"; 
              point=0;   
              currentUser.game4=point;
              console.log( currentUser.game4);
              localStorage.setItem("currentUser", JSON.stringify( currentUser ));   
              updateUsers(point);
              currentValue=0;
        }
          
    }

}
function limitInput(event) {
  // אם יש כבר תו אחד, מנע כתיבה נוספת
 
      event.preventDefault();

}
function again()
{
    currentValue=1;
    for(let i=0;i<9;i++)
      arr[i]=0;
    for(let i=1;i<=9;i++)
      document.getElementById(i).value=' ';
   display.value=' ';
}
function win()
{
    //שורות
    for(let i=0;i<=3;i++)
    {
        if(arr[i]==1&&arr[i+3]==1&&arr[i+6]==1)
          return 1;
        if(arr[i]==2&&arr[i+3]==2&&arr[i+6]==2)
          return 2;
    }
    //עמודות
    for(let i=0;i<=6;i+=3)
    {
        if(arr[i]==1&&arr[i+1]==1&&arr[i+2]==1)
          return 1;
        if(arr[i]==2&&arr[i+1]==2&&arr[i+2]==2)
          return 2;
    }
    //אלכסון
    if(arr[0]==1&&arr[4]==1&&arr[8]==1)
        return 1;
    if(arr[0]==2&&arr[4]==2&&arr[8]==2)
        return 2;
    if(arr[2]==1&&arr[4]==1&&arr[6]==1)
        return 1;
    if(arr[2]==2&&arr[4]==2&&arr[6]==2)
        return 2;
}

