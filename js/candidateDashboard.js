document.addEventListener("DOMContentLoaded", () => {
  protectPage("candidate");
  if (document.getElementById("candidateStats")) renderCandidateDashboard();
  if (document.getElementById("candidateApplications")) renderCandidateApplicationsPage();
  if (document.getElementById("savedJobsList")) renderSavedJobs();
});
function candidateStatsHtml(apps) {
  const shortlisted = apps.filter(a=>a.status==="Shortlisted").length;
  const review = apps.filter(a=>a.status==="In Review").length;
  const rejected = apps.filter(a=>a.status==="Rejected").length;
  return [
    ["💼",apps.length,"Applied Jobs"],["✅",shortlisted,"Shortlisted"],["👁",review,"In Review"],["❌",rejected,"Rejected"]
  ].map(s=>`<div class="card stat-card"><div class="stat-icon">${s[0]}</div><div><h2>${s[1]}</h2><p>${s[2]}</p></div></div>`).join("");
}
function renderCandidateDashboard() {
  const user = getLoggedInUser();
  const apps = getApplicationsForUser(user.email);
  document.getElementById("candidateStats").innerHTML = candidateStatsHtml(apps);
  document.getElementById("recommendedJobs").innerHTML = getData(KEYS.jobs).slice(0,3).map((j,i)=>`<div class="small-job"><div class="company-logo ${logoClass(i)}">${j.logo}</div><b>${j.title}</b><p>${j.company}</p><p class="meta">📍 ${j.location}</p><div class="tags">${j.skills.slice(0,3).map(s=>`<span class="tag">${s}</span>`).join("")}</div><a class="btn btn-outline" style="width:100%" href="job-details.html?id=${j.id}">View</a></div>`).join("");
  document.getElementById("recentApplications").innerHTML = apps.slice(-5).reverse().map(a=>{
    const job = getJobById(a.jobId);
    return `<tr><td>${job?.title||"Deleted Job"}</td><td>${job?.company||"-"}</td><td>${a.appliedOn}</td><td><span class="status ${statusClass(a.status)}">${a.status}</span></td></tr>`;
  }).join("") || `<tr><td colspan="4">No applications yet.</td></tr>`;
}
function renderCandidateApplicationsPage() {
  const user = getLoggedInUser();
  const apps = getApplicationsForUser(user.email);
  document.getElementById("applicationStats").innerHTML = candidateStatsHtml(apps);
  document.getElementById("candidateApplications").innerHTML = apps.length ? apps.map(a=>{
    const job = getJobById(a.jobId);
    return `<div class="card application-card"><div class="company-logo">${job?.logo||"J"}</div><div><h2>${job?.title||"Deleted Job"}</h2><p>${job?.company||"-"}</p><p class="meta">📍 ${job?.location||"-"} &nbsp; 💼 ${job?.type||"-"} &nbsp; 💰 ${job?.salary||"-"}</p><p class="text-muted">Applied on: ${a.appliedOn}</p></div><div><span class="status ${statusClass(a.status)}">${a.status}</span><br><br><a class="btn btn-outline" href="job-details.html?id=${a.jobId}">View Job</a></div></div>`;
  }).join("") : `<div class="card empty">No applied jobs yet.</div>`;
}
function renderSavedJobs() {
  const user = getLoggedInUser();
  const saved = getData(KEYS.savedJobs).filter(s => s.candidateEmail === user.email);
  document.getElementById("savedJobsList").innerHTML = saved.length ? saved.map(s=>{
    const job = getJobById(s.jobId);
    return `<div class="card job-row"><div class="company-logo">${job?.logo||"J"}</div><div><h2>${job?.title}</h2><p>${job?.company}</p><p>${job?.location}</p></div><div class="tags">${job?.skills.map(k=>`<span class="tag">${k}</span>`).join("")}</div><div><a class="btn btn-outline" href="job-details.html?id=${job?.id}">View Details</a><button class="btn btn-danger" onclick="removeSaved('${s.id}')">Remove</button></div></div>`;
  }).join("") : `<div class="card empty">No saved jobs.</div>`;
}
function removeSaved(id) {
  setData(KEYS.savedJobs, getData(KEYS.savedJobs).filter(s => s.id !== id));
  renderSavedJobs();
}
