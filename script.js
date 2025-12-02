document.getElementById('search-button').addEventListener('click', searchImages);

async function searchImages() {
    const query = document.getElementById('search-input').value;
    if (!query) return;

    const accessKey = '838502'; // Zaregistruj se na Unsplash a vlož svůj klíč
    const url = `https://api.unsplash.com/search/photos?query=${query}&client_id=${accessKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        displayResults(data.results);
    } catch (error) {
        console.error('Chyba při vyhledávání:', error);
    }
}

function displayResults(images) {
    const resultsContainer = document.getElementById('results');
    resultsContainer.innerHTML = '';
    images.forEach(image => {
        const imgElement = document.createElement('img');
        imgElement.src = image.urls.small;
        imgElement.alt = image.alt_description;
        resultsContainer.appendChild(imgElement);
    });
}
