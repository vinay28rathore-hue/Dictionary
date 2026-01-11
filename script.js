const url = "https://api.dictionaryapi.dev/api/v2/entries/en/";
const result = document.getElementById("result-container");
const btn = document.getElementById("search-btn");
const input = document.getElementById("word-input");

// Function to fetch and display data
async function getWord() {
    let inpWord = input.value.trim();

    if (!inpWord) {
        alert("Please enter a word");
        return;
    }

    try {
        const response = await fetch(`${url}${inpWord}`);
        
        if (!response.ok) {
            throw new Error("Word not found");
        }

        const data = await response.json();
        const wordData = data[0]; // Get the first entry

        // Extracting required info
        const partOfSpeech = wordData.meanings[0].partOfSpeech;
        const definition = wordData.meanings[0].definitions[0].definition;
        const example = wordData.meanings[0].definitions[0].example || "Example not available";
        const phonetic = wordData.phonetic || wordData.phonetics.find(p => p.text)?.text || "";
        const audioSrc = wordData.phonetics.find(p => p.audio !== "")?.audio;

        // Injecting into HTML
        result.innerHTML = `
            <div class="word-header">
                <h3>${inpWord}</h3>
                <button onclick="playAudio('${audioSrc}')" ${audioSrc ? "" : "disabled"}>
                    🔊 Play Audio
                </button>
            </div>
            <div class="details">
                <p><strong>${partOfSpeech}</strong></p>
                <p>${phonetic}</p>
            </div>
            <p class="word-meaning">${definition}</p>
            <p class="word-example">${example}</p>
        `;

    } catch (error) {
        result.innerHTML = `<h4 class="error">Word not found. Please try another word.</h4>`;
    }
}

// Function to handle audio
function playAudio(source) {
    if (source) {
        let audio = new Audio(source);
        audio.play();
    }
}

// Event Listeners
btn.addEventListener("click", getWord);
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") getWord();
});