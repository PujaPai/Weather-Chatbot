export function botResponse(userInput) {
    if (userInput.includes("zimno") || userInput.includes("cold")) {
        return "Załóż kurtkę zimową.";
    }
    else if (userInput.includes("ciepło") || userInput.includes("warm")) {
        return "Nie potrzebujesz kurtki.";
    }
    else if (userInput.includes("gorąco") || userInput.includes("hot")) {
        return "Załóż coś przewiewnego.";
    }
    else {
        return "Sprawdź aktualną pogodę.";
    }
}

export function botResponseAdd(userInput) {
    switch (true) {
        case userInput.includes("rain") || userInput.includes("deszcz"):
            return "Weź parasol.";

        case userInput.includes("snow") || userInput.includes("śnieg"):
            return "Uważaj, jest ślisko.";

        case userInput.includes("sunny") || userInput.includes("słonecznie"):
            return "Słońce świeci, pogoda ładna.";

        default:
            return null;
    }
}