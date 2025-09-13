// Logout function
function logout() {
  localStorage.clear();
  alert("You have been logged out.");
}

// Set student info
// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

  // Load student info from localStorage
  const studentName = localStorage.getItem('studentName') || "Student";
  const studentStream = localStorage.getItem('recommendedStream') || "Not Set";

  // Update Dashboard elements if they exist
  const nameElem = document.getElementById('studentName');
  const streamElem = document.getElementById('studentStream');

  if (nameElem) nameElem.innerText = studentName;
  if (streamElem) streamElem.innerText = studentStream;

  // Logout function
  window.logout = function() {
    localStorage.clear();
    alert("You have been logged out.");
    window.location.href = "index.html"; // Redirect to Quiz/Home page
  };

  // ----------------- Career Roadmap -----------------
  const careerCardsContainer = document.getElementById('careerCards');
  const careerDetails = document.getElementById('careerDetails');

  if (careerCardsContainer) {
    const careerData = {
      "Science": [
        { title: "Engineer", details: "Opportunities in IT, Civil, Mechanical, Electronics, and more." },
        { title: "Doctor", details: "Career as MBBS, BDS, or Medical Research." },
        { title: "Research Scientist", details: "Work in labs, universities, and R&D institutions." },
        { title: "Data Analyst", details: "Analyze data for companies, finance, and IT sectors." },
        { title: "IT Professional", details: "Software, Web Development, Networking, Cybersecurity." }
      ],
      "Commerce": [
        { title: "Accountant", details: "Handle accounts, auditing, and finance management." },
        { title: "Banker", details: "Work in public or private banking sector." },
        { title: "Financial Analyst", details: "Investment, stock markets, and financial planning." },
        { title: "Business Manager", details: "Manage business operations and strategies." },
        { title: "Entrepreneur", details: "Start your own business or startup." }
      ],
      "Arts": [
        { title: "Teacher", details: "School, college teaching or online tutoring." },
        { title: "Journalist", details: "Media, news, reporting, and editing." },
        { title: "Content Writer", details: "Writing blogs, articles, and web content." },
        { title: "Graphic Designer", details: "Design for advertising, media, and UX/UI." },
        { title: "Historian", details: "Research, teaching, or museum curation." }
      ],
      "Vocational": [
        { title: "Electrician", details: "Electrical maintenance and installations." },
        { title: "Plumber", details: "Plumbing services for homes and industry." },
        { title: "Mechanic", details: "Automobile and machinery repair." },
        { title: "Chef", details: "Cooking, catering, and hospitality careers." },
        { title: "Fashion Designer", details: "Designing clothes, accessories, and trends." }
      ]
    };

    const careers = careerData[studentStream] || [];

    careerCardsContainer.innerHTML = "";
    if (careers.length === 0) {
      careerCardsContainer.innerHTML = "<p>No careers available for your stream.</p>";
    } else {
      careers.forEach(career => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.width = "256px"; // updated width
        card.innerHTML = `<h2>${career.title}</h2><p>Click to see details</p>`;
        card.addEventListener('click', () => {
          if (careerDetails) {
            careerDetails.innerHTML = `<h2>${career.title}</h2><p>${career.details}</p>`;
          }
        });
        careerCardsContainer.appendChild(card);
      });
    }
  }

  // ----------------- Colleges Page -----------------
  const collegeContainer = document.getElementById('collegeContainer');

  if (collegeContainer) {
    const collegesData = {
      "Science": [
        { name: "Govt. Science College A", location: "Hyderabad", courses: "B.Sc, B.Sc (CS)", facilities: "Library, Lab, Hostel" },
        { name: "Govt. Science College B", location: "Secunderabad", courses: "B.Sc, B.Sc (Bio)", facilities: "Lab, Sports, Wifi" }
      ],
      "Commerce": [
        { name: "Govt. Commerce College A", location: "Hyderabad", courses: "B.Com, BBA", facilities: "Library, Computer Lab" },
        { name: "Govt. Commerce College B", location: "Vijayawada", courses: "B.Com, BBA", facilities: "Hostel, Wifi" }
      ],
      "Arts": [
        { name: "Govt. Arts College A", location: "Hyderabad", courses: "B.A, BFA", facilities: "Library, Cultural Clubs" },
        { name: "Govt. Arts College B", location: "Warangal", courses: "B.A, B.Ed", facilities: "Hostel, Library" }
      ],
      "Vocational": [
        { name: "Govt. Vocational College A", location: "Hyderabad", courses: "Electrician, Mechanic", facilities: "Workshop, Lab" },
        { name: "Govt. Vocational College B", location: "Secunderabad", courses: "Chef, Fashion Design", facilities: "Workshop, Hostel" }
      ]
    };

    const colleges = collegesData[studentStream] || [];
    collegeContainer.innerHTML = "";

    if (colleges.length === 0) {
      collegeContainer.innerHTML = "<p>No colleges available for your stream.</p>";
    } else {
      colleges.forEach(college => {
        const card = document.createElement('div');
        card.className = 'college-card';
        card.style.width = "256px"; // consistent with other cards
        card.innerHTML = `
          <h2>${college.name}</h2>
          <p><strong>Location:</strong> ${college.location}</p>
          <p><strong>Courses:</strong> ${college.courses}</p>
          <p><strong>Facilities:</strong> ${college.facilities}</p>
        `;
        collegeContainer.appendChild(card);
      });
    }
  }

});
