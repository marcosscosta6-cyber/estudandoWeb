function relogio() {
    const timer = new Date();
   const hora = timer.getHours();
   const minutos = timer.getMinutes();
   const seconds = timer.getSeconds();
   const miliseconds = timer.getMilliseconds();
    let temp = String(hora % 12);
    if (temp === 0) {
        temp = "12";
    }
temp += (minutos < 10 ? ":0" : ":") + minutos;
temp += (seconds < 10 ? ":0" : ":") + seconds;
temp += (miliseconds <10 ? ":0" : ":") + miliseconds;   
temp += hora >= 12 ? " P.M." : " A.M.";
return temp
}


console.log(relogio()); 