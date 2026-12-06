document.addEventListener("DOMContentLoaded", () => {
  const id = new URLSearchParams(location.search).get("id");
  const job = getJobById(id);
  if (!job) {
    document.getElementById("jobDetails").innerHTML = "<h2>Job not found</h2>";
    return;
  }
  document.getElementById("jobDetails").innerHTML = `
    <a class="link-primary" href="jobs.html">← Back to Jobs</a>
    <h1>${job.title}</h1><h2 class="link-primary">${job.company}</h2>
    <div class="detail-list">
      <div>📍 <b>Location</b><br>${job.location}</div><div>💼 <b>Job Type</b><br>${job.type}</div>
      <div>💰 <b>Salary</b><br>${job.salary}</div><div>🎯 <b>Experience</b><br>${job.experience}</div>
      <div>📅 <b>Posted</b><br>${job.postedDate}</div><div>⏰ <b>Last Date</b><br>${job.lastDate}</div>
    </div>
    <h2>Job Description</h2><p class="text-muted">${job.description}</p><br>
    <a class="btn btn-primary" href="apply-job.html?id=${job.id}">Apply Now</a>`;
  document.getElementById("detailSkills").innerHTML = job.skills.map(s => `<span class="tag">${s}</span>`).join("");
  document.getElementById("aboutCompany").textContent = `${job.company} is a growing company providing career opportunities for talented candidates.`;
});
