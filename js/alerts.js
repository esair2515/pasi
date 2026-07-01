const alertsList = document.getElementById("alerts-list");

alerts.forEach(alert => {
  const tool = tools.find(t => t.id === alert.toolId);

  const div = document.createElement("div");
  div.className = `alert-card severity-${alert.severity}`;

  div.innerHTML = `
    <h3>${alert.title}</h3>
    <p><strong>Tool:</strong> ${tool ? tool.name : alert.toolId}</p>
    <p><strong>Date:</strong> ${alert.date}</p>
    <p>${alert.description}</p>
  `;

  alertsList.appendChild(div);
});
