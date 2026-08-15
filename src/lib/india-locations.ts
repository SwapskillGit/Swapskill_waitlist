/** State → city options for the waitlist location fields. */
export const STATE_CITIES: Record<string, string[]> = {
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati", "Nellore", "Other"],
  Assam: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Other"],
  Bihar: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Other"],
  Chandigarh: ["Chandigarh", "Other"],
  Chhattisgarh: ["Raipur", "Bhilai", "Bilaspur", "Other"],
  Delhi: ["New Delhi", "Dwarka", "Rohini", "Saket", "Other"],
  Goa: ["Panaji", "Margao", "Vasco da Gama", "Other"],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar", "Other"],
  Haryana: ["Gurugram", "Faridabad", "Panipat", "Karnal", "Hisar", "Other"],
  "Himachal Pradesh": ["Shimla", "Mandi", "Dharamshala", "Solan", "Other"],
  Jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Other"],
  Karnataka: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi", "Other"],
  Kerala: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Other"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Jabalpur", "Gwalior", "Ujjain", "Other"],
  Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik", "Thane", "Aurangabad", "Other"],
  Odisha: ["Bhubaneswar", "Cuttack", "Rourkela", "Puri", "Other"],
  Punjab: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Mohali", "Other"],
  Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer", "Other"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Other"],
  Telangana: ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Other"],
  "Uttar Pradesh": ["Lucknow", "Noida", "Ghaziabad", "Kanpur", "Varanasi", "Prayagraj", "Other"],
  Uttarakhand: ["Dehradun", "Haridwar", "Roorkee", "Nainital", "Other"],
  "West Bengal": ["Kolkata", "Howrah", "Siliguri", "Durgapur", "Other"],
  Other: ["Other"],
};

export const STATES = Object.keys(STATE_CITIES);
