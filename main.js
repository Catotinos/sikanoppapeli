const numerot = [1, 2, 3, 4, 5, 6];
var pelaajat = [];
var pelaajanumero = 0;
var pelaaja = null;
var pisteet = [];
var kaksinoppaa = false;
document.getElementById("pelaajalisays").addEventListener('click', lisaapelaaja);
document.getElementById("pelinaloitus").addEventListener('click', peli);
document.getElementById("heitanoppaa").addEventListener('click', heita);
document.getElementById("lopeta").addEventListener('click', lopeta);
pelinapit = document.getElementsByClassName("peli");
muut = document.getElementsByClassName("kohta");
pelaajanimi = document.getElementById("pelaajanimi");
heitonluku = document.getElementById("luku");
voittaja = document.getElementById("voitto");
voittoteksti = document.getElementById("voittoteksti");


var tuplat = 0;

function lisaapelaaja() {
    let elementname = document.getElementById("pelaaja").value;
    if(elementname.length < 1){
        alert('Anna nimi');
        return;
    }
    window[elementname] = {
        nimi: elementname,
        pisteet: 0,
    }
    pelaajat.push(window[elementname]);
    let newelement = document.createElement('li');
    let newelementtext = document.createTextNode(elementname);
    newelement.appendChild(newelementtext);
    newelement.id = elementname;
    document.querySelector('#itemList').appendChild(newelement)
    document.getElementById("pelaaja").value = "";
}

function peli() {
    if(document.querySelector('input[type = radio]:checked') == null){
        alert("valitse nopat");
        return;
    }
    if(pelaajat.length == 0){
        alert("Lisää pelaajia");
        return;
    }
    const noppienmaara = document.querySelector('input[type = radio]:checked').value
    if(noppienmaara == "kaksi"){
        kaksinoppaa = true;
    }
    maksimipisteet = document.getElementById("pisteet").value
    pelaaja = pelaajat[pelaajanumero];
    pelaajanimi.innerHTML = pelaaja.nimi;

    for(let i = 0, len = pelinapit.length; i < len; i++){
        pelinapit[i].style.display = "block";
    }
    for(let i = 0, len = muut.length; i < len; i++){
        muut[i].style.display = "none";
    }
    
}

function heita(){
    const satunnainen1 = Math.floor(Math.random() * numerot.length);
    const satunnainen2 = Math.floor(Math.random() * numerot.length)
    numero = numerot[satunnainen1];
    numero2 = numerot[satunnainen2];
    if(kaksinoppaa == true){
        if(numero == 1 && numero2 == 1){
            heitonluku.innerHTML = "heitit kaksi 1:stä, sait 25 pistettä";
            pisteet.push(25);
        }else if(numero == 1 || numero2 == 1){
            heitonluku.innerHTML = "Heitit 1, vuoro vaihtuu";
            pisteet = [];
            tuplat = 0;
            vaihdapelaajaa();
        }else if(numero != 1 && numero2 != 1 && numero != numero2){
            heitonluku.innerHTML = numero + " " + "ja" + " " + numero2;
            pisteet.push(numero);
            pisteet.push(numero2);
        }else if(numero != 1 && numero2 != 1 && numero == numero2){
            tuplat += 1;
            if(tuplat == 3){
                heitonluku.innerHTML = "heitit 3 tuplaa, vuoro vaihtuu";
                pisteet = [];
                tuplat = 0;
                vaihdapelaajaa();
            }
            else{
                heitonluku.innerHTML = "heitit tuplat luvut" + " " + numero + " " + numero2 + " " + "tuplataan";
                yht = numero + numero2;
                kertaus = yht * 2;
                pisteet.push(kertaus);
            }
        }
    }
    else {
        
        ;
        if(numero == 1) {
            heitonluku.innerHTML = "Heitit 1, vuoro vaihtuu";
            pisteet = [];
            vaihdapelaajaa();
        } else {
            heitonluku.innerHTML = numero;
            pisteet.push(numero);
        }
    }

}

function lopeta(){
    for (let i = 0, len = pisteet.length; i < len; i++){
        pelaaja.pisteet += pisteet[i];
    }
    if(pelaaja.pisteet >= maksimipisteet){
        for(let i = 0, len = pelinapit.length; i < len; i++){
            pelinapit[i].style.display = "none";
            voittaja.innerHTML = pelaaja.nimi + " VOITTI!";
            voittoteksti.innerHTML = "refresh:saa sivusto aloittaaksesi alusta";
        }
    }
    pisteet = [];
    tulosmuunnos = document.getElementById(pelaaja.nimi);
    tulosmuunnos.innerHTML = pelaaja.nimi + " " + pelaaja.pisteet;
    vaihdapelaajaa();
}

function vaihdapelaajaa(){
    pelaajanumero += 1;
    if (pelaajat[pelaajanumero] == undefined){
        pelaajanumero = 0;
        pelaaja = pelaajat[pelaajanumero];
        pelaajanimi.innerHTML = pelaaja.nimi;
    } else {
        pelaaja = pelaajat[pelaajanumero];
        pelaajanimi.innerHTML = pelaaja.nimi;
    }

}