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
}




   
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

