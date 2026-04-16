module.exports = {
  apps: [
    {
      name: 'condo-backend',
      cwd: '/var/www/condo-social/backend',
      script: 'dist/main.js',
      interpreter: 'node',
      env: {
        NODE_ENV: 'production',
        PORT: 4000,
      },
    },
    {
      name: 'condo-frontend',
      cwd: '/var/www/condo-social/frontend',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3000',
      interpreter: 'node',
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
