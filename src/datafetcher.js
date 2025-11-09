const key = 'SL6JSD9WSVBTTFCZJSCTENTRC';
async function weatherdata(location = 'london',unitGroup='metric') {
    try{
        
    const reponse = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unitGroup}&key=${key}`);
    if (!reponse.ok){
        throw new Error("Failed to fetch weather data");
        
    }
    const data = await reponse.json();
    // console.log(data)
    datalooker(data); 
}
    catch (err) {
    console.error(err);
  }
}

function datalooker(data){
    const {resolvedAddress,days:{0:{tempmax,tempmin}},currentConditions:{conditions,feelslike,humidity,temp}} = data;
    console.log(resolvedAddress, conditions, feelslike, humidity, temp,tempmax,tempmin);
    const weatherdiv = document.querySelector('.weathercontent');
    const resdiv = document.createElement('div');
    weatherdiv.textContent ='';
    resdiv.textContent = `
    Location: ${resolvedAddress}
    Temp: ${temp}°
    Feels Like: ${feelslike}°
    Humidity: ${humidity}%
    Condition: ${conditions}
    High: ${tempmax}° / Low: ${tempmin}°
    `;

    weatherdiv.appendChild(resdiv);

}

export {weatherdata};