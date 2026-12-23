module.exports = {
  apps: [
    {
      name: "elangroup-frontend",
      script: "npm",
      args: "start -- -H 127.0.0.1 -p 3050",
      cwd: "/var/www/elangroup",
      env: {
        NODE_ENV: "production",
        PORT: "3050"
      },
      error_file: "/var/log/elangroup/pm2-error.log",
      out_file: "/var/log/elangroup/pm2-out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss",
      max_memory_restart: "512M",
      restart_delay: 3000
    }
  ]
}
