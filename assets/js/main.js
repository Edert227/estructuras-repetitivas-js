/**
 * Estructura Repetitiva While
 */
function mostarNumeros() {
    let numero = 1;
    let texto = "";

    window.alert("antres de entrar al while");
    while (numero <= 10) {
        texto = texto + "numero" + numero + "<br>";
        numero++;//**aumenta el 1 
    }
    document.getElementById("resultado ").innerHTML = texto;
}
/**
 * Estructura Repetitiva Do While
 */
function mostarNumerosDowhile() {
    let numero = 1;
    let texto = "";

    do {
        window.alert("dentro del do while");
        texto += "numero " + numero + "<br>";
        numero++; //aumenta en 1
    } while (numero <= 10);

    document.getElementById("resultado2 ").innerHTML = texto;
}

/**
 * Estructura Repetitiva for
 */
function mostarTablaDeMultiplicar() {
    let texto = "";//variable para almacenar el resultado acomulador
    
    for( let i= 1; i <=10; i++){
     texto += "5 x" + i + "=" + (5 * i)  + "<br>" ;
    }
    
    document.getElementById("resultado3").innerHTML = texto;
}