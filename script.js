//moduli
// 27 % 7 = 6
// 25 % 5 = 0
//30 % 3 = 0
//32 % 3 =2
// 17 % 5 =2
//17 % 3 =2

//esercizio 

// da 0 a 50000000 <= 

for (let i = 0; i <= 50000000; i++) {
    // se il numero e uguale 16031989 devi scrivere awsome 
    if  (i === 16031989) { 
        console.log("awsome");
    }
    // se il numeroe ugaule a 5122025 devi scrivere turning point
    else if ( i === 5122025) {
        console.log("turning point");
    }
    //se il numero finisce con 89 devi scrivere best of all sia awsome  
     if ( i.toString().endsWith("89")) { // converto in stringa per usare endswith
        console.log("best of all");
    }
    // se inizia con 1609 devi scrivere not bad at all 
    if ( i.toString().startsWith ("1609")) {
        console.log("not bad at all");
    }
   

}




  
