import { addMessage } from "./chat.js";
import { getWeather } from "./api.js";
import { botResponse, botResponseAdd } from "./bot.js";

function sendMessage() {
    const input = document.getElementById("user-input");
    const userText = input.value;

    if (!userText) return;

    addMessage(userText, "user");

    const lower = userText.toLowerCase();

    if (lower.startsWith("pogoda")) {

        const city = userText.replace("pogoda", "").trim();

        if (!city) {
            addMessage("Podaj miasto np. 'Pogoda Warszawa'", "bot");
            input.value = "";
            return;
        }

        addMessage("Sprawdzam pogodę...", "bot");

        getWeather(city)
            .then(data => {

                if (!data || !data.main) {
                    addMessage("Nie znaleziono miasta", "bot");
                    return;
                }

                const temperature = data.main.temp;
                const weather = data.weather[0].main;

                let recommendation;

                if (temperature < 10) {
                    recommendation = "Załóż kurtkę zimową";
                } else if (temperature < 20) {
                    recommendation = "Załóż lekką kurtkę";
                } else {
                    recommendation = "Ubierz się lekko";
                }

                addMessage(`Miasto: ${city}`, "bot");

                setTimeout(() => {
                    addMessage(`Temperatura: ${temperature}°C`, "bot");
                }, 1000);

                setTimeout(() => {
                    addMessage(`Pogoda: ${weather}`, "bot");
                }, 2000);

                setTimeout(() => {
                    addMessage(recommendation, "bot");
                }, 3000);

            })
            .catch(() => {
                addMessage("Błąd połączenia z API.", "bot");
            });

    } else {

        const response = botResponse(lower);
        addMessage(response, "bot");

        const extra = botResponseAdd(lower);

        if (extra) {
            setTimeout(() => {
                addMessage(extra, "bot");
            }, 800);
        }
    }

    input.value = "";
}

window.sendMessage = sendMessage;