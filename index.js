let search = document.querySelector(".search-icon");
let search1 = document.querySelector(".search1");
let slider = document.querySelector(".slider");
let searchi = document.querySelector(".bx.bx-search");
let toggletheme = document.querySelector(".dark");
let menucont = document.querySelector(".menu-cont");
let nav = document.querySelector(".nav");
let navbar = document.querySelector(".navbar");
let menu = document.querySelector(".menu");
let menuii = document.querySelector(".bx.bx-menu");
let x = document.querySelector(".bx.bx-x");
let body = document.querySelector(".bodyuser");
let main = document.querySelector(".main");
let useri = document.querySelector(".bx.bx-user");
let usercont = document.querySelector(".usercont");
let xd = document.querySelector(".xd");
let form = document.querySelector(".formulaire");
let locate = document.querySelector(".locate");
let map = document.querySelector(".map");
let locatei = document.querySelector(".locatei");
let prechoes = document.querySelector(".prechoes");
let productun = document.querySelector(".productun");
let product1 = document.querySelector(".product1");
let bodyweb = document.querySelector(".bodyweb");
let producte1 = document.querySelector(".producte1");
let producte2 = document.querySelector(".producte2");
let piccont = document.querySelector(".piccont");
let picgrid = document.querySelector(".picgrid");
let picgrid1 = document.querySelector(".picgrid1");
let picgrid2 = document.querySelector(".picgrid2");
let picgrid3 = document.querySelector(".picgrid3");
let picgrid4 = document.querySelector(".picgrid4");
let picgrid5 = document.querySelector(".picgrid5");
let picgrid6 = document.querySelector(".picgrid6");
let picgrid7 = document.querySelector(".picgrid7");
let picgrid8 = document.querySelector(".picgrid8");
let picgrid9 = document.querySelector(".picgrid9");
let picgrid10 = document.querySelector(".picgrid10");
toggletheme.onclick = function () {
  toggletheme.classList.toggle("active");
  localStorage.setItem("darkMode", toggletheme.classList.contains("active"));

  if (toggletheme.classList.contains("active")) {
    menucont.classList.add("active");
    nav.classList.add("active");
    navbar.classList.add("active");
    producte1.classList.add("active");
    producte2.classList.add("active");
    productun.classList.add("active");
    product1.classList.add("active");
    picgrid.classList.add("active");
    picgrid1.classList.add("active");
    picgrid2.classList.add("active");
    picgrid3.classList.add("active");
    picgrid4.classList.add("active");
    picgrid5.classList.add("active");
    picgrid6.classList.add("active");
    picgrid7.classList.add("active");
    picgrid8.classList.add("active");
    picgrid9.classList.add("active");
    picgrid10.classList.add("active");
    searchi.classList.remove("active");
    search1.classList.add("active2");
    main.classList.add("active");
    slider.classList.add("active1");
    form.classList.add("active");
    prechoes.classList.add("active");
    bodyweb.classList.add("active");
    piccont.classList.add("active");
  } else {
    menucont.classList.remove("active");
    nav.classList.remove("active");
    navbar.classList.remove("active");
    producte1.classList.remove("active");
    producte2.classList.remove("active");
    productun.classList.remove("active");
    product1.classList.remove("active");
    picgrid.classList.remove("active");
    picgrid1.classList.remove("active");
    picgrid2.classList.remove("active");
    picgrid3.classList.remove("active");
    picgrid4.classList.remove("active");
    picgrid5.classList.remove("active");
    picgrid6.classList.remove("active");
    picgrid7.classList.remove("active");
    picgrid8.classList.remove("active");
    picgrid9.classList.remove("active");
    picgrid10.classList.remove("active");
    search1.classList.remove("active2");
    main.classList.remove("active");
    slider.classList.remove("active1");
    form.classList.remove("active");
    prechoes.classList.remove("active");
    bodyweb.classList.remove("active");
    piccont.classList.remove("active");
  }
};
if (localStorage.getItem("darkMode") === "true") {
  main.classList.add("active");
  navbar.classList.add("active");
  producte1.classList.add("active");
  producte2.classList.add("active");
  productun.classList.add("active");
  product1.classList.add("active");
  picgrid.classList.add("active");
  picgrid1.classList.add("active");
  picgrid2.classList.add("active");
  picgrid3.classList.add("active");
  picgrid4.classList.add("active");
  picgrid5.classList.add("active");
  picgrid6.classList.add("active");
  picgrid7.classList.add("active");
  picgrid8.classList.add("active");
  picgrid9.classList.add("active");
  picgrid10.classList.add("active");
  toggletheme.classList.add("active");
  menucont.classList.add("active");
  nav.classList.add("active");
  searchi.classList.remove("active");
  search1.classList.add("active2");
  slider.classList.add("active1");
  form.classList.add("active");
  prechoes.classList.add("active");
  bodyweb.classList.add("active");
  piccont.classList.add("active");
}
//window.onscroll = function () {
//search1.classList.remove("active");
//};
search.onclick = function () {
  search1.classList.toggle("active");
  if (search1.classList.contains("active")) {
    searchi.classList.add("active");
    menucont.classList.remove("active1");
    menuii.classList.remove("active");
    slider.classList.add("active");
  } else {
    searchi.classList.remove("active");
    slider.classList.remove("active");
  }
};

menu.onclick = function () {
  menucont.classList.toggle("active1");
  if (menucont.classList.contains("active1")) {
    menuii.classList.add("active");
    search1.classList.remove("active");
    searchi.classList.remove("active");
    slider.classList.remove("active");
  } else {
    menuii.classList.remove("active");
  }
};

x.onclick = function () {
  menucont.classList.remove("active1");
  menuii.classList.remove("active");
};
useri.onclick = function () {
  usercont.classList.toggle("active");
  if (usercont.classList.contains("active")) {
    menucont.classList.remove("active1");
    search1.classList.remove("active");
    searchi.classList.remove("active");
    menuii.classList.remove("active");
  }
};
xd.onclick = function () {
  usercont.classList.remove("active");
  locate.classList.remove("active1");
  map.classList.remove("active");
  locatei.classList.remove("active");
};
locate.onclick = function () {
  map.classList.toggle("active");
  if (map.classList.contains("active")) {
    locatei.classList.add("active");
    locate.classList.add("active1");
  } else {
    locatei.classList.remove("active");
    locate.classList.remove("active1");
  }
};
function btnscroll(direction) {
  const product1 = document.getElementById("product11");
  const scollDe = 330; // image width + margin
  product1.scrollBy({
    top: scollDe * direction,
    behavior: "smooth",
  });
}
function btnscrollun(direction) {
  const productun = document.getElementById("productun");
  const scollDe = 300; // image width + margin
  productun.scrollBy({
    left: scollDe * direction,
    behavior: "smooth",
  });
}
function btnscrolll(direction) {
  const producte1 = document.querySelector(".producte1");
  const scollDe = 300; // image width + margin
  producte1.scrollBy({
    left: scollDe * direction,
    behavior: "smooth",
  });
}
function btnscroll1(direction) {
  const producte2 = document.querySelector(".producte2");
  const scollDe = 300; // image width + margin
  producte2.scrollBy({
    left: scollDe * direction,
    behavior: "smooth",
  });
}
window.addEventListener("scroll", function () {
  if (window.scrollY > 0) {
    navbar.style.opacity = "0.7";
  } else {
    navbar.style.opacity = "1";
  }
});
