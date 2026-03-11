const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const itens = document.querySelectorAll('.item');
const dots = document.querySelectorAll('.dot');
const numberIndicator = document.querySelector('.numbers');
const list = document.querySelector('.list');

let active = 0;
const total = itens.length;

let timer;

prevButton.addEventListener('click', function () {

    updateSlider(-1);
}
)

nextButton.addEventListener('click', function () {

    updateSlider(1);
})

function updateSlider(direction) {
    document.querySelector('.item.active').classList.remove('active');
    document.querySelector('.dot.active').classList.remove('active');

    if(direction > 0) {
        active++;
        if(active === total) {
            active = 0;
        }
    }else if(direction < 0) {
        active--;
        if(active === -1) {
            active = total - 1;
        }
    }

    itens[active].classList.add('active');
    dots[active].classList.add('active');
    numberIndicator.innerText = `0${active + 1}`;

    
}
clearInterval(timer);
timer = setInterval(() => {
       updateSlider(1); 
    }, 5000);