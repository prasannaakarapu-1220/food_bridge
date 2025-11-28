const districtOptions = {
  "Andhra Pradesh": [
    "Anantapur", "Chittoor", "East Godavari", "Guntur", "Kadapa", "Kakinada", "Kurnool",
    "Nandyal", "Nellore", "Parvathipuram Manyam", "Prakasam", "Srikakulam",
    "Sri Potti Sriramulu Nellore", "Visakhapatnam", "Vizianagaram", "West Godavari",
    "YSR Kadapa", "Alluri Sitarama Raju", "Anakapalli", "Annamayya", "Bapatla",
    "Sri Sathya Sai"
  ],
  "Telangana": [
    "Adilabad", "Bhadradri Kothagudem", "Hyderabad", "Jagitial", "Jangaon", "Jayashankar Bhupalpally",
    "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam", "Mahabubabad", "Mahbubnagar",
    "Mancherial", "Medak", "Medchal Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda",
    "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Rangareddy",
    "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal Rural",
    "Warangal Urban", "Yadadri Bhuvanagiri"
  ]
};

// Populate district options
const stateSelect = document.getElementById("stateSelect");
const districtSelect = document.getElementById("districtSelect");

stateSelect.addEventListener("change", function () {
  const selectedState = this.value;
  const districts = districtOptions[selectedState] || [];

  districtSelect.innerHTML = '<option value="">Select District</option>';
  districts.forEach(district => {
    const option = document.createElement("option");
    option.value = district;
    option.textContent = district;
    districtSelect.appendChild(option);
  });
});

// Handle form submission (frontend only)
document.getElementById('ngoRegisterForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const form = e.target;

  const name = form.name.value.trim();
  const state = form.state.value;
  const district = form.district.value;
  const area = form.area.value.trim();
  const pincode = form.pincode.value.trim();
  const contact = form.contact.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value;
  const established = form.established.value;

  const responseMsg = document.getElementById('registerResponse');


  // Basic required field validation
  if (!name || !state || !district || !area || !pincode || !contact || !email || !password || !established) {
    responseMsg.textContent = "❌ Please fill in all fields.";
    responseMsg.style.color = "red";
    return;
  }

  // Validate contact number (must be 10 digits)
  if (!/^\d{10}$/.test(contact)) {
    alert("📞 Please enter a valid 10-digit phone number.");
   
    return;
  }

  // Validate email (must end with @gmail.com)
  if (!email.endsWith("@gmail.com")) {
     alert("📧 Email must end with @gmail.com");
    return;
  
  }

  // Show success message
  alert( "✅ Registration successful!");
  
  form.reset();
});

 
