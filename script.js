// Script simples para animações extras
document.addEventListener("DOMContentLoaded", () => {
  // Animação suave no scroll
  const sections = document.querySelectorAll(".section, .hero");
  const options = { threshold: 0.2 };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("show");
      }
    });
  }, options);

  sections.forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
  });
});





//
const searchBar = document.getElementById('searchBar');
const comicContainer = document.getElementById('comicContainer');

searchBar.addEventListener('input', () => {
    const searchTerm = searchBar.value.toLowerCase();
    const comics = comicContainer.getElementsByClassName('comic-card');

    for (let comic of comics) {
        const title = comic.querySelector('h3').textContent.toLowerCase();
        comic.style.display = title.includes(searchTerm) ? '' : 'none';
    }
});
//


//
// Carrossel Recém Lançadas
const recentesTrack = document.getElementById('recentesTrack');
const recentesCards = recentesTrack.querySelectorAll('.hq-card');
let recentesIndex = 0;
const recentesCardWidth = 266;

function moveRecentesCarousel() {
  const visibleCards = Array.from(recentesCards);
  if(visibleCards.length === 0) return;

  recentesIndex++;
  if(recentesIndex >= visibleCards.length) recentesIndex = 0;

  const transformX = -recentesIndex * recentesCardWidth;
  recentesTrack.style.transform = `translateX(${transformX}px)`;
}

// Carrossel automático
setInterval(moveRecentesCarousel, 3000);

// Carrossel HQs completas
const allHqsTrack = document.getElementById('allHqsTrack');
const allHqsCards = allHqsTrack.querySelectorAll('.hq-card');
let allHqsIndex = 0;
const allHqsCardWidth = 266;

function moveAllHqsCarousel() {
  const visibleCards = Array.from(allHqsCards);
  if(visibleCards.length === 0) return;

  allHqsIndex++;
  if(allHqsIndex >= visibleCards.length) allHqsIndex = 0;

  const transformX = -allHqsIndex * allHqsCardWidth;
  allHqsTrack.style.transform = `translateX(${transformX}px)`;
}

setInterval(moveAllHqsCarousel, 3000);


// Animação: Zoom suave ao passar o mouse (com JS)
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        card.style.transform = 'scale(1.05)';
        card.style.boxShadow = '0 15px 35px rgba(255, 255, 0, 0.6)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
        card.style.boxShadow = '';
    });
});


//



//

const searchInput = document.getElementById('search');
const newsCards = document.querySelectorAll('.news-card');

searchInput.addEventListener('keypress', function(e) {
    if(e.key === 'Enter') {
        const query = e.target.value.toLowerCase();
        newsCards.forEach(card => {
            const title = card.dataset.title.toLowerCase();
            if(title.includes(query)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none'; 
            }
        });
    }
});






//


// Aplica delay progressivo de fade-in para todas as imagens
window.addEventListener('DOMContentLoaded', () => {
    const imgs = document.querySelectorAll('.cards-container a img');
    imgs.forEach((img, index) => {
        img.style.animationDelay = `${index * 0.2}s`;
        img.classList.add('fade-in');
    });
});




//


// Slider horizontal
const leftBtn = document.querySelector('.slide-btn.left');
const rightBtn = document.querySelector('.slide-btn.right');
const slider = document.querySelector('.slider');

leftBtn.addEventListener('click', () => {
    slider.scrollBy({ left: -220, behavior: 'smooth' });
});

rightBtn.addEventListener('click', () => {
    slider.scrollBy({ left: 220, behavior: 'smooth' });
});
