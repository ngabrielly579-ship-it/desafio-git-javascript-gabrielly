class Carousel {
    constructor(image, title, url) {
        this.image = image;
        this.title = title;
        this.url = url;
    }

    static Start(items) {
        let position = 0;
        let timer;

        function showSlide() {
            const item = items[position];
            document.getElementById("carousel").style.backgroundImage = `url('img/${item.image}')`;
            document.getElementById("carousel-title").textContent = item.title;
            document.getElementById("carousel-link").href = item.url;
        }

        function nextSlide() {
            position = (position + 1) % items.length;
            showSlide();
            restartTimer();
        }

        function prevSlide() {
            position = (position - 1 + items.length) % items.length;
            showSlide();
            restartTimer();
        }

        function restartTimer() {
            clearInterval(timer);
            timer = setInterval(() => {
                position = (position + 1) % items.length;
                showSlide();
            }, 2000);
        }

        document.getElementById("carousel-next").addEventListener("click", nextSlide);
        document.getElementById("carousel-prev").addEventListener("click", prevSlide);

        showSlide();
        restartTimer();
    }
}

const carouselArr = [];
carouselArr.push(new Carousel("imagem_1.jpg", "Conheça a Ford Ranger 2022", "lancamento.html"));
carouselArr.push(new Carousel("imagem_2.jpg", "Ford: uma história que atravessa gerações", "#"));
carouselArr.push(new Carousel("imagem_3.jpg", "Bronco Sport: pronto para novos caminhos", "lancamento.html"));

Carousel.Start(carouselArr);
