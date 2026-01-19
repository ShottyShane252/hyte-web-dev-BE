import express from 'express';


const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Dummy in-memory data
let items = [
  { id: 1, name: 'Item One' },
  { id: 2, name: 'Item Two' }
];

/**
 * READ data
 * GET /api/items
 */
app.get('/api/items', (req, res) => {
  res.status(200).json(items);
});

/**
 * SEND data
 * POST /api/items
 */
app.post('/api/items', (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  const newItem = {
    id: items.length + 1,
    name
  };

  items.push(newItem);
  res.status(201).json(newItem);
});

/**
 * MODIFY data
 * PUT /api/items/:id
 */
app.put('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const { name } = req.body;

  const item = items.find(i => i.id === id);

  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }

  item.name = name;
  res.status(200).json(item);
});

/**
 * DELETE data
 * DELETE /api/items/:id
 */
app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex(i => i.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }

  items.splice(index, 1);
  res.status(204).send();
});

app.get('/', (req, res) => {
  res.send('API is running');
});


/**
 * 404 handler for non-existing resources
 */
app.use((req, res) => {
  res.status(404).json({ error: 'Resource not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
