const cl = console.log;

cl(window.location.search);

const params = new URLSearchParams(window.location.search);

const code = params.get("code");

const API_URL = `https://restcountries.com/v3.1/alpha/${code}`;

async function loadCountry() {
   try{
     let res = await fetch(API_URL);
    let data = await res.json();
    if(!res.ok){
        throw new Error('Something went wrong!!!')
    }
    cl(data[0])

document.getElementById('flagImg').src = data[0].flags.png
 document.getElementById('officialName').innerText= data[0].name.common;
 document.getElementById('capital').innerText= data[0].capital?.[0] || "N/A";
 document.getElementById('region').innerText= data[0].region;
 document.getElementById('population').innerText= data[0].population;
 document.getElementById('area').innerText= data[0].area;
 document.getElementById('language').innerText= Object.values(data[0].language || {}).join(", ");
 document.getElementById('currencies').innerText=  Object.values(data[0].currencies.EUR);
 document.getElementById('maps').href= data[0].maps.googleMaps;
 document.getElementById('borders').innerText= data[0].borders;




    let countryBorderLink = (data[0].borders || ["no borders"]).map(c => {
       return`<a href="country.html?code=${c}" class="btn btn-link">${c}</a>`
    })
    cl(countryBorderLink);
    document.getElementById('borders').innerHTML = countryBorderLink.join(" ")
   }catch(err){
    cl(err)
   }
}
loadCountry();












