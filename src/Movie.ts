export class Movie {
  constructor(
    public title: string,
    public year: number,
    public country: string,
    public slogan: string,
    public genre: string[],
    public durationMinutes: number,
    public rating: string
  ) {}

  displayInfo(): void {
    console.log(`Название: ${this.title}`);
    console.log(`Год: ${this.year}`);
    console.log(`Страна: ${this.country}`);
    console.log(`Слоган: ${this.slogan}`);
    console.log(`Жанр: ${this.genre.join(', ')}`);
    console.log(`Длительность: ${this.durationMinutes} минут`);
    console.log(`Рейтинг: ${this.rating}`);
  }
}

// Создаем объект фильма
const movie = new Movie(
  "Мстители",
  2012,
  "США",
  "Avengers Assemble!",
  ["фантастика", "боевик", "фэнтези", "приключения"],
  137,
  "137 мин. / 02:17"
);

// Создаем корзину и добавляем туда фильм
const cart: Movie[] = [];
cart.push(movie);

// Выводим информацию о фильмах в корзине
cart.forEach((item) => {
  item.displayInfo();
});