
let priceChoix = [
  { nom: "Hamburger", prix: 8.20 },
  { nom: "Frite", prix: 2.50 },
  { nom: "Coca Cola", prix: 5.50 },
]

let tab = []

let checkPrice = document.querySelectorAll(".check-cell input[type=checkbox]");
let checkSpanPrice = document.querySelectorAll(".check-cell span");
let btn = document.querySelector(".btn-price")
let displayPrice = document.querySelector(".displayPrice")

checkSpanPrice[0].innerText = priceChoix[0].prix + " €"
checkSpanPrice[1].innerText = priceChoix[1].prix + " €"
checkSpanPrice[2].innerText = priceChoix[2].prix + " €"

for(let i = 0; i < checkPrice.length; i = i + 1){
    checkPrice[i].addEventListener('change', function(){
        console.log(priceChoix[i].prix)
        tab.push(priceChoix[i].prix)

        displayPrice.innerHTML = tab.join(" + ")

        function btnResultPrice(){
        // 0 + 1 + 2 + 3 + 4
        const initialValue = 0;
        const sumWithInitial = tab.reduce(
        (accumulator, currentValue) => accumulator + currentValue,
        initialValue,
        );

        displayPrice.innerHTML = tab.join(" + ") + " = " + sumWithInitial + " €"
        // Expected output: 10
        }

        btn.addEventListener('click', btnResultPrice)
    })
}
