
/**
 * My First GitHub Repository
 * A simple JavaScript starter project.
 */

const project = {
  name: "My First Project",
  version: "1.0.0",
  description: "My first JavaScript project on GitHub",
  author: "Developer",
};

function greet(name) {
  return `Hello, ${name}! Welcome to my project.`;
}

function getProjectInfo() {
  return {
    ...project,
    nodeVersion: process.version,
    timestamp: new Date().toISOString(),
  };
}

function main() {
  console.log("================================");
  console.log("   MY FIRST GITHUB PROJECT");
  console.log("================================");

  console.log(greet("World"));
  console.log("Project:", getProjectInfo());
}

if (require.main === module) {
  main();
}

module.exports = {
  greet,
  getProjectInfo,
};
