# Weather AI Assistant

## Opis projektu
Weather AI Assistant to prosta aplikacja webowa napisana w JavaScript, HTML i CSS.
Użytkownik może wpisać komendę w formacie:

```
pogoda <miasto>
```

Aplikacja pobiera aktualną pogodę z API OpenWeatherMap i wyświetla:
- nazwę miasta,
- temperaturę,
- aktualny stan pogody,
- rekomendację dotyczącą ubioru.

Dodatkowo dostępny jest prosty chatbot, który reaguje na wybrane słowa kluczowe, np.:
- zimno / cold,
- ciepło / warm,
- gorąco / hot,
- deszcz / rain,
- śnieg / snow,
- słonecznie / sunny.

---

## Technologie

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- OpenWeatherMap API

---

## Struktura projektu

```
.
├── index.html
├── style.css
├── api.js
├── bot.js
├── chat.js
└── main.js
```

### Opis plików

| Plik | Opis |
|--------|--------|
| index.html | Główny interfejs aplikacji |
| style.css | Stylizacja i responsywność |
| api.js | Komunikacja z API pogodowym |
| bot.js | Logika odpowiedzi chatbota |
| chat.js | Wyświetlanie wiadomości w oknie czatu |
| main.js | Główna logika aplikacji |

---

## Uruchomienie

1. Pobierz projekt.
2. Otwórz folder projektu w Visual Studio Code.
3. Uruchom lokalny serwer (np. Live Server).
4. Otwórz aplikację w przeglądarce.

---

## Przykładowe użycie

### Sprawdzenie pogody

```
pogoda Warszawa
```

Przykładowa odpowiedź:

```
Miasto: Warszawa
Temperatura: 18°C
Pogoda: Clouds
Załóż lekką kurtkę
```

### Rozmowa z botem

```
zimno
```

Odpowiedź:

```
Załóż kurtkę zimową.
```

---

## Autor

Projekt wykonany jako aplikacja demonstracyjna wykorzystująca API pogodowe i prostego chatbota.
