import { Movie } from '../Movie'; // замените на правильный путь

describe('Movie Class', () => {
  const sampleMovie = new Movie(
    "Мстители",
    2012,
    "США",
    "Avengers Assemble!",
    ["фантастика", "боевик", "фэнтези", "приключения"],
    137,
    "137 мин. / 02:17"
  );

  test('создает объект с правильными свойствами', () => {
    expect(sampleMovie.title).toBe("Мстители");
    expect(sampleMovie.year).toBe(2012);
    expect(sampleMovie.country).toBe("США");
    expect(sampleMovie.slogan).toBe("Avengers Assemble!");
    expect(sampleMovie.genre).toEqual(["фантастика", "боевик", "фэнтези", "приключения"]);
    expect(sampleMovie.durationMinutes).toBe(137);
    expect(sampleMovie.rating).toBe("137 мин. / 02:17");
  });

  test('метод displayInfo выводит правильную информацию', () => {
    console.log = jest.fn();

    sampleMovie.displayInfo();

    expect(console.log).toHaveBeenCalledWith('Название: Мстители');
    expect(console.log).toHaveBeenCalledWith('Год: 2012');
    expect(console.log).toHaveBeenCalledWith('Страна: США');
    expect(console.log).toHaveBeenCalledWith('Слоган: Avengers Assemble!');
    expect(console.log).toHaveBeenCalledWith('Жанр: фантастика, боевик, фэнтези, приключения');
    expect(console.log).toHaveBeenCalledWith('Длительность: 137 минут');
    expect(console.log).toHaveBeenCalledWith('Рейтинг: 137 мин. / 02:17');
  });
});