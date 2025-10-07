module.exports = {
  apps: [
    {
      name: "chat-server",
      script: "dist/src/main.js", 
      exec_mode: "cluster",
      instances: "max",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
