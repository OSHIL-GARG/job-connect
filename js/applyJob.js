document.addEventListener("DOMContentLoaded", () => {
  protectPage("candidate");
  const id = new URLSearchParams(location.search).get("id");
  const job = getJobById(id);
  if (!job) return alert("Job not found.");

  document.getElementById("applyJobSummary").innerHTML = `
    <div class="job-card-top"><div class="company-logo">${job.logo}</div><div><h2>${job.title}</h2><h3 class="link-primary">${job.company}</h3><p>📍 ${job.location} &nbsp; 💼 ${job.type} &nbsp; 💰 ${job.salary}</p></div></div>`;
  document.getElementById("applyJobSide").innerHTML = `<h2>Job Summary</h2><p>👤 ${job.title}</p><p>🏢 ${job.company}</p><p>📍 ${job.location}</p><p>💼 ${job.type}</p><p>💰 ${job.salary}</p><p>⏰ Last date: ${job.lastDate}</p>`;
  document.getElementById("applySkills").innerHTML = job.skills.map(s=>`<span class="tag">${s}</span>`).join("");

  document.getElementById("applyForm").addEventListener("submit", e => {
    e.preventDefault();
    const user = getLoggedInUser();
    const apps = getData(KEYS.applications);
    if (apps.some(a => a.jobId === job.id && a.candidateEmail === user.email)) return alert("You already applied for this job.");
    const file = document.getElementById("resumeFile").files[0];
    const coverLetter = document.getElementById("coverLetter").value.trim();
    if (!file) return alert("Please upload your resume.");
    if (!coverLetter) return alert("Please write a cover letter.");
    apps.push({id:uid("app"),jobId:job.id,candidateEmail:user.email,candidateName:user.name,resume:file.name,coverLetter,status:"Applied",appliedOn:new Date().toISOString().slice(0,10)});
    setData(KEYS.applications, apps);
    alert("Application submitted successfully!");
    window.location.href = "candidate-applications.html";
  });
});
