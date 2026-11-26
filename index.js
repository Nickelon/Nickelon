const { addonBuilder, serveHTTP, publishToCentral } = require('stremio-addon-sdk');

// Define your addon manifest
const manifest = {
    id: 'org.nickelon',
    version: '1.0.0',
    name: 'Nickelon',
    description: 'My personal Stremio addon',
    resources: ['catalog', 'meta', 'stream'],
    types: ['movie', 'series'],
    idPrefixes: ['tt'],
    catalogs: []
};

const builder = new addonBuilder(manifest);

// Placeholder handlers (required to prevent crashes)
builder.defineCatalogHandler(async ({ type, id, extra }) => {
    return { metas: [] };
});

builder.defineMetaHandler(async ({ type, id }) => {
    return { meta: null };
});

builder.defineStreamHandler(async ({ type, id }) => {
    return { streams: [] };
});

// Start the server
// Render provides PORT automatically via environment variables
const port = process.env.PORT || 7000;
serveHTTP(builder.getInterface(), { port });

console.log(`Server running on port ${port}`);