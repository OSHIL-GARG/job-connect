document.addEventListener("DOMContentLoaded", () => {
  protectPage("recruiter");
  renderRecruiterJobs();
  document.getElementById("recruiterJobSearch").addEventListener("input", renderRecruiterJobs);
  document.getElementById("recruiterJobStatus").addEventListener("change", renderRecruiterJobs);
});
function renderRecruiterJobs() {
  const user = getLoggedInUser();
  let jobs = getData(KEYS.jobs).filter(j=>j.recruiterEmail===user.email);
  const q = document.getElementById("recruiterJobSearch").value.toLowerCase();
  const st = document.getElementById("recruiterJobStatus").value;
  if (q) jobs = jobs.filter(j=>j.title.toLowerCase().includes(q));
  if (st !== "All Status") jobs = jobs.filter(j=>j.status===st);
  const allJobs = getData(KEYS.jobs).filter(j=>j.recruiterEmail===user.email);
  document.getElementById("recruiterJobsStats").innerHTML = [
    ["💼",allJobs.length,"Total Posted Jobs"],["✅",allJobs.filter(j=>j.status==="Active").length,"Active Jobs"],["❌",allJobs.filter(j=>j.status==="Closed").length,"Closed Jobs"]
  ].map(s=>`<div class="card stat-card"><div class="stat-icon">${s[0]}</div><div><h2>${s[1]}</h2><p>${s[2]}</p></div></div>`).join("");
  const apps = getApplicationsForRecruiter(user.email);
  document.getElementById("recruiterJobsTable").innerHTML = jobs.map(j=>`<tr>
    <td><b>${j.title}</b><br><span class="text-muted">${j.company}</span></td><td>${j.location}</td><td><span class="tag">${j.type}</span></td><td><span class="status ${statusClass(j.status)}">${j.status}</span></td><td>${j.postedDate}</td><td>${apps.filter(a=>a.jobId===j.id).length}</td>
    <td><a class="btn btn-outline" href="job-details.html?id=${j.id}">View</a> <button class="btn btn-danger" onclick="deleteJob('${j.id}')">Delete</button></td>
  </tr>`).join("") || `<tr><td colspan="7">No jobs found.</td></tr>`;
}
function deleteJob(id) {
  if (!confirm("Delete this job?")) return;
  setData(KEYS.jobs, getData(KEYS.jobs).filter(j=>j.id!==id));
  setData(KEYS.applications, getData(KEYS.applications).filter(a=>a.jobId!==id));
  renderRecruiterJobs();
}
