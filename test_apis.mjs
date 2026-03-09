import https from 'node:https';

// We'll test access to the MeteoChile API or data JSONs.
// As per search, Meteochile has services under https://climatologia.meteochile.gob.cl/application/
// We can also test a simple endpoint if known, or scrape the main json.

const testMeteoChile = () => {
    return new Promise((resolve, reject) => {
        https.get('https://climatologia.meteochile.gob.cl/application/productos/estacionesRedClimatologica', (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                resolve({
                    status: res.statusCode,
                    preview: data.substring(0, 500)
                });
            });
        }).on('error', reject);
    });
};

const testSernapesca = () => {
    return new Promise((resolve, reject) => {
        // Sernapesca open data usually on datos.gob.cl, let's just make a generic req
        https.get('https://datos.gob.cl/api/3/action/package_search?q=sernapesca', (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                resolve({
                    status: res.statusCode,
                    preview: data.substring(0, 500)
                });
            });
        }).on('error', reject);
    });
}

async function run() {
    console.log("--- Testing MeteoChile ---");
    try {
        const m = await testMeteoChile();
        console.log(`Status: ${m.status}\nPreview:\n${m.preview}\n`);
    } catch (e) { console.log(e.message); }

    console.log("--- Testing Sernapesca Open Data ---");
    try {
        const s = await testSernapesca();
        console.log(`Status: ${s.status}\nPreview:\n${s.preview}\n`);
    } catch (e) { console.log(e.message); }
}

run();
