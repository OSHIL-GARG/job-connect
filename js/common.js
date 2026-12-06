const KEYS = {
  users: "jc_users",
  jobs: "jc_jobs",
  applications: "jc_applications",
  savedJobs: "jc_saved_jobs",
  loggedInUser: "jc_logged_in_user"
};

function getData(key, fallback = []) {
  return JSON.parse(localStorage.getItem(key)) || fallback;
}
function setData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function getLoggedInUser() {
  return JSON.parse(localStorage.getItem(KEYS.loggedInUser)) || null;
}
function setLoggedInUser(user) {
  localStorage.setItem(KEYS.loggedInUser, JSON.stringify(user));
}
function logout() {
  localStorage.removeItem(KEYS.loggedInUser);
  window.location.href = "login.html";
}
function uid(prefix="id") {
  return prefix + "_" + Date.now() + "_" + Math.floor(Math.random()*10000);
}

function ensureDefaultData() {
  const users = getData(KEYS.users);
  if (!users.length) {
    setData(KEYS.users, [
      {id:uid("u"),name:"Oshil Garg",email:"oshil@gmail.com",password:"123456",role:"candidate",phone:"9876543210",skills:"Java, SQL, HTML, CSS, JavaScript",resume:"resume.pdf"},
      {id:uid("u"),name:"Amit Recruiter",email:"recruiter@gmail.com",password:"123456",role:"recruiter",companyName:"ABC Tech",companyWebsite:"https://abctech.com",location:"Gurugram"}
    ]);
  }
  const jobs = getData(KEYS.jobs);
  if (!jobs.length) {
    setData(KEYS.jobs, [
      {id:"job_abc",title:"Java Developer Intern",company:"ABC Tech",location:"Gurugram, Haryana",salary:"₹15,000/month",type:"Internship",experience:"Fresher",skills:["Java","SQL","HTML"],description:"We are looking for a Java beginner with strong OOP and SQL basics.",lastDate:"2026-06-30",postedDate:"2026-05-15",status:"Active",recruiterEmail:"recruiter@gmail.com",logo:"ABC"},
      {id:"job_xyz",title:"Frontend Developer",company:"XYZ Solutions",location:"Remote",salary:"₹12,000/month",type:"Full Time",experience:"Fresher",skills:["HTML","CSS","JavaScript","React"],description:"Build responsive UI screens and reusable frontend components.",lastDate:"2026-06-25",postedDate:"2026-05-18",status:"Active",recruiterEmail:"recruiter@gmail.com",logo:"XYZ"},
      {id:"job_tn",title:"Software Engineer Trainee",company:"TechNova",location:"Delhi NCR",salary:"₹18,000/month",type:"Full Time",experience:"Fresher",skills:["Java","OOP","MySQL","Git"],description:"Training role for freshers with Java and database fundamentals.",lastDate:"2026-07-10",postedDate:"2026-05-20",status:"Active",recruiterEmail:"recruiter@gmail.com",logo:"TN"},
      {id:"job_code",title:"Full Stack Developer Intern",company:"CodeWorks",location:"Bengaluru, Karnataka",salary:"₹16,000/month",type:"Internship",experience:"Fresher",skills:["JavaScript","React","Node.js","MongoDB"],description:"Work on full stack features under senior developer guidance.",lastDate:"2026-07-05",postedDate:"2026-05-21",status:"Active",recruiterEmail:"recruiter@gmail.com",logo:"</>"}
    ]);
  }
  if (!localStorage.getItem(KEYS.applications)) setData(KEYS.applications, []);
  if (!localStorage.getItem(KEYS.savedJobs)) setData(KEYS.savedJobs, []);
}

function protectPage(requiredRole) {
  const user = getLoggedInUser();
  if (!user) {
    window.location.href = "login.html";
    return;
  }
  if (requiredRole && user.role !== requiredRole) {
    window.location.href = user.role === "candidate" ? "candidate-dashboard.html" : "recruiter-dashboard.html";
  }
}

function setupCommonUI() {
  ensureDefaultData();
  document.querySelectorAll("[data-logout]").forEach(btn => btn.addEventListener("click", logout));
  const menu = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav-links");
  if (menu && nav) menu.addEventListener("click", () => nav.classList.toggle("open"));
  const mobileToggle = document.querySelector(".mobile-toggle");
  const sidebar = document.querySelector(".sidebar");
  if (mobileToggle && sidebar) mobileToggle.addEventListener("click", () => sidebar.classList.toggle("open"));
  const user = getLoggedInUser();
  document.querySelectorAll("[data-user-name]").forEach(el => el.textContent = user ? user.name : "Guest");
  document.querySelectorAll("[data-user-role]").forEach(el => el.textContent = user ? user.role : "");
}
document.addEventListener("DOMContentLoaded", setupCommonUI);

function getJobById(id) {
  return getData(KEYS.jobs).find(job => job.id === id);
}
function getApplicationsForUser(email) {
  return getData(KEYS.applications).filter(app => app.candidateEmail === email);
}
function getApplicationsForRecruiter(email) {
  const jobs = getData(KEYS.jobs).filter(j => j.recruiterEmail === email).map(j => j.id);
  return getData(KEYS.applications).filter(app => jobs.includes(app.jobId));
}
function statusClass(status) {
  const s = (status || "").toLowerCase();
  if (s.includes("short")) return "shortlisted";
  if (s.includes("reject")) return "rejected";
  if (s.includes("review")) return "review";
  if (s.includes("active")) return "active";
  if (s.includes("closed")) return "closed";
  if (s.includes("paused")) return "paused";
  return "applied";
}
function logoClass(i) {
  return ["","logo-purple","logo-teal","logo-orange"][i % 4];
}
