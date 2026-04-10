let a = prompt("karta raqam kiriting")

let b = a.trim()

if(b.length == 16){
    let sixNumber = b.slice(0, 6)
    let lastFourNumber = b.slice(12)
    let sixNumberPad = sixNumber.padEnd(12, "*")
    let formatCard = sixNumberPad + lastFourNumber
    alert("karta qabul qilindi")
    alert(`sizning kartangiz ${formatCard}`)
}else{
    alert("karta qabul qilinmadi")
}