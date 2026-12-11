module.exports = {
  testDir: "./tests",
  use: { baseURL: "http://localhost:5500" },
  webServer: { command: "npx http-server -p 5500", url: "http://localhost:5500", reuseExistingServer: true },
  projects: [
    { name: "desktop", use: { viewport: { width: 1280, height: 800 } } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 } } },
  ],
};
