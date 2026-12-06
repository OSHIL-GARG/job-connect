document.addEventListener("DOMContentLoaded", () => {
  protectPage("recruiter");
  const user = getLoggedInUser();
  document.getElementById("postCompany").value = user.companyName || "";
  document.getElementById("postDate").value = new Date().toISOString().slice(0,10);
  renderPostStats();
  renderPreview();
  document.getElementById("previewBtn").addEventListener("click", renderPreview);
  document.getElementById("postJobForm").addEventListener("input", renderPreview);
  document.getElementById("postJobForm").addEventListener("submit", postJob);
});
function readPostForm() {
  return {
    title:document.getElementById("jobTitle").value.trim(),
    company:document.getElementById("postCompany").value.trim(),
    location:document.getElementById("postLocation").value.trim(),
    salary:document.getElementById("postSalary").value.trim(),
    type:document.getElementById("postType").value,
    experience:document.getElementById("postExperience").value,
    skills:document.getElementById("postSkills").value.split(",").map(s=>s.trim()).filter(Boolean),
    lastDate:document.getElementById("postLastDate").value,
    postedDate:document.getElementById("postDate").value,
    status:document.getElementById("postStatus").value,
    description:document.getElementById("postDescription").value.trim()
  };
}
function renderPreview() {
  const j = readPostForm();
  document.getElementById("jobPreview").innerHTML = `<div class="job-card-top"><div class="company-logo">${(j.company||"ABC").slice(0,3).toUpperCase()}</div><div><h3>${j.title||"Java Developer Intern"}</h3><p>${j.company||"ABC Tech"}</p><p>📍 ${j.location||"Gurugram"}</p></div></div><div class="tags"><span class="tag">${j.type}</span><span class="tag green">${j.experience}</span><span class="tag purple">${j.salary||"₹15,000/month"}</span></div><p><span class="status ${statusClass(j.status)}">${j.status}</span></p>`;
}
function postJob(e) {
  e.preventDefault();
  const user = getLoggedInUser();
  const j = readPostForm();
  if (!j.title || !j.company || !j.location || !j.salary || !j.skills.length || !j.description || !j.lastDate) return alert("Please fill all required fields.");
  const jobs = getData(KEYS.jobs);
  jobs.push({...j,id:uid("job"),recruiterEmail:user.email,logo:j.company.slice(0,3).toUpperCase()});
  setData(KEYS.jobs, jobs);
  alert("Job posted successfully.");
  window.location.href = "recruiter-jobs.html";
}
function renderPostStats() {
  const user = getLoggedInUser();
  const jobs = getData(KEYS.jobs).filter(j=>j.recruiterEmail===user.email);
  const apps = getApplicationsForRecruiter(user.email);
  document.getElementById("postJobStats").innerHTML = [
    ["💼",jobs.length,"Total Jobs Posted"],["✅",jobs.filter(j=>j.status==="Active").length,"Active Jobs"],["👥",apps.length,"Total Applications"]
  ].map(s=>`<div class="card stat-card"><div class="stat-icon">${s[0]}</div><div><h2>${s[1]}</h2><p>${s[2]}</p></div></div>`).join("");
}
