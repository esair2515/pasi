const hosList = document.getElementById("hos-list");

const shameTools = tools.filter(t =>
  t.overallScore < 50 || t.riskLevel === "high"
);

shameTools.forEach(tool => {
  const div = document.createElement("div");
  div.className = "hos-card";

  div.innerHTML = `
    <h3>${tool.name}</h3>
    <p>Score: ${tool.overallScore}</p>
    <p>Risk: ${tool.riskLevel}</p>
    <a href="tool.html?id=${tool.id}">View Details</a>
  `;

  hosList.appendChild(div);
});
