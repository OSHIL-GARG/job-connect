document.addEventListener("DOMContentLoaded", () => {
  protectPage("recruiter");
  populateJobFilter();
  renderRecruiterApplications();
  document.getElementById("appSearch").addEventListener("input", renderRecruiterApplications);
  document.getElementById("filterJob").addEventListener("change", renderRecruiterApplications);
  document.getElementById("filterStatus").addEventListener("change", renderRecruiterApplications);
});
function populateJobFilter() {
  const user = getLoggedInUser();
  const jobs = getData(KEYS.jobs).filter(j=>j.recruiterEmail===user.email);
  document.getElementById("filterJob").innerHTML = `<option>All Jobs</option>` + jobs.map(j=>`<option value="${j.id}">${j.title}</option>`).join("");
}
function renderRecruiterApplications() {
  const user = getLoggedInUser();
  let apps = getApplicationsForRecruiter(user.email);
  const q = document.getElementById("appSearch").value.toLowerCase();
  const jobFilter = document.getElementById("filterJob").value;
  const statusFilter = document.getElementById("filterStatus").value;
  if (jobFilter !== "All Jobs") apps = apps.filter(a=>a.jobId===jobFilter);
  if (statusFilter !== "All Status") apps = apps.filter(a=>a.status===statusFilter);
  if (q) apps = apps.filter(a=>{
    const job = getJobById(a.jobId);
    return a.candidateEmail.toLowerCase().includes(q) || (job?.title||"").toLowerCase().includes(q);
  });
  const all = getApplicationsForRecruiter(user.email);
  document.getElementById("recruiterAppStats").innerHTML = [
    ["👥",all.length,"Total Applications"],["✅",all.filter(a=>a.status==="Shortlisted").length,"Shortlisted"],["⏰",all.filter(a=>a.status==="Applied"||a.status==="In Review").length,"Pending Review"]
  ].map(s=>`<div class="card stat-card"><div class="stat-icon">${s[0]}</div><div><h2>${s[1]}</h2><p>${s[2]}</p></div></div>`).join("");
  document.getElementById("applicationsTable").innerHTML = apps.map(a=>{
    const job = getJobById(a.jobId);
    return `<tr><td>${a.candidateEmail}</td><td>${job?.title||"-"}</td><td><a class="link-primary" href="#">📄 ${a.resume}</a></td><td>${a.coverLetter.slice(0,70)}...</td><td><span class="status ${statusClass(a.status)}">${a.status}</span></td>
    <td><button class="btn btn-outline" onclick="updateAppStatus('${a.id}','In Review')">View</button> <button class="btn btn-outline" onclick="updateAppStatus('${a.id}','Shortlisted')">Shortlist</button> <button class="btn btn-danger" onclick="updateAppStatus('${a.id}','Rejected')">Reject</button></td></tr>`;
  }).join("") || `<tr><td colspan="6">No applications found.</td></tr>`;
}
function updateAppStatus(id, status) {
  const apps = getData(KEYS.applications);
  const app = apps.find(a=>a.id===id);
  if (app) app.status = status;
  setData(KEYS.applications, apps);
  renderRecruiterApplications();
}
