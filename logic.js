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
    }

    //usuario gana 
    else if((compuInput === `0` && userInput === `papel`) || (compuInput === `1` && userInput === `Tijeras`) || (compuInput === `2` && userInput === `piedra`)){
        alert(`Usuario gana`)
    }

    else{
        alert(`Empate`)
    }

    
}



