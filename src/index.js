import "./styles.css";
import { weatherdata } from "./datafetcher";
// console.log(10000);
weatherdata();
const input = document.querySelector('input');
const location = document.querySelector('button');
location.addEventListener('click',()=>{
    weatherdata(input.value);
})
