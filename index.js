alive=false
blackjack=false
let firstcard=random()
let secondcard=random()
cards=[firstcard,secondcard]
total=firstcard+secondcard
function startgame(){
    alive=true
    document.getElementById("cards").innerHTML=cards
    document.getElementById("total").innerText=total
    for (cards===1;cards<cards.length;cards+=cards){
        cards+=cards+" "
    }
    if (total<=20){
        m="ما زلت على قيد الحياة و يمكنك الاتيان ببطاقة جديدة"
    }
    else if (total===21){
        blackjack=true
        m="لقد انتصرت مبروك انك سعيد الحظ"
    }
    else if(total>21){
        alive=false
        m="للاسف لقد خسرت حظ اوفر المرة المقبلة"
    }
    document.getElementById("mode").innerText=m
}
function random(){
    let count=Math.floor(Math.random()*13)+1
    if (count>11){
        return 10
    }
    else if(count===1){
        return 11
    }
    else{
        return count
    }
}
function newcard() {
    if(alive===true && blackjack===false){
        let thirdnum=random()
        total=total+thirdnum
        cards.push(thirdnum)
        startgame()
    }
}