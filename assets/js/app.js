const cl = console.log;

const countriesRow = document.getElementById('countriesRow');

//https://restcountries.com/v3.1/all?fields=name,cca2,flags,region
BASE_URL = `https://restcountries.com/v3.1/all`;

(async function fetchallCountries() {
  try {
    let COUNTRY_URL = `${BASE_URL}/?fields=name,cca2,flags,region`;

    let res = await fetch(COUNTRY_URL, {
      method: "GET",
      body: null,
    });
    if (!res.ok) {
      throw new Error("Something went wrong");
    }
    let data = await res.json();

    cl(data);

    data.map(c => {
      let col = document.createElement('div');
      col.className = `col-12 col-sm-6 col-md-4 col-lg-3 mb-3`;

      col.innerHTML = ` <div
            class="card countryCard shadow-sm h-100"
            role="region"
            aria-label="Country card: Antigua and Barbuda"
            data-code="${c.cca2}"
          >
            <img
              src="${c.flags.png}"
              class="card-img-top"
              alt="${c.flags.alt}"
              title="${c.flags.alt}"
              loading="lazy"
            />
            <div class="card-body">
              <h5 class="card-title mb-1">${c.name.common || c.name.offical}</h5>
              <p class="card-text text-muted mb-0">
                <small>Code: <span class="fw-bold">${c.cca2}</span></small>
              </p>
            </div>
          </div>`
          col.addEventListener("click", ()=> {
            cl(c.cca2)
            window.location.href = `country.html?code=${c.cca2}&test=testQueryParams`
          })

          countriesRow.append(col);
    })
  } catch (err) {
    cl(err.message);
  }
})();
