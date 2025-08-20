
let form = document.getElementById('form1')
form.addEventListener('submit',(e)=>{
    e.preventDefault()
    // console.log(document.getElementById('address').value)
    weatherFun()
    form.reset()
})
const errorF = document.getElementById('error')
const locationF = document.getElementById('location')
const forecastF = document.getElementById('forecast')
const latitudeF = document.getElementById('latitude')
const longitudeF = document.getElementById('longitude')
const h2forRemove = document.getElementById('forRemove')



// async --> function return promise
let weatherFun = async() =>{
    try{
        const address = document.getElementById('address').value
        const res = await fetch('http://localhost:3000/weather?address='+address)
        const data = await res.json()
        console.log(data)
       
       
        if (data.error) {
            h2forRemove.style.display = 'none';
            setTimeout(() => {
                errorF.innerText = "ERROR : " + data.error;
                locationF.innerText = '';
                forecastF.innerText = '';
                latitudeF.innerText = '';
                longitudeF.innerText = '';
            }, 3000); 
        }
        else {
            h2forRemove.style.display = 'none';
            setTimeout(() => {
                locationF.innerText = "Country Is : " + data.location;
                forecastF.innerText = "Forecast Is : " + data.forecast;
                latitudeF.innerText = "Latitude Is : " + data.latitude;
                longitudeF.innerText = "Longitude Is : " + data.longitude;
                errorF.innerText = '';
            }, 3000); 
        }




























    }
    catch(e){
        console.log(e)
    }
}