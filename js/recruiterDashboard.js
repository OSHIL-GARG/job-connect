document.addEventListener("DOMContentLoaded", () => {
  protectPage("recruiter");
  renderRecruiterDashboard();
});
function renderRecruiterStats(jobs, apps) {
  const active = jobs.filter(j=>j.status==="Active").length;
  const shortlisted = apps.filter(a=>a.status==="Shortlisted").length;
  const rejected = apps.filter(a=>a.status==="Rejected").length;
  return [
    ["💼",active,"Active Jobs"],["👥",apps.length,"Total Applications"],["👁",shortlisted,"Shortlisted"],["❌",rejected,"Rejected"]
  ].map(s=>`<div class="card stat-card"><div class="stat-icon">${s[0]}</div><div><h2>${s[1]}</h2><p>${s[2]}</p></div></div>`).join("");
}
function renderRecruiterDashboard() {
  const user = getLoggedInUser();
  const jobs = getData(KEYS.jobs).filter(j=>j.recruiterEmail===user.email);
  const apps = getApplicationsForRecruiter(user.email);
  document.getElementById("recruiterStats").innerHTML = renderRecruiterStats(jobs, apps);
  document.getElementById("recentRecruiterJobs").innerHTML = jobs.slice(-5).reverse().map(j=>{
    const count = apps.filter(a=>a.jobId===j.id).length;
    return `<tr><td>${j.title}</td><td>${j.location}</td><td>${count}</td><td><span class="status ${statusClass(j.status)}">${j.status}</span></td><td><a class="btn btn-outline" href="job-details.html?id=${j.id}">View</a></td></tr>`;
  }).join("") || `<tr><td colspan="5">No posted jobs yet.</td></tr>`;
}
