<<<<<<< HEAD
let chart = [
    ['x','x','x','x','x'],
    ['x','x','x','x','x'],
    ['x','x','x','x','x']
];

// ---------------- Seats ----------------

function book(row,col,seat){

    if(chart[row][col]=='o'){
        alert("Seat already booked");
        return;
    }

    chart[row][col]='o';

    let seats=document.getElementsByClassName("seat");

    for(let s of seats){

        if(s.textContent===seat){

            s.classList.add("booked");

            alert(seat+" reserved");

            break;
        }
    }
}

function getRandomInt(min,max){
    return Math.floor(Math.random()*(max-min+1))+min;
}

function randoms(){

    let available=[];

    let seats=document.getElementsByClassName("seat");

    for(let i=0;i<3;i++){

        for(let j=0;j<5;j++){

            if(chart[i][j]=='x'){

                available.push({
                    row:i,
                    col:j,
                    seat:seats[i*5+j].textContent
                });

            }

        }

    }

    if(available.length===0){

        alert("No seats left");

        return;
    }

    let seat=available[getRandomInt(0,available.length-1)];

    book(seat.row,seat.col,seat.seat);

}

// ---------------- Chat ----------------

function toggleChatbot(){

    const panel=document.getElementById("chatbotPanel");

    panel.classList.toggle("hidden");

=======
 let rows=3;
    let col=5;
    const chart=[['x','x','x','x','x'],['x','x','x','x','x'],['x','x','x','x','x']];


    function book(row,col,seat){


        chart[row][col]="o";
        let allSeats = document.getElementsByClassName("seat");
        

for (let i = 0; i < allSeats.length; i++) {
  if (allSeats[i].textContent === seat) {
    allSeats[i].classList.add("booked");
    alert(`Congratulations: ${seat} is reserved`)
  }
}
     
    }






    function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
>>>>>>> 9ec1d512935a89b2a50f99da22cf4267dfd59451
}



<<<<<<< HEAD
async function sendChatMessage() {

    const input = document.getElementById("chatbotInput");
    const messages = document.getElementById("chatbotMessages");

    const text = input.value.trim();

    if (text === "") return;

    // Show user message
    let user = document.createElement("div");
    user.className = "msg user";
    user.textContent = text;
    messages.appendChild(user);

    input.value = "";

    // Send to Python backend
    const response = await fetch("http://127.0.0.1:8000/chat", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            message: text
        })

    });

    const data = await response.json();

    // Show AI reply
    let bot = document.createElement("div");
    bot.className = "msg bot";
    bot.textContent = data.reply;

    messages.appendChild(bot);

    messages.scrollTop = messages.scrollHeight;
}
=======

   
    function randoms(){
      availableseats=[];
   let Seats = document.getElementsByClassName("seat");
  
 for(let i=0;i<3;i++){
  for(let j=0;j<5;j++){
    if (chart[i][j]==='x'){
            let seatIndex = i * 5 + j;
            let seatText = Seats[seatIndex].textContent;
        availableseats.push({ row: i, col: j, seat: seatText });
    }
  }
 }
 let availableseatsnumber=availableseats.length;
 let randomNumber = getRandomInt(0, availableseatsnumber-1);
 let seatid=availableseats[randomNumber];


chart[seatid.row][seatid.col]='o';
for(let i=0;i<Seats.length;i++){
  if(seatid.seat===Seats[i].textContent){
    Seats[i].classList.add("booked");
  }
}

}

>>>>>>> 9ec1d512935a89b2a50f99da22cf4267dfd59451
