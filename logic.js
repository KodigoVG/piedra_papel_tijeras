function getUserValue(){
    let option = prompt(`Elige tu opcion: piedra, papel o tijera`)
    return option.toLowerCase()

}

function getComputerValue(){
    let option = Math.floor(Math.random() * 3) // 0 = piedra, 1 = papel, 2 = tijera
    return String(option)
    
}

function playRound(userInput, compuInput){


    //Computadora gana
    if ((userInput === `piedra` && compuInput === `1`) || (userInput === `papel` && compuInput === `2`) || (userInput === `tijera` && compuInput === `0`)){
        alert(`computadora gana`)
        return `computadora`
    }

    //usuario gana 
    else if((compuInput === `0` && userInput === `papel`) || (compuInput === `1` && userInput === `tijera`) || (compuInput === `2` && userInput === `piedra`)){
        alert(`Usuario gana`)
        return `usuario`
    }

    else{
        alert(`Empate`)
        return `empate`
    }
}

function getWinner(usuario, computadora){
    if (usuario > computadora){
        alert(`usuario gano. [usuario: ${usuario} puntos] [computadora: ${computadora} puntos]`)
    }

    else if(usuario < computadora){
        alert(`Computadora gano. [usuario: ${usuario} puntos] [computadora: ${computadora} puntos]`)
    }

    else{
        alert(`empate`)
    }

}

function playGame(){
    let usuario = 0
    let computadora = 0

    for (let i=1; i<=5; i++){
        let ganador = playRound(getUserValue(), getComputerValue())        

        if (ganador === `computadora`){
            computadora += 1
        }

        else if (ganador === `usuario`){
            usuario += 1
        }
    }

    getWinner(usuario, computadora)

}

playGame()




