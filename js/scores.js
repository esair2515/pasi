const tbody = document.querySelector("#scores-table tbody");

const sortedTools = tools.sort((a, b) => b.overallScore - a.overallScore);

sortedTools.forEach((tool, index) => {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${index + 1}</td>
    <td>${tool.name}</td>
    <td>${tool.overallScore}</td>
    <td>${tool.riskLevel}</td>
    <td><a href="tool.html?id=${tool.id}">View</a></td>
  `;
  tbody.appendChild(tr);
});
