const districtsByState = {
  "Andhra Pradesh": [
    "Anantapur", "Chittoor", "East Godavari", "Guntur", "Kadapa", "Kakinada", "Kurnool",
    "Nandyal", "Nellore", "Parvathipuram Manyam", "Prakasam", "Srikakulam",
    "Sri Potti Sriramulu Nellore", "Visakhapatnam", "Vizianagaram", "West Godavari",
    "YSR Kadapa", "Alluri Sitarama Raju", "Anakapalli", "Annamayya", "Bapatla",
    "Kakinada", "Nandyal", "Nellore", "Sri Sathya Sai"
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

const stateSelect = document.getElementById('stateSelect');
const districtSelect = document.getElementById('districtSelect');

// Populate districts based on selected state
stateSelect.addEventListener('change', () => {
  districtSelect.innerHTML = '<option value="">Select District</option>';
  const selectedState = stateSelect.value;

  if (!selectedState) {
    districtSelect.disabled = true;
    return;
  }

  districtsByState[selectedState].forEach(district => {
    const option = document.createElement('option');
    option.value = district;
    option.textContent = district;
    districtSelect.appendChild(option);
  });

  districtSelect.disabled = false;
});

// Handle donation form submission
document.getElementById('donationForm').addEventListener('submit', function (e) {
  e.preventDefault();

  // You can add validations here if needed later
  alert("✅ Donation Successful!");
  
  // Reset form fields after submission
  this.reset();
});
