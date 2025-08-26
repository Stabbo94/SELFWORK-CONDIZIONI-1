let voto = 30;

// Programma per conversione voto (if)
if (voto < 18){
    console.log('Insufficiente');
} else if (voto >= 18 && voto < 21){
    console.log('Sufficiente');
} else if (voto >= 21 && voto < 24){
    console.log('Buono');
} else if (voto >= 24 && voto < 27){
    console.log('Distinto');
} else if (voto >= 27 && voto <= 29){
    console.log('Ottimo');
} else if (voto == 30){
    console.log('Eccellente');
} else {
    console.log('Valore del voto non valido');
}


// Programma per conversione voto (switch)
switch(true){
    case voto < 18:
    console.log('Insufficiente');
    break; 
    
    case voto >= 18 && voto < 21:
    console.log('Sufficiente');
    break;
    
    case voto >= 21 && voto < 24:
    console.log('Buono');
    break;
    
    case voto >= 24 && voto < 27:
    console.log('Distinto');
    break;
    
    case voto >= 27 && voto < 29:
    console.log('Ottimo');
    break;
    
    case voto == 30:
    console.log('Eccellente');
    break;
    
    default:
    console.log('Valore del voto non valido');
    break;
    
    
}























