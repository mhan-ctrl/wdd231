const image = document.querySelector('#apod-image');

const url = 'https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=Wj7nML8FDGRjDBWqrQr6qKftwNChjbnGgdtQgqrD'

async function getAPOD() {
    try {
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            console.log(Array.isArray(data));
            console.log(data);
            return data[0];
        } else {
            throw new Error(await response.text());
        }
    }
    catch (error) {
        console.error(error);
        return null;
    }
}

function displayAPOD(data) {
    image.src = data.hdurl;
    image.alt = data.title;
}

async function initAPOD() {
    const data = await getAPOD();
    if (data && data.media_type === "image") {
        displayAPOD(data);
    }
    
}

initAPOD();