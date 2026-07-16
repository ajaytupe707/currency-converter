let fromcurrency=document.getElementById("fromcurrency")
 let tocurrency=document.getElementById("tocurrency")
async function fetchcurrencycode()
 { 
    let response= await fetch("https://api.frankfurter.dev/v1/currencies")  
   let dataobject= await response.json()
   let currencycodesAndDescription =Object.entries(dataobject)
    console.log(currencycodesAndDescription);
     for(let currencycodeAndDescription of currencycodesAndDescription )
     {
        // console.log(currencycodesAndDescription[0]);
        // console.log(currencycodesAndDescription[1]);
        console.log(`${currencycodeAndDescription[0]}:${currencycodeAndDescription[1]}`);
        let option= document.createElement("option")
        option.setAttribute("value",currencycodeAndDescription[0])
        option.textContent=(`${currencycodeAndDescription[0]}:${currencycodeAndDescription[1]}`)
        fromcurrency.appendChild(option)
        tocurrency.appendChild(option.cloneNode(true))
     }
}
fetchcurrencycode()

let btn =document.getElementById("btn")
let inputAmount=document.getElementById("inputAmount")
btn.addEventListener("click",()=>
    {
        let from = fromcurrency.value
        let to = tocurrency.value
        let amount = inputAmount.value
        

        console.log(from);
         console.log(to);  
        console.log(amount);
        convertCurrency(from,to,amount)
       
    }
)
  
let outputamount =document.getElementById("outputAmount")
async function convertCurrency(from,to,amount)
{
    let response= await fetch (`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`)
    let data =await response.json()
    const convertedAmount = (amount * data.rates[to]).toFixed(2);
    console.log(convertCurrency);
     
    outputamount.value=convertedAmount
    
}

