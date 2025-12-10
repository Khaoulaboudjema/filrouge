let dishes= [" salade", "poulet", "gratin"]; 
 dishes.length 
 console.log(dishes);
 dishes[1]=" soupe"; 
 console.log(dishes);
 dishes.pop(); 
 console.log(dishes);
 dishes.lenght;
 console.log(dishes);
 
 
 let games=[ "fifa","mario","apex"];
games.forEach(element => {
     console.log("le jeu suivant a été ajouté a votre bibliothèque steam:"); 
    
});

 for (let i= 0 ; i<5 ; i ++); 


 const productNames=[ "mug","table","pc"];
 const featuredProductPriceHT = [10, 25.5, 250];
 console.log(productNames); 
 
 console.log("taille du tableau", productNames.length);
 
    function calculatePriceTTC(prixHT){
     return prixHT*1.20; 
    
 }
 function formatPrix(prix){
     return prix.toFixed(2)+" €";
 } 
//    let prixTTC = calculatePriceTTC(250);
//     console.log(formatPrix(prixTTC));

    function afficherproduitconsole (){
  productNames.forEach((element, index) => {
    console.log(element);
    console.log(index);
    
    
    let prixHT = featuredProductPriceHT[index];
    let prixTTC = calculatePriceTTC(prixHT);
    let prixFormatte = formatPrix(prixTTC);

 console.log("mes produits sont " + element + " : " + prixFormatte);
  });
   
};
afficherproduitconsole();




     
 

 
 
 
 