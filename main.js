
/*import { product } from "./product.js";*/

const btn = document.querySelector('.btn_plus');
const card = document.querySelector('.card_apple');

const desc1 = document.querySelector('.desc_1');
const desc2 = document.querySelector('.desc_2');
const desc3 = document.querySelector('.desc_3');

function hideAll() {
  desc1.style.display = 'none';
  desc2.style.display = 'none';
  desc3.style.display = 'none';
}

hideAll();

btn.onclick = function () {
  if (btn.textContent === '-') {
    card.style.display = 'none';
    btn.textContent = '+';
    btn.classList.add('closed');
  } else {
    card.style.display = 'block';
    btn.textContent = '-';
    btn.classList.remove('closed');
  }
};

const sorts = document.querySelectorAll('.card_apple .btn_type');

sorts.forEach(function (sort) {
  sort.onclick = function () {
    hideAll();

    if (sort.textContent === 'Гала') {
      desc1.style.display = 'flex';
    } else if (sort.textContent === 'Голден') {
      desc2.style.display = 'flex';
    } else if (sort.textContent === 'Антоновка') {
      desc3.style.display = 'flex';
    }
  };
});


/*

const btnAdd1 = document.querySelector ('.btn_add_gala')
const btnAdd2 = document.querySelector ('.btn_add_golden')
const btnAdd3 = document.querySelector ('.btn_add_anton')


btnAdd1.onclick = function () {
  basket.push({ name: "Гала", price: apple["Гала"] });

}

const descTomato1 = document.querySelector('.desc_tomato_1')
const descTomato2 = document.querySelector('.desc_tomato_2')
const descTomato3 = document.querySelector('.desc_tomato_3')

*/

const btnTomato = document.querySelector('.btn_tomato')
const cardTomato = document.querySelector('.card_tomato')

btnTomato.onclick = function () {
  if (btnTomato.textContent === '-') {
    cardTomato.style.display = 'none';
    btnTomato.textContent = '+';
    btnTomato.classList.add('closed');
  } else {
    cardTomato.style.display = 'block';
    btnTomato.textContent = '-';
    btnTomato.classList.remove('closed');
  }
};


const btnBread = document.querySelector ('.btn_bread')
const cardBread = document.querySelector ('.card_bread')

btnBread.onclick = function (){
  if(btnBread.textContent === '-') {
    cardBread.style.display = 'none';
    btnBread.textContent = '+';
    btnBread.classList.add('closed');
  }
  else {
    cardBread.style.display = 'block';
    btnBread.textContent = '-';
    btnBread.classList.remove('closed');
  }
}

/*function addApple(sort) {
  basket.push({
    name: "Яблоки",
    sort: sort,
    country: apple[sort].country,
    price: apple[sort].price,
    kg: 1
  })
  console.log(basket)
}

document.querySelector('.btn_add_gala').onclick = function (){
  addApple("Гала")
};
document.querySelector('.btn_add_golden').onclick = function (){
  addApple("Голден")
  
};
document.querySelector('.btn_add_anton').onclick = function (){
  addApple("Антоновка")
};*/


const basketSort = document.querySelector('.basket_sort');
const basketCountry = document.querySelector('.basket_country');
const basketPrice = document.querySelector('.basket_price');

const basketAddGala = document.querySelector('.btn_add_gala');
const basketAddGolden = document.querySelector('.btn_add_golden');
const basketAddAnton = document.querySelector('.btn_add_anton');

const basketTotal = document.querySelector ('.basket_total');

let total = 0;

basketAddGala.onclick = function (){
    total = total + 149;
    basketTotal.textContent = total;

    const p = document.createElement('p');
    p.textContent = 149;
    basketPrice.append(p);

};