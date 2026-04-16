module.exports = {
  apps: [
    {
      name: 'condo-backend',
      cwd: '/www/wwwroot/condominio/backend',
      script: 'dist/main.js',
      interpreter: 'node',
      env: {
        NODE_ENV: 'production',
        PORT: 4000,
      },
    },
    {
      name: 'condo-frontend',
      cwd: '/www/wwwroot/condominio/frontend',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3000',
      interpreter: 'node',
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
