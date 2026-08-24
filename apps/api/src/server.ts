import app from './app';

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 School Management System (SMS) Backend running on http://localhost:${PORT}`);
  console.log(`📚 OpenAPI / Swagger Docs available at http://localhost:${PORT}/api/docs`);
});
