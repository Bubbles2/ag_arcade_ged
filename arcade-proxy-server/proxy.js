const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

// Define credentials once at the top
const BASIC_AUTH_USER = 'adm_airs3';
const BASIC_AUTH_PASS = 'adm_airs3';
const BASIC_AUTH_HEADER = 'Basic ' + Buffer.from(`${BASIC_AUTH_USER}:${BASIC_AUTH_PASS}`).toString('base64');

// Shared handler
async function proxyRequest(req, res) {
    const { target } = req.body;
    console.log(`Incoming request for: ${target}`);

    if (!target) {
        return res.status(400).send('Missing target URL in body');
    }

    let url;
    try {
        url = new URL(target); // Validate and parse URL
    } catch {
        return res.status(400).send('Invalid target URL');
    }

    try {
        const response = await axios.get(target, {
            headers: {
                Authorization: BASIC_AUTH_HEADER,
                Origin: url.origin,
            },
        });

        res.status(response.status).send(response.data);
    } catch (err) {
        console.error('Proxy GET request failed:', err.message);
        res
            .status(err.response?.status || 500)
            .send(err.response?.data || 'Proxy Error');
    }
}

// Routes using shared logic
app.post('/fetchconfig', proxyRequest);
app.post('/contentTypeInfo', proxyRequest);
app.post('/fetchStatus', proxyRequest);
app.post('/extendedSearch', proxyRequest);


app.listen(3000, () => {
    console.log('Proxy server listening on port 3000');
});


