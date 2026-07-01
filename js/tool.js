const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const tool = tools.find(t => t.id === id);

const container = document.getElementById("tool-container");

if (!tool) {
  container.innerHTML = "<p>Tool not found.</p>";
} else {
  container.innerHTML = `
    <h1>${tool.name}</h1>
    <p><strong>Overall Score:</strong> ${tool.overallScore}</p>
    <p><strong>Risk Level:</strong> ${tool.riskLevel}</p>

    <h2>Score Breakdown</h2>
    <ul>
      <li>Transparency: ${tool.scores.transparency}</li>
      <li>Bias & Fairness: ${tool.scores.biasFairness}</li>
      <li>Data Practices: ${tool.scores.dataPractices}</li>
      <li>Safety & Guardrails: ${tool.scores.safetyGuardrails}</li>
      <li>Governance Alignment: ${tool.scores.governanceAlignment}</li>
      <li>Consumer Risk: ${tool.scores.consumerRisk}</li>
    </ul>

    <p><strong>Last Updated:</strong> ${tool.lastUpdated}</p>
  `;
}
