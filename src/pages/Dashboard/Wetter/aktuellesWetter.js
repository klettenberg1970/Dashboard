
const latKoeln = 50.9333;
const lonKoeln = 6.95;

const url = `https://api.open-meteo.com/v1/forecast` +
            `?latitude=${latKoeln}` +
            `&longitude=${lonKoeln}` +
            `&hourly=temperature_2m,rain,precipitation,weather_code` +
            `&current=temperature_2m,relative_humidity_2m,precipitation,rain,weather_code,wind_speed_10m` +
            `&timezone=Europe%2FBerlin`;

export const getAktuellesWetter = async () => {
  const response = await fetch(url);
  const daten = await response.json();
  return daten.current.temperature_2m
};



// console.log(daten);
  // // Beispiel: aktuelle Temperatur ausgeben
  // console.log('Aktuelle Temperatur in Köln:', daten.current.temperature_2m, '°C');
  // console.log('Luftfeuchtigkeit:', daten.current.relative_humidity_2m, '%');
  // console.log('Windgeschwindigkeit:', daten.current.wind_speed_10m, 'km/h');