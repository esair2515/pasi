// Featured tools (top 3)
const featured = tools.slice(0, 3);

const featuredContainer = document.getElementById("featured-tools");

featured.forEach(tool => {
  const div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `
    <h3>${tool.name}</h3>
    <p>Score: ${tool.overallScore}</p>
    <a href="tool.html?id=${tool.id}">View Details</a>
  `;
  featuredContainer.appendChild(div);
});

// Latest alert
const latestAlert = alerts[0];
const alertContainer = document.getElementById("latest-alert-card");

alertContainer.innerHTML = `
  <div class="alert-card severity-${latestAlert.severity}">
    <h3>${latestAlert.title}</h3>
    <p><strong>Tool:</strong> ${latestAlert.toolId}</p>
    <p><strong>Date:</strong> ${latestAlert.date}</p>
    <p>${latestAlert.description}</p>
  </div>
`;
