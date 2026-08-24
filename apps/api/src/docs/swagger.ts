export const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'School Management System (SMS) REST API',
    version: '1.0.0',
    description: 'Production-ready REST API for School ERP System with RBAC and JWT Authentication',
  },
  servers: [
    {
      url: 'http://localhost:4000/api',
      description: 'Local Development Server',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  security: [
    {
      bearerAuth: [],
    },
  ],
  paths: {
    '/auth/login': {
      post: {
        summary: 'Authenticate User & Get JWT',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string', example: 'admin@school.com' },
                  password: { type: 'string', example: 'password123' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'JWT tokens & user profile returned' },
          401: { description: 'Invalid credentials' },
        },
      },
    },
    '/students': {
      get: { summary: 'Get Paginated Students List with Filters' },
      post: { summary: 'Create New Student Account & Profile' },
    },
    '/certificates/verify/{certificateNumber}': {
      get: { summary: 'Public Verification of Student Certificate Genuine Status' },
    },
  },
};
