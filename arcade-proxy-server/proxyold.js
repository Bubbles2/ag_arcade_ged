const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

// Always place your explicit routes before the generic proxy
app.get('/api/test', (req, res) => {
    res.json({ message: 'Proxy test route works!' });
});

// Proxy setup (handlers in `on:` object if your version requires)
app.use('/api', (req, res, next) => {
    // const { username, password } = req.query;
    // if (!username || !password) {
    //     return res.status(400).json({ error: 'Missing username or password in query parameters' });
    // }
    next();
}, createProxyMiddleware({
    target: 'http://10.1.7.19:9090',
    changeOrigin: true,
    selfHandleResponse: false,
    pathRewrite: { '^/api': '/dossier/rest' },
    on: {
        proxyReq: (proxyReq, req, res) => {
            const { username, password } = req.query;
            if (username && password) {
                //const basicAuth = 'Basic ' + Buffer.from(`${username}:${password}`).toString('base64');
                const basicAuth = 'Basic ' + Buffer.from('adm_airs3:adm_airs3').toString('base64');
                proxyReq.setHeader('Authorization', basicAuth);
            }
            proxyReq.setHeader('Origin', 'http://10.1.7.19:9090');
            // Log for debugging
            const host = proxyReq.getHeader('host');
            console.log(`Proxying request to backend URL: http://${host}${proxyReq.path}`);
        },
        error: (err, req, res) => {
            console.error('Proxy error:', err);
            if (!res.headersSent) {
                res.status(500).json({ error: 'Proxy failed', details: err.message });
            }
        },
    },
}));

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Proxy server running on http://localhost:${PORT}`);
});
