// const cardcontainer= document.getElementById("cardcontainer");
// let nom ="Boudjema";
// let prenom ="khaoula";
// let age= 28; 
// let h2 = document.createElement("h2");
// h2.textContent= nom +" " + prenom; 
// let p = document.createElement("p");
// p.textContent=  "Age: "+ 28 ; 
// cardcontainer.appendChild(h2);
// cardcontainer.appendChild(p); 
/*************************************************
 * EXERCICE 4 - Fonctions de prix
 * Notions : function, paramètres, return, toFixed
 *************************************************/

/* --- Correction Exercice 1, 2 & 3 --- */

const shopName = "Ma Boutique JS";
const city = "Lyon";
let isOpen = true;
let productCount = 3;
let slogan = "Des goodies pour développeurs passionnés !";

const taglineElement = document.querySelector(".site-tagline");
if (taglineElement) {
  taglineElement.textContent =
    "Bienvenue dans " + shopName + " à " + city + " 👋";
}

const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

let welcomeMessage =
  "Bienvenue dans " + shopName + " située à " + city + " !";
let welcomeMessage2 = `Bienvenue dans ${shopName} à ${city} !`;
let sloganLength = slogan.length;
let sloganUppercase = slogan.toUpperCase();
let sloganModified = slogan.replace("goodies", "trésors");

const TVA = 0.2;
let examplePriceHT = 20;
let examplePriceTTC = examplePriceHT + examplePriceHT * TVA;
let salesCount = 2;

/* --- Nouveautés Exercice 4 --- */

// Fonction qui calcule un prix TTC à partir d'un prix HT
function calculatePriceTTC(priceHT) {
  return priceHT + priceHT * TVA;
}

// Fonction qui formate un prix en "xx,xx €"
function formatPrice(price) {
  return price.toFixed(2).replace(".", ",") + " €";
}

// Tests dans la console
console.log("Prix TTC pour 10€ HT :", formatPrice(calculatePriceTTC(10)));
console.log(
  "Prix TTC pour 19,99€ HT :",
  formatPrice(calculatePriceTTC(19.99))
);

/* --- Rendu visuel Exo 4 --- */

const cartMessageElement = document.getElementById("cart-message");
if (cartMessageElement) {
  cartMessageElement.textContent =
    "Les fonctions de calcul et de formatage des prix sont prêtes ✅";
}

// Crée une fonction createFeaturedProductCard() qui devra :

// créer un élément <article>
// créer un <img> et définir sa src et son alt
// créer un <h3> contenant le nom du produit
// calculer le prix TTC du produit à partir du prix HT
// formater ce prix TTC avec formatPrice()
// créer un <p> contenant le prix TTC
// créer un <p> contenant la description du produit
// ajouter tous ces éléments dans l’article

       let featuredProductName="PC";
        let featuredProductPriceHT=200; 
        let featuredProductDescription=" PC ASUS"; 
       let featuredProductImage="https://www.hp.com/content/dam/sites/worldwide/personal-computers/consumer/desktops-and-all-in-ones/omnstudio-x-aio-ai-pc_mobile-v2@2x.png";
     const productList= document.getElementById("product-list"); 

function createFeaturedProductCard(){ 
      const article= document.createElement("article");
      let img = document.createElement("img");
      img.src=featuredProductImage;
      img.alt= "LogoJavascript"; 

      let title= document.createElement("h3"); 
     title.textContent=featuredProductName; 

     const priceTTC= calculatePriceTTC(featuredProductPriceHT); 
     let formattedPrice= formatPrice(priceTTC); 

     const priceParagraph= document.createElement("p");
     priceParagraph.textContent=formattedPrice; 
     let description= document.createElement("p") ; 
     description.textContent = "PC Asus"; 
     productList.appendChild(article);
     article.appendChild(img);
     article.appendChild(title);
     article.appendChild(priceParagraph);
     article.appendChild(description); 

    return article;   
     
}
// Affichage du produit vedette dans la page 
    productList.innerHTML= ""; 

     createFeaturedProductCard();

     


