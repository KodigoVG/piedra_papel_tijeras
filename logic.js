function getUserValue(){
    let option = prompt(`Elige tu opcion: piedra, papel o tijera`)
    return option

}

function getComputerValue(){
    let option = Math.floor(Math.random() * 2) // 
    return option
    
}


