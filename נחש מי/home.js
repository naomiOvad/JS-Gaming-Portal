//אייקון של דף 


//דיב ששומר את האייקונים
let icon_container = document.createElement('div');
icon_container.id = 'icon_container';
icon_container.classList.add ('icon_container');
document.body.appendChild(icon_container);

//קישור ובתוכו תמונה של תחילת משחק
let linkGame = document.createElement('a');
linkGame.href = "game.html";
document.body.appendChild(linkGame) 

let play = document.createElement('img');
play.src = "img/כפתורתחילתמשחק.png";
play.style.width="20%";
play.style.marginTop ="-5%";
linkGame.appendChild(play) 

