module.exports = {
  apps: [
    {
      name: "m3mindia-frontend",
      script: "npm",
      args: "start -- -H 127.0.0.1 -p 3040",
      cwd: "/var/www/m3mindia",
      env: {
        NODE_ENV: "production",
        PORT: "3040"
      },
      error_file: "/var/log/m3mindia/pm2-error.log",
      out_file: "/var/log/m3mindia/pm2-out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss",
      max_memory_restart: "512M",
      restart_delay: 3000
    }
  ]
}
