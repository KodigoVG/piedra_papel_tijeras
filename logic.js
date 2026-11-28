function getUserValue(){
    let option = prompt(`Elige tu opcion: piedra, papel o tijera`)
    return option.toLowerCase()

}

function getComputerValue(){
    let option = Math.floor(Math.random() * 2) // 0 = piedra, 1 = papel, 2 = tijera
    return String(option)
    
}

function playRound(userInput, compuInput){


    //Computadora gana
    if ((userInput === `piedra` && compuInput === `1`) || (userInput === `papel` && compuInput === `2`) || (userInput === `tijera` && compuInput === `0`)){
        alert(`computadora gana`)
        return `computadora`
    }

    //usuario gana 
    else if((compuInput === `0` && userInput === `papel`) || (compuInput === `1` && userInput === `Tijeras`) || (compuInput === `2` && userInput === `piedra`)){
        alert(`Usuario gana`)
        return `usuario`
    }

    else{
        alert(`Empate`)
    }
}

function getWinner(usuario, computadora){

    // Primera ejecucion
    if (playRound(getUserValue(), getComputerValue()) === `computadora`){
        computadora += 1

    }

    else if (playRound(getUserValue(), getComputerValue()) === `usuario`){
        usuario += 1
    }


    // Segunda ejecucion
    if (playRound(getUserValue(), getComputerValue()) === `computadora`){
        computadora += 1

    }

    else if (playRound(getUserValue(), getComputerValue()) === `usuario`){
        usuario += 1
    }

    // Tercera ejecucion
    if (playRound(getUserValue(), getComputerValue()) === `computadora`){
        computadora += 1

    }

    else if (playRound(getUserValue(), getComputerValue()) === `usuario`){
        usuario += 1
    }

    // Cuarta ejecucion
    if (playRound(getUserValue(), getComputerValue()) === `computadora`){
        computadora += 1

    }

    else if (playRound(getUserValue(), getComputerValue()) === `usuario`){
        usuario += 1
    }

    // Quinta ejecucion
    if (playRound(getUserValue(), getComputerValue()) === `computadora`){
        computadora += 1

    }

    else if (playRound(getUserValue(), getComputerValue()) === `usuario`){
        usuario += 1
    }

    if (usuario > computadora){
        return `Gano el usuario. computadora: ${computadora} puntos usuario ${usuario}`
    }

    else if (usuario < computadora){
        return `Gano la computadora computadora: ${computadora} puntos usuario ${usuario}`
    }

    else{
        return `empate computadora: ${computadora} puntos usuario ${usuario}`
    }


}

function playGame(){
    let usuario = 0
    let computadora = 0

    alert(getWinner(usuario, computadora))

   


}

playGame()




