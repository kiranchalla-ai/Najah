module.exports = {
  apps: [
    {
      name: "najah-app",
      script: "server.js",
      instances: 1,
      autorestart: true,
      watch: false
    }
  ]
}
