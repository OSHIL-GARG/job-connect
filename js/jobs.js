document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("featuredJobs")) renderFeaturedJobs();
  if (document.getElementById("jobsList")) {
    renderJobs();
    document.getElementById("jobsSearchForm").addEventListener("submit", e => { e.preventDefault(); renderJobs(); });
    document.querySelectorAll(".filters input").forEach(i => i.addEventListener("change", renderJobs));
    document.getElementById("clearFilters").addEventListener("click", () => {
      document.querySelectorAll(".filters input").forEach(i => i.checked = false);
      document.getElementById("jobKeyword").value = "";
      document.getElementById("jobLocation").value = "";
      renderJobs();
    });
  }
  const homeSearch = document.getElementById("homeSearchForm");
  if (homeSearch) homeSearch.addEventListener("submit", e => {
    e.preventDefault();
    const q = encodeURIComponent(document.getElementById("homeKeyword").value);
    const loc = encodeURIComponent(document.getElementById("homeLocation").value);
    window.location.href = `jobs.html?q=${q}&loc=${loc}`;
  });
});

function renderFeaturedJobs() {
  const jobs = getData(KEYS.jobs).slice(0,3);
  document.getElementById("featuredJobs").innerHTML = jobs.map((job,i) => jobCard(job,i)).join("");
}
function jobCard(job,i=0) {
  return `<div class="card job-card">
    <div class="job-card-top">
      <div class="company-logo ${logoClass(i)}">${job.logo || job.company.slice(0,3)}</div>
      <div><div class="job-title">${job.title}</div><div class="meta">${job.company}</div><div class="meta">📍 ${job.location}</div><div class="salary">${job.salary}</div></div>
    </div>
    <div class="tags">${job.skills.map((s,idx)=>`<span class="tag ${idx%3==1?'purple':idx%3==2?'green':''}">${s}</span>`).join("")}</div>
    <div class="card-actions"><a class="btn btn-outline" href="job-details.html?id=${job.id}">View Details</a><a class="btn btn-primary" href="apply-job.html?id=${job.id}">Apply Now</a></div>
  </div>`;
}
function renderJobs() {
  const params = new URLSearchParams(location.search);
  const qFromUrl = params.get("q") || "";
  const locFromUrl = params.get("loc") || "";
  const keywordEl = document.getElementById("jobKeyword");
  const locEl = document.getElementById("jobLocation");
  if (qFromUrl && !keywordEl.value) keywordEl.value = qFromUrl;
  if (locFromUrl && !locEl.value) locEl.value = locFromUrl;

  let jobs = getData(KEYS.jobs).filter(j => j.status !== "Closed");
  const keyword = keywordEl.value.trim().toLowerCase();
  const locationText = locEl.value.trim().toLowerCase();
  const types = [...document.querySelectorAll("input[name='type']:checked")].map(i => i.value);
  const exps = [...document.querySelectorAll("input[name='experience']:checked")].map(i => i.value);
  const skills = [...document.querySelectorAll("input[name='skill']:checked")].map(i => i.value);

  jobs = jobs.filter(job => {
    const allText = `${job.title} ${job.company} ${job.skills.join(" ")}`.toLowerCase();
    return (!keyword || allText.includes(keyword)) &&
      (!locationText || job.location.toLowerCase().includes(locationText)) &&
      (!types.length || types.includes(job.type)) &&
      (!exps.length || exps.includes(job.experience)) &&
      (!skills.length || skills.some(s => job.skills.includes(s)));
  });

  document.getElementById("jobsCount").textContent = jobs.length;
  document.getElementById("jobsList").innerHTML = jobs.length ? jobs.map((job,i) => `
    <div class="card job-row">
      <div class="company-logo ${logoClass(i)}">${job.logo || job.company.slice(0,3)}</div>
      <div><h2>${job.title}</h2><p>${job.company}</p><p class="meta">📍 ${job.location}</p><p class="salary">${job.salary}</p></div>
      <div class="tags">${job.skills.map((s,idx)=>`<span class="tag ${idx%3==1?'purple':idx%3==2?'green':''}">${s}</span>`).join("")}</div>
      <div><a class="btn btn-outline" style="width:100%;margin:5px 0" href="job-details.html?id=${job.id}">View Details</a><a class="btn btn-primary" style="width:100%;margin:5px 0" href="apply-job.html?id=${job.id}">Apply Now</a><button class="btn btn-light" style="width:100%;margin:5px 0" onclick="saveJob('${job.id}')">Save Job</button></div>
    </div>`).join("") : `<div class="card empty">No jobs found.</div>`;
}
function saveJob(jobId) {
  const user = getLoggedInUser();
  if (!user || user.role !== "candidate") return alert("Please login as candidate to save jobs.");
  const saved = getData(KEYS.savedJobs);
  if (saved.some(s => s.jobId === jobId && s.candidateEmail === user.email)) return alert("Job already saved.");
  saved.push({id:uid("save"),jobId,candidateEmail:user.email});
  setData(KEYS.savedJobs, saved);
  alert("Job saved successfully.");
}
