let gameOver = false;
function clearall(){
    document.getElementById("r1c1").innerText = ""
    document.getElementById("r1c2").innerText = ""
    document.getElementById("r1c3").innerText = ""
    document.getElementById("r2c1").innerText = ""
    document.getElementById("r2c2").innerText = ""
    document.getElementById("r2c3").innerText = ""
    document.getElementById("r3c1").innerText = ""
    document.getElementById("r3c2").innerText = ""
    document.getElementById("r3c3").innerText = ""
    document.getElementById("r1c1").style.color = "blue"
    document.getElementById("r1c2").style.color = "blue"
    document.getElementById("r1c3").style.color = "blue"
    document.getElementById("r2c1").style.color = "blue"
    document.getElementById("r2c2").style.color = "blue"
    document.getElementById("r2c3").style.color = "blue"
    document.getElementById("r3c1").style.color = "blue"
    document.getElementById("r3c2").style.color = "blue"
    document.getElementById("r3c3").style.color = "blue"
}
function check(){
    if(document.getElementById("r1c1").innerText == document.getElementById("r1c2").innerText &&
       document.getElementById("r1c2").innerText == document.getElementById("r1c3").innerText &&
       document.getElementById("r1c1").innerText != "" &&
       document.getElementById("r1c2").innerText != "" &&
       document.getElementById("r1c3").innerText != ""
    ){
        document.getElementById("r1c1").style.color = "green"
        document.getElementById("r1c2").style.color = "green"
        document.getElementById("r1c3").style.color = "green"

        if(document.getElementById("CurrentPlayer").innerText == "X"){
            winner = "O"
        }
        else if (document.getElementById("CurrentPlayer").innerText == "O")
        {
            winner = "X"
        }
        gameOver = true
        alert("Player "+winner+" Wins")
        winnervalue = Number(document.getElementById(winner).innerText)
        winnervalue += 10;
        document.getElementById(winner).innerText = winnervalue
        if (Number(document.getElementById("X").innerText) >= 100) {
            alert("Player X has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else if (Number(document.getElementById("O").innerText) >= 100) {
            alert("Player O has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else {
            document.getElementById("NextRound").style.display = "block"
        }
    }
    else if(
        document.getElementById("r2c1").innerText == document.getElementById("r2c2").innerText &&
        document.getElementById("r2c2").innerText == document.getElementById("r2c3").innerText &&
        document.getElementById("r2c1").innerText != "" &&
        document.getElementById("r2c2").innerText != "" &&
        document.getElementById("r2c3").innerText != ""
    ){
        document.getElementById("r2c1").style.color = "green"
        document.getElementById("r2c2").style.color = "green"
        document.getElementById("r2c3").style.color = "green"
         if(document.getElementById("CurrentPlayer").innerText == "X"){
            winner = "O"
        }
        else if (document.getElementById("CurrentPlayer").innerText == "O")
        {
            winner = "X"
        }
        gameOver = true
        alert("Player "+winner+" Wins")
        winnervalue = Number(document.getElementById(winner).innerText)
        winnervalue += 10;
        document.getElementById(winner).innerText = winnervalue
        if (Number(document.getElementById("X").innerText) >= 100) {
            alert("Player X has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else if (Number(document.getElementById("O").innerText) >= 100) {
            alert("Player O has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else {
            document.getElementById("NextRound").style.display = "block"
        }
    }
    else if(
        document.getElementById("r3c1").innerText == document.getElementById("r3c2").innerText &&
        document.getElementById("r3c2").innerText == document.getElementById("r3c3").innerText &&
        document.getElementById("r3c1").innerText != "" &&
        document.getElementById("r3c2").innerText != "" &&
        document.getElementById("r3c3").innerText != ""
    ){
        document.getElementById("r3c1").style.color = "green"
        document.getElementById("r3c2").style.color = "green"
        document.getElementById("r3c3").style.color = "green"
         if(document.getElementById("CurrentPlayer").innerText == "X"){
            winner = "O"
        }
        else if (document.getElementById("CurrentPlayer").innerText == "O")
        {
            winner = "X"
        }
        gameOver = true
        alert("Player "+winner+" Wins")
        winnervalue = Number(document.getElementById(winner).innerText)
        winnervalue += 10;
        document.getElementById(winner).innerText = winnervalue
        if (Number(document.getElementById("X").innerText) >= 100) {
            alert("Player X has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else if (Number(document.getElementById("O").innerText) >= 100) {
            alert("Player O has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else {
            document.getElementById("NextRound").style.display = "block";
        }
    }
    else if(
        document.getElementById("r1c1").innerText == document.getElementById("r2c1").innerText &&
        document.getElementById("r2c1").innerText == document.getElementById("r3c1").innerText &&
        document.getElementById("r1c1").innerText != "" &&
        document.getElementById("r2c1").innerText != "" &&
        document.getElementById("r3c1").innerText != ""
    ){
        document.getElementById("r1c1").style.color = "green"
        document.getElementById("r2c1").style.color = "green"
        document.getElementById("r3c1").style.color = "green"
         if(document.getElementById("CurrentPlayer").innerText == "X"){
            winner = "O"
        }
        else if (document.getElementById("CurrentPlayer").innerText == "O")
        {
            winner = "X"
        }
        gameOver = true
        alert("Player "+winner+" Wins")
        winnervalue = Number(document.getElementById(winner).innerText)
        winnervalue += 10;
        document.getElementById(winner).innerText = winnervalue
        if (Number(document.getElementById("X").innerText) >= 100) {
            alert("Player X has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else if (Number(document.getElementById("O").innerText) >= 100) {
            alert("Player O has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else {
            document.getElementById("NextRound").style.display = "block";
        }
    }
    else if(
        document.getElementById("r1c2").innerText == document.getElementById("r2c2").innerText &&
        document.getElementById("r2c2").innerText == document.getElementById("r3c2").innerText &&
        document.getElementById("r1c2").innerText != "" &&
        document.getElementById("r2c2").innerText != "" &&
        document.getElementById("r3c2").innerText != ""
    ){
        document.getElementById("r1c2").style.color = "green"
        document.getElementById("r2c2").style.color = "green"
        document.getElementById("r3c2").style.color = "green"
         if(document.getElementById("CurrentPlayer").innerText == "X"){
            winner = "O"
        }
        else if (document.getElementById("CurrentPlayer").innerText == "O")
        {
            winner = "X"
        }
        gameOver = true
        alert("Player "+winner+" Wins")
        winnervalue = Number(document.getElementById(winner).innerText)
        winnervalue += 10;
        document.getElementById(winner).innerText = winnervalue
        if (Number(document.getElementById("X").innerText) >= 100) {
            alert("Player X has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else if (Number(document.getElementById("O").innerText) >= 100) {
            alert("Player O has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else {
            document.getElementById("NextRound").style.display = "block";
        }
    }
    else if(
        document.getElementById("r1c3").innerText == document.getElementById("r2c3").innerText &&
        document.getElementById("r2c3").innerText == document.getElementById("r3c3").innerText &&
        document.getElementById("r1c3").innerText != "" &&
        document.getElementById("r2c3").innerText != "" &&
        document.getElementById("r3c3").innerText != ""
    ){
        document.getElementById("r1c3").style.color = "green"
        document.getElementById("r2c3").style.color = "green"
        document.getElementById("r3c3").style.color = "green"
         if(document.getElementById("CurrentPlayer").innerText == "X"){
            winner = "O"
        }
        else if (document.getElementById("CurrentPlayer").innerText == "O")
        {
            winner = "X"
        }
        gameOver = true
        alert("Player "+winner+" Wins")
        winnervalue = Number(document.getElementById(winner).innerText)
        winnervalue += 10;
        document.getElementById(winner).innerText = winnervalue
        if (Number(document.getElementById("X").innerText) >= 100) {
            alert("Player X has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else if (Number(document.getElementById("O").innerText) >= 100) {
            alert("Player O has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else {
            document.getElementById("NextRound").style.display = "block";
        }
    }
    else if(
        document.getElementById("r1c1").innerText == document.getElementById("r2c2").innerText &&
        document.getElementById("r2c2").innerText == document.getElementById("r3c3").innerText &&
        document.getElementById("r1c1").innerText != "" &&
        document.getElementById("r2c2").innerText != "" &&
        document.getElementById("r3c3").innerText != ""
    ){
        document.getElementById("r1c1").style.color = "green"
        document.getElementById("r2c2").style.color = "green"
        document.getElementById("r3c3").style.color = "green"
         if(document.getElementById("CurrentPlayer").innerText == "X"){
            winner = "O"
        }
        else if (document.getElementById("CurrentPlayer").innerText == "O")
        {
            winner = "X"
        }
        gameOver = true
        alert("Player "+winner+" Wins")
        winnervalue = Number(document.getElementById(winner).innerText)
        winnervalue += 10;
        document.getElementById(winner).innerText = winnervalue
        if (Number(document.getElementById("X").innerText) >= 100) {
            alert("Player X has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else if (Number(document.getElementById("O").innerText) >= 100) {
            alert("Player O has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else {
            document.getElementById("NextRound").style.display = "block";
        }
    }
    else if(
        document.getElementById("r1c3").innerText == document.getElementById("r2c2").innerText &&
        document.getElementById("r2c2").innerText == document.getElementById("r3c1").innerText &&
        document.getElementById("r1c3").innerText != "" &&
        document.getElementById("r2c2").innerText != "" &&
        document.getElementById("r3c1").innerText != ""
    ){
        document.getElementById("r1c3").style.color = "green"
        document.getElementById("r2c2").style.color = "green"
        document.getElementById("r3c1").style.color = "green"
         if(document.getElementById("CurrentPlayer").innerText == "X"){
            winner = "O"
        }
        else if (document.getElementById("CurrentPlayer").innerText == "O")
        {
            winner = "X"
        }
        gameOver = true
        alert("Player "+winner+" Wins")
        winnervalue = Number(document.getElementById(winner).innerText)
        winnervalue += 10;
        document.getElementById(winner).innerText = winnervalue
        if (Number(document.getElementById("X").innerText) >= 100) {
            alert("Player X has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else if (Number(document.getElementById("O").innerText) >= 100) {
            alert("Player O has won this tournament🏅🥳👏🏆, Pls refresh to restart")
        }
        else {
            document.getElementById("NextRound").style.display = "block";
        }
    }
    else{
        if(
        document.getElementById("r1c1").innerText != "" &&
        document.getElementById("r1c2").innerText != "" &&
        document.getElementById("r1c3").innerText != "" &&
        document.getElementById("r2c1").innerText != "" &&
        document.getElementById("r2c2").innerText != "" &&
        document.getElementById("r2c3").innerText != "" &&
        document.getElementById("r3c1").innerText != "" &&
        document.getElementById("r3c2").innerText != "" &&
        document.getElementById("r3c3").innerText != "" 
)
{
    gameOver = true
    alert("It's a Draw")
    document.getElementById("NextRound").style.display = "block"
}
    }
}

function changePlayer(){
    if(document.getElementById("CurrentPlayer").innerText == "X"){
        document.getElementById("CurrentPlayer").innerText = "O"
    }
    else if(document.getElementById("CurrentPlayer").innerText == "O"){
        document.getElementById("CurrentPlayer").innerText = "X"
    }
    else{
        alert("Error Dey oo!")
    }

    document.getElementById("informat").innerText = ("Player "+document.getElementById("CurrentPlayer").innerText+"'s Turn")
}
function r1c1(){
    if (gameOver) return;
    if(document.getElementById("r1c1").innerText == ""){
        document.getElementById("r1c1").innerText = document.getElementById("CurrentPlayer").innerText
        changePlayer()
        check()
    }
    else{
        alert("Cell Occupied")
    }
}
function r1c2(){
    if (gameOver) return;
    if(document.getElementById("r1c2").innerText == ""){
        document.getElementById("r1c2").innerText = document.getElementById("CurrentPlayer").innerText
    changePlayer()
    check()
    }
    else{
        alert("Cell Occupied")
    }
}
function r1c3(){
    if (gameOver) return;
    if(document.getElementById("r1c3").innerText == ""){
        document.getElementById("r1c3").innerText = document.getElementById("CurrentPlayer").innerText
    changePlayer()
    check()
    }
    else{
        alert("Cell Occupied")
    }
}
function r2c1(){
    if (gameOver) return;
    if(document.getElementById("r2c1").innerText == ""){
        document.getElementById("r2c1").innerText = document.getElementById("CurrentPlayer").innerText
    changePlayer()
    check()
    }
    else{
        alert("Cell Occupied")
    }
}
function r2c2(){
    if (gameOver) return;
    if(document.getElementById("r2c2").innerText == ""){
        document.getElementById("r2c2").innerText = document.getElementById("CurrentPlayer").innerText
    changePlayer()
    check()
    }
    else{
        alert("Cell Occupied")
    }
}
function r2c3(){
    if (gameOver) return;
    if(document.getElementById("r2c3").innerText == ""){
        document.getElementById("r2c3").innerText = document.getElementById("CurrentPlayer").innerText
    changePlayer()
    check()
    }
    else{
        alert("Cell Occupied")
    }
}
function r3c1(){
    if (gameOver) return;
    if(document.getElementById("r3c1").innerText == ""){
        document.getElementById("r3c1").innerText = document.getElementById("CurrentPlayer").innerText
    changePlayer()
    check()
    }
    else{
        alert("Cell Occupied")
    }
}
function r3c2(){
    if (gameOver) return;
    if(document.getElementById("r3c2").innerText == ""){
        document.getElementById("r3c2").innerText = document.getElementById("CurrentPlayer").innerText
    changePlayer()
    check()
    }
    else{
        alert("Cell Occupied")
    }
}
function r3c3(){
    if (gameOver) return;
    if(document.getElementById("r3c3").innerText == ""){
        document.getElementById("r3c3").innerText = document.getElementById("CurrentPlayer").innerText
    changePlayer()
    check()
    }
    else{
        alert("Cell Occupied")
    }
}
function nextRound(){
    gameOver = false
    clearall()
    document.getElementById("NextRound").style.display = "none";
}

