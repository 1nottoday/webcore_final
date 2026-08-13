import '../scss/style.scss'

const grid = document.getElementById("brandsGrid");
const button = document.getElementById("hiddencontent");
if (grid && button) {
  const img = button.querySelector("img");
  const buttonText = button.querySelector("span");

button.addEventListener("click", () => {
  grid.classList.toggle("open");

  if (grid.classList.contains("open")) {
    img.src = "img/up.svg";
    buttonText.innerText = "Скрыть";
  } else {
    img.src = "img/down.svg";
    buttonText.innerText = "Показать все";
  }
});
}

const repairsGrid = document.querySelector(".add-on_repairs");
const repairsButton = document.getElementById("hiddencontent1");
  
if (repairsGrid && repairsButton) {
const repairsImg = repairsButton.querySelector("img");
const repairsText = repairsButton.querySelector("span");
    
  repairsButton.addEventListener("click", () => {
    repairsGrid.classList.toggle("open");
      
  if (repairsGrid.classList.contains("open")) {
    repairsImg.src = "img/up.svg";
    repairsText.innerText = "Скрыть";
  } 
  else {
    repairsImg.src = "img/down.svg";
    repairsText.innerText = "Показать все";
      }
    });
  }

const brandsSwiper = new Swiper("#brandsSwiper", {
    slidesPerView: "auto",
    spaceBetween: 16,
    pagination: {
        el: "#brandsSwiper .swiper-pagination",
        type: "bullets",
        clickable: true,
    },
});

const repairsSwiper = new Swiper("#repairsSwiper", {
    slidesPerView: "auto",
    spaceBetween: 16,
    pagination: {
        el: "#repairsSwiper .swiper-pagination",
        type: "bullets",
        clickable: true,
    },
});
const pricesSwiper = new Swiper("#pricesSwiper", {
    slidesPerView: "auto",
    spaceBetween: 16,
    pagination: {
        el: "#pricesSwiper .swiper-pagination",
        type: "bullets",
        clickable: true,
    },
    slideClass: 'swiper-slide1',
});


const menuBtn = document.getElementById('menu-btn');
  const closeBtn = document.getElementById('menu-close-btn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const burgerIcon = 'img/burger.svg';
  const xburgerIcon = 'img/xburger.svg';

  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', function() {
      sidebar.classList.toggle('open');
      if (overlay) overlay.classList.add('active');
      
      if (closeBtn) {
      closeBtn.src = xburgerIcon;
      closeBtn.alt = 'xburger';
    } 
    });
  }
  

  if (closeBtn && sidebar) {
    closeBtn.addEventListener('click', function() {
      sidebar.classList.remove('open');
      if (overlay) overlay.classList.remove('active');
      if (closeBtn) {
        closeBtn.src = burgerIcon;
        closeBtn.alt = 'burger';
      }
    });
  }

  if (overlay && sidebar) {
    overlay.addEventListener('click', function() {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
      menuBtn.src = burgerIcon;
      menuBtn.alt = 'burger';
    });
  }

  