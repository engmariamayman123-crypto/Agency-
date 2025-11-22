    const slides = document.querySelector('.slides');
    const totalSlides = document.querySelectorAll('.slide').length;

    let index = 0;

    document.querySelector('.next').addEventListener('click', () => {
        index++;
        if (index >= totalSlides) index = 0;
        updateSlider();
    });

    document.querySelector('.prev').addEventListener('click', () => {
        index--;
        if (index < 0) index = totalSlides - 1;
        updateSlider();
    });

    function updateSlider() {
        slides.style.transform = `translateX(-${index * 100}%)`;
    }
