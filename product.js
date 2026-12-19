   /*const apple = {
    "Гала":      { country: "Беларусь", price: 149 },
    "Голден":    { country: "Польша",   price: 169 },
    "Антоновка": { country: "Россия",   price: 129 }
};*/




const apple = [
        { name: "🍎", sort: "Гала",      country: "Беларусь", price: 149, remove:"🗑️" },
        { name: "🍎", sort: "Голден",    country: "Польша",   price: 169, remove:"🗑️" },
        { name: "🍎", sort: "Антоновка", country: "Россия",   price: 129, remove:"🗑️" },
];



const tomato = [
        {  name: "🍅", sort: "Черри",          country: "Турция",        price: 259, remove:"🗑️"},
        { name: "🍅", sort: "Сливовидный",    country: "Россия",        price: 199,  remove:"🗑️" },
        {  name: "🍅",sort: "Розовый",        country: "Азербайджан",   price: 249,  remove:"🗑️" },
]


const bread = [
        { name: "🥖", sort: "Батон",      country: "Белый",    price: 45, remove:"🗑️" },
        { name: "🍞", sort: "Буханка",    country: "Чёрный",   price: 89, remove:"🗑️"},
        
]

const milk = [
        {name: "🥛",  sort: "Молоко", country: "2.5%", price: 79, remove:"🗑️"},
        {name: "🥛",  sort: "Молоко", country: "3.2%", price: 89,  remove:"🗑️"},]

/*
let box = [ {count: 100, ru:"рубли", remove:"стереть"},
            {count: 200, ru:"рубли", remove:"стереть"}
            ];


const btnBox = document.querySelector (".btn_box");
const textBox = document.querySelector (".text");

let index = 0;

   btnBox.onclick = function () {
  if (index >= box.length) return;

  const item = box[index];

  const p = document.createElement("p");
  p.textContent = item.count + " " + item.ru + " ";

  const btnRemove = document.createElement("button");
  btnRemove.textContent = item.remove;

  btnRemove.onclick = function () {
    const pos = box.indexOf(item);
    box.splice(pos, 1);
    index--;
    p.remove();
  };

  p.append(btnRemove);
  textBox.append(p);
  index++;
};
*/
   

/*
console.log(apple[0].sort, apple[0].country, apple[0].price);
  console.log(apple[1].sort, apple[1].country, apple[1].price);
  console.log(apple[2].sort, apple[2].country, apple[2].price); 

const basket = [];


basketAddGala.onclick = function () {
  basket.push({ name: "Гала", price: apple["Гала"] });


}*/


/*

const basketSort = document.querySelector('.basket_sort');
const basketCountry = document.querySelector ('.basket_country');
const basketPrice = document.querySelector ('.basket_price');
const basketAddGala = document.querySelector('.btn_add_gala')


    basketAddGala.onclick = function (){
    basketSort.textContent =  '\u00A0' + apple[0].sort + '\u00A0';
    basketCountry.textContent = '\u00A0' + apple[0].country + '\u00A0';
    basketPrice.textContent = '\u00A0' + apple[0].price + '\u00A0';

}

    const basketAddGolden = document.querySelector('.btn_add_golden')


    basketAddGolden.onclick = function (){
    basketSort.textContent =  '\u00A0' + apple[1].sort + '\u00A0';
    basketCountry.textContent = '\u00A0' + apple[1].country + '\u00A0';
    basketPrice.textContent = '\u00A0' + apple[1].price + '\u00A0';

}*/




