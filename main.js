/*import { product } from "./product.js";*/

const btn = document.querySelector(".btn_plus");
const card = document.querySelector(".card_apple");

const desc1 = document.querySelector(".desc_1");
const desc2 = document.querySelector(".desc_2");
const desc3 = document.querySelector(".desc_3");

function hideAll() {
  desc1.style.display = "none";
  desc2.style.display = "none";
  desc3.style.display = "none";
}

hideAll();

btn.onclick = function () {
  if (btn.textContent === "-") {
    card.style.display = "none";
    btn.textContent = "+";
    btn.classList.add("closed");
  } else {
    card.style.display = "block";
    btn.textContent = "-";
    btn.classList.remove("closed");
  }
};

const sorts = document.querySelectorAll(".card_apple .btn_type");

sorts.forEach(function (sort) {
  sort.onclick = function () {
    hideAll();

    if (sort.textContent === "Гала") {
      desc1.style.display = "flex";
    } else if (sort.textContent === "Голден") {
      desc2.style.display = "flex";
    } else if (sort.textContent === "Антоновка") {
      desc3.style.display = "flex";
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

const btnTomato = document.querySelector(".btn_tomato");
const cardTomato = document.querySelector(".card_tomato");

btnTomato.onclick = function () {
  if (btnTomato.textContent === "-") {
    cardTomato.style.display = "none";
    btnTomato.textContent = "+";
    btnTomato.classList.add("closed");
  } else {
    cardTomato.style.display = "block";
    btnTomato.textContent = "-";
    btnTomato.classList.remove("closed");
  }
};

const btnBread = document.querySelector(".btn_bread");
const cardBread = document.querySelector(".card_bread");

btnBread.onclick = function () {
  if (btnBread.textContent === "-") {
    cardBread.style.display = "none";
    btnBread.textContent = "+";
    btnBread.classList.add("closed");
  } else {
    cardBread.style.display = "block";
    btnBread.textContent = "-";
    btnBread.classList.remove("closed");
  }
};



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

const basketSort = document.querySelector(".basket_sort");
const basketCountry = document.querySelector(".basket_country");
const basketPrice = document.querySelector(".basket_price");
const basketName = document.querySelector(".basket_name");

const basketAddGala = document.querySelector(".btn_add_gala");
const basketAddGolden = document.querySelector(".btn_add_golden");
const basketAddAnton = document.querySelector(".btn_add_anton");
const basketAddCherry = document.querySelector(".btn_add_cherry");
const basketAddSliva = document.querySelector(".btn_add_sliva");
const basketAddRose = document.querySelector(".btn_add_rose");
const basketAddBaton = document.querySelector(".btn_add_baton");
const basketAddBuhanka = document.querySelector(".btn_add_buhanka");
const basketAddMilkOne = document.querySelector (".btn_add_milk-one")
const basketAddMilk = document.querySelector(".btn_add_milk")

const basketTotal = document.querySelector(".basket_total");
const basketRemove = document.querySelector(".basket_remove")

const basket = [];
function addTotal() {
  let total = 0;
  for (const product of basket) {
    total = total + product.price;
  }

  basketTotal.textContent = total;
}

function addBasket(list, number) {
  const product = { ...list[number] };
  basket.push(product);

  const p = document.createElement("p");
  p.textContent = product.price;

  basketPrice.append(p);

  const pSort = document.createElement("p");
  pSort.textContent = product.sort;

  basketSort.append(pSort);

  const pCountry = document.createElement("p");
  pCountry.textContent = product.country || product.color;

  basketCountry.append(pCountry);

  const pName = document.createElement("p");
  pName.textContent = product.name;

  basketName.append(pName);

const btnRemove = document.createElement("button")
btnRemove.textContent = product.remove;

btnRemove.onclick = function () {
  const index = basket.indexOf (product);
  basket.splice(index,1);
  basketName.children[index].remove();
  basketSort.children[index].remove();
  basketCountry.children[index].remove();
  basketPrice.children[index].remove();
  basketRemove.children[index].remove();

  addTotal();

};

basketRemove.append(btnRemove);

  addTotal();
}
basketAddGala.onclick = function () {
  addBasket(apple, 0);
};
basketAddGolden.onclick = function () {
  addBasket(apple, 1);
};
basketAddAnton.onclick = function () {
  addBasket(apple, 2);
};
basketAddCherry.onclick = function () {
  addBasket(tomato, 0);
};
basketAddSliva.onclick = function () {
  addBasket(tomato, 1);
};
basketAddRose.onclick = function () {
  addBasket(tomato, 2);
};
basketAddBaton.onclick = function () {
  addBasket(bread, 0);
};
basketAddBuhanka.onclick = function () {
  addBasket(bread, 1);
};
 basketAddMilkOne.onclick = function () {
  addBasket(milk, 0);
 };
basketAddMilk.onclick = function () {
  addBasket(milk, 1);
};





/*
const btnDelete = document.querySelector (".btn_delete")

btnDelete.onclick = function () {
  if (basket.length === 0) return;

  basket.pop();


  basketPrice.lastElementChild.remove();
  basketSort.lastElementChild.remove();
  basketCountry.lastElementChild.remove();
  basketName.lastElementChild.remove();

  addTotal ();

};*/



/*
const btnMilk = document.querySelector(".btn_add_milk");
const box = document.querySelector(".box");

let number = 0;
btnMilk.onclick = function (){

         if (number >= milk.length) return;

      const bigBox = milk[number];
      const pMilk = document.createElement ("p");
      pMilk.textContent = bigBox.food + " " + bigBox.type + " " + bigBox.money + " ";

      const btnRemove = document.createElement("button");
      btnRemove.textContent = bigBox.remove;

      btnRemove.onclick = function () {
        const element = milk.indexOf(bigBox);
        milk.splice(element, 1);
        number--;
        pMilk.remove();
      };
      pMilk.append(btnRemove);
      box.append(pMilk);
      number++;
};*/

/*
let total = 0;

basketAddGala.onclick = function (){
    total = total + 149;
    basketTotal.textContent = total;

    const p = document.createElement('p');
    p.textContent = 149;
    basketPrice.append(p);

};*/
