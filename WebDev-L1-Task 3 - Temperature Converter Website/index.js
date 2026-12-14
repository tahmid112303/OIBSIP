let celciusInput = document.getElementById("celcius");
let farhenheitInput = document.getElementById("farhenheit");
let kelvinInput = document.getElementById("kelvin");
let clearBtn = document.getElementById("btn");

celciusInput.addEventListener('input', ()=>{
    let celciusTemperature = parseFloat(celciusInput.value)
    let farhenheitTemperature = (celciusTemperature*(9/5)) + 32
    let kelvinTemperature = celciusTemperature + 273.15

    if(celciusTemperature < -273.15){
        alert("Temperature cannot be lower than -273.15 degrees Celcius / 0 Kelvin. This is the abolute zero temperature.");

    }else{
        farhenheitInput.value = farhenheitTemperature.toFixed(2) 
        kelvinInput.value = kelvinTemperature.toFixed(2)
    }
})

farhenheitInput.addEventListener('input', ()=>{
    let farhenheitTemperature = parseFloat(farhenheitInput.value)
    let celciusTemperature = (farhenheitTemperature-32) * (5/9)
    let kelvinTemperature = ((farhenheitTemperature-32) * (5/9)) + 273.15

    if(farhenheitTemperature < -459.67){
        alert("Temperature cannot be lower than -459.67 degrees Farhenheit / 0 Kelvin. This is the abolute zero temperature.")

    }else{
        celciusInput.value = celciusTemperature.toFixed(2)
        kelvinInput.value = kelvinTemperature.toFixed(2)
    }

})

kelvinInput.addEventListener('input', ()=>{
    let kelvinTemperature = parseFloat(kelvinInput.value)
    let celciusTemperature = kelvinTemperature - 273.15
    let farhenheitTemperature = ((kelvinTemperature - 273.15)*(9/5))+32

    if(kelvinTemperature >= 0){
        celciusInput.value = celciusTemperature.toFixed(2)
        farhenheitInput.value = farhenheitTemperature.toFixed(2)
    }else{
        alert("Temperature cannot be lower than 0 Kelvin. This is the abolute zero temperature.")
    }
})

clearBtn.addEventListener('click', ()=> {
    celciusInput.value = '';
    farhenheitInput.value = '';
    kelvinInput.value = '';
})