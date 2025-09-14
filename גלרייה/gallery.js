let  currentUser=localStorage.getItem('currentUser')
currentUser=JSON.parse(currentUser)

    const games = [
       
        { name: "משחק 1", description: "משחק זיכרון" ,href:"../משחק זיכרון/MeMoryGame.html"},
        { name: "משחק 2",description:"נחש מי" ,href:"../נחש מי/home.html" },
        { name: "משחק 3", description:"הקלדה עיוורת",href: "../הקלדה עיוורת/type.html"},
        { name: "משחק 4", description: "איקס עיגול" ,href:"../איקס עיגול/game.html"},
    
    ];

    let title = document.createElement('h1');
    document.body.appendChild(title);

    let gallery = document.createElement('div');
    gallery.className = 'gallery';
    document.body.appendChild(gallery);

    games.forEach(game => {
        const gameDiv = document.createElement('div');
        gameDiv.className = 'game';
        gameDiv.innerHTML = `<strong>${game.name}</strong><p>${game.description}</p>`;
        gameDiv.onclick = () =>   window.open(game.href, '_self') ;
        gallery.appendChild(gameDiv);
    });

    let score = document.createElement('div');
    score.className = 'game';
    score.innerHTML = " נקודות שלי";
    score.onclick = () => { seeScore.setAttribute("style", "display:block;")   };
    gallery.appendChild(score);

    let seeScore = document.createElement('div');
    seeScore.className = 'seeScore';
    document.body.appendChild(seeScore);

    let p = document.createElement('p');
    p.className = 'p';
    p.innerText="x";
    p.onclick = () => { seeScore.setAttribute("style", "display:none;")   };
    seeScore.appendChild(p);

    // צור אלמנט טבלה
     let table = document.createElement('table');

     // צור שורה חדשה
      let row = document.createElement('tr');

      const arr = [currentUser.game1, currentUser.game2, currentUser.game3, currentUser.game4];

      
     // צור את העמודות (4 עמודות)
      for (let i = 1; i <= 4; i++) {
          let cell = document.createElement('td');
          cell.textContent =arr[i-1]// טקסט בתא
          row.appendChild(cell); // הוספת התא לשורה
          }
       // הוסף שורה לטבלה
        table.appendChild(row);
    
      // הוסף כותרות עמודות
       let headerRow = document.createElement('tr');
        for (let j = 1; j <= 4; j++) {
           let headerCell = document.createElement('th');
            headerCell.textContent = games[j-1].description; // טקסט בכותרת
            headerRow.appendChild(headerCell); // הוספת הכותרת לשורה
        }
        table.insertBefore(headerRow, table.firstChild); // הוסף את הכותרת בראש הטבלה
    
        // הוסף את הטבלה ל-DIV בדף
        seeScore.appendChild(table);



if(currentUser.singUp==true)
    title.innerText=`!ברוך הבא  ${currentUser.name}`
else
    title.innerText=`!ברוך שובך  ${currentUser.name}`




    const logout=()=> {
        currentUser=[];
        localStorage.setItem("currentUser", JSON.stringify( currentUser ));   
    }
    