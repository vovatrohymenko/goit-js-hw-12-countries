import Handlebars from "handlebars";
import countriesCard from "bundle-text:../template/countriesCard.hbs";
import { countriesCardAPI } from "./api.js";
import { error } from "@pnotify/core";
import "@pnotify/core/dist/PNotify.css";
import "@pnotify/core/dist/BrightTheme.css";

const countriesContainer = document.getElementById("countries-content");
const countriesTemplate = Handlebars.compile(countriesCard);

export const renderCountries = (countries) => {
  countriesContainer.innerHTML = countriesTemplate({ countries });
};

const searchCountry = (name) => {
  return fetch(
    `${countriesCardAPI}/name/${name}?fullText=true&fields=name,capital,population,languages,flags`
  )
    .then((res) => {
      if (!res.ok) throw new Error("Country not found");
      return res.json();
    })
    .then((data) => {
      return data.map((country) => ({
        name: country.name.common,
        capital: country.capital ? country.capital[0] : "No capital",
        population: country.population,
        languages: country.languages ? Object.values(country.languages) : [],
        flag: country.flags.png,
      }));
    })
    .catch(() => {
      error({
        text: "Помилка! Введіть правильну назву країни.",
        delay: 2000,
      });
      return [];
    });
};

const form = document.getElementById("country-search-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const countryName = e.target.country.value.trim();
  if (!countryName) return;

  searchCountry(countryName).then((countries) => {
    if (countries.length === 0) return;
    renderCountries(countries);
  });
});
