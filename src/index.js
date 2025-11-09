import "./styles.css";
import { weatherdata } from "./datafetcher";
// console.log(10000);
// weatherdata();
const input = document.querySelector('input');
const location = document.querySelector('.gatherinfobutton');
location.addEventListener('click',()=>{
    if(!input.value){
        alert("enter location");
    }
    weatherdata(input.value);
})

const degree = document.querySelector('.metricchange');
degree.addEventListener('click',()=>{
    if(degree.textContent == 'Celsius'){
    weatherdata(input.value,'us');
    degree.textContent = 'Farenheit';}
    else{
        weatherdata(input.value,'metric');
    degree.textContent = 'Celsius';
    }
})


