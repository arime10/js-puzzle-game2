var satir=4;
var sutun=4;

var doluResim;
var bosResim;

var Siralar=0;

var resimSirasi = ["1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16"];

window.onload = function(){
    for(let a=0; a < satir; a++){
        for(let b=0; b < sutun; b++){

            let tile =document.createElement("img");  // <img> tagı oluşturduk
            tile.id=a.toString()+ "-" + b.toString();  //tahtadaki resimlerin konumunu vericek
            tile.src=resimSirasi.shift() + ".jpg";

            //Sürükleme fonksiyonu
            tile.addEventListener("dragstart",suruklemeBasla);  // dokunduğun resim sürüklenir
            tile.addEventListener("dragover",suruklemeBitir);   // resmi hareket ettirmek
            tile.addEventListener("dragenter",suruklemeGiris);   // resmi başka resime hareket ettirme
            tile.addEventListener("dragleave",suruklemeAyril);   //sürüklnemiş resim başka resimden ayrılır
            tile.addEventListener("drop",suruklemeBirak);         // sürüklenmiş resmi bırakma başka rsmin üstüne bırakma
            tile.addEventListener("dragend",suruklemeSon);        // 2 resmi değiştirir




            document.getElementById("Tahta").append(tile);  // tag ı tek tek girmemize yaradı

        }
    }
}

function suruklemeBasla(){
    doluResim=this;  // resim sürüklendi
}
function suruklemeBitir(e){
    e.preventDefault();
}
function suruklemeGiris(e){
    e.preventDefault();
}
function suruklemeAyril(){

}
function suruklemeBirak(){
    bosResim=this; // resimin bırakıldığını ifade eder
}
function suruklemeSon(){

    if(!bosResim.src.includes("1.jpg")){
        return ;
    }

    let doluYer=doluResim.id.split("-");
    let a=parseInt(doluYer[0]);
    let b=parseInt(doluYer[1]);

    let bosYer=bosResim.id.split("-");
    let a2=parseInt(bosYer[0]);
    let b2=parseInt(bosYer[1]);

    let solaKay = a == a2 && b2 == b-1;
    let sagaKay = a == a2 && b2 == b+1;

    let yukariKay = b == b2 && a2 == a-1;
    let asagiKay = b == b2 && a2 == a+1;

    let hareket = solaKay || sagaKay || yukariKay || asagiKay;


    if(hareket){
    let dolu_resim=doluResim.src;
    let bos_resim=bosResim.src;

    doluResim.src=bos_resim;
    bosResim.src=dolu_resim; 

    Siralar+=1;
    document.getElementById("Siralar").innerText = Siralar;

    }

}

