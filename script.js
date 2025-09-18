/* ===========================
   شفافية النافبار عند التمرير
=========================== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if(window.scrollY>50){ navbar.classList.add('scrolled'); }
    else{ navbar.classList.remove('scrolled'); }
});

/* ===========================
   إعداد الشرائح مع الكتابة سريعًا
=========================== */
const slides = document.querySelectorAll('.hero-slider .slide');
const indicators = document.querySelectorAll('.slide-indicator');
let currentSlide = 0;

function typeWriter(element, text, speed=15, callback){
    element.textContent = "";
    let i = 0;
    function typing(){
        if(i < text.length){
            element.textContent += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        } else { if(callback) callback(); }
    }
    typing();
}

function showSlide(slideIndex){
    slides.forEach((s,i)=>{
        s.classList.remove('active');
        indicators[i].classList.remove('active');
    });

    const slide = slides[slideIndex];
    slide.classList.add('active');
    indicators[slideIndex].classList.add('active');

    const title = slide.querySelector('h1');
    const desc = slide.querySelector('p');

   typeWriter(title, title.getAttribute('data-text') || title.textContent, 140, ()=>{
    typeWriter(desc, desc.getAttribute('data-text') || desc.textContent, 80, ()=>{

            setTimeout(()=>{
                currentSlide = (currentSlide + 1) % slides.length;
                showSlide(currentSlide);
            }, 800);
        });
    });
}

window.addEventListener('load', ()=>{ showSlide(currentSlide); });
// cars
  // تأثيرات تفاعلية للبطاقات   // تأثيرات تفاعلية للبطاقات
   // تأثيرات تفاعلية للبطاقات
        document.addEventListener('DOMContentLoaded', function() {
            const cards = document.querySelectorAll('.service-card');
            
            cards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-10px)';
                    this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.15)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                    this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
                });
            });
        });