document.addEventListener("DOMContentLoaded", () => {
  const user = getLoggedInUser();
  if (!user) return window.location.href = "login.html";
  renderProfile(user);
});
function renderProfile(user) {
  const form = document.getElementById("profileForm");
  const recruiter = user.role === "recruiter";
  form.innerHTML = `
    <div class="form-group"><label>Name</label><input id="profileName" value="${user.name || ""}"></div>
    <div class="form-group"><label>Email</label><input id="profileEmail" value="${user.email || ""}" disabled></div>
    <div class="form-group"><label>Phone</label><input id="profilePhone" value="${user.phone || ""}" placeholder="98XXXXXXXX"></div>
    ${recruiter ? `
      <div class="form-group"><label>Company Name</label><input id="profileCompanyName" value="${user.companyName || ""}"></div>
      <div class="form-group"><label>Company Website</label><input id="profileCompanyWebsite" value="${user.companyWebsite || ""}"></div>
      <div class="form-group"><label>Location</label><input id="profileLocation" value="${user.location || ""}"></div>
    ` : `
      <div class="form-group"><label>Skills</label><input id="profileSkills" value="${user.skills || ""}" placeholder="Java, SQL, HTML"></div>
      <div class="form-group"><label>Resume Link</label><input id="profileResume" value="${user.resume || ""}" placeholder="resume.pdf"></div>
    `}
    <div style="grid-column:1/-1"><button class="btn btn-primary" type="submit">Save Profile</button></div>`;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const users = getData(KEYS.users);
    const idx = users.findIndex(u=>u.email===user.email);
    users[idx].name = document.getElementById("profileName").value.trim();
    users[idx].phone = document.getElementById("profilePhone").value.trim();
    if (recruiter) {
      users[idx].companyName = document.getElementById("profileCompanyName").value.trim();
      users[idx].companyWebsite = document.getElementById("profileCompanyWebsite").value.trim();
      users[idx].location = document.getElementById("profileLocation").value.trim();
    } else {
      users[idx].skills = document.getElementById("profileSkills").value.trim();
      users[idx].resume = document.getElementById("profileResume").value.trim();
    }
    setData(KEYS.users, users);
    setLoggedInUser(users[idx]);
    alert("Profile updated successfully.");
    location.reload();
  });
}
