const key = 'SL6JSD9WSVBTTFCZJSCTENTRC';
async function weatherdata(location = 'london',unitGroup='metric') {
    try{
    const reponse = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unitGroup}&key=${key}`);
    if (!reponse.ok){
        throw new Error("Failed to fetch weather data");
        
    }
    const data = await reponse.json();
    console.log(data); }
    catch (err) {
    console.error(err);
  }
}

export {weatherdata};