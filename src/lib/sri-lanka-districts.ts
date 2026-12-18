export interface DistrictOption {
  name: string;
  province: string;
  nearCities: string[];
}

export const SRI_LANKA_DISTRICTS: DistrictOption[] = [
  {
    name: "Colombo",
    province: "Western",
    nearCities: [
      "Colombo 01 - Fort",
      "Colombo 03 - Kollupitiya",
      "Colombo 04 - Bambalapitiya",
      "Colombo 05 - Havelock Town",
      "Colombo 06 - Wellawatte",
      "Colombo 07 - Cinnamon Gardens",
      "Dehiwala",
      "Mount Lavinia",
      "Nugegoda",
      "Maharagama",
      "Kottawa",
      "Homagama",
      "Piliyandala",
      "Moratuwa",
      "Battaramulla",
      "Malabe",
      "Kaduwela",
      "Rajagiriya",
      "Nawala",
      "Boralesgamuwa",
    ],
  },
  {
    name: "Gampaha",
    province: "Western",
    nearCities: [
      "Gampaha",
      "Negombo",
      "Kadawatha",
      "Kiribathgoda",
      "Wattala",
      "Ja-Ela",
      "Kandana",
      "Ragama",
      "Kelaniya",
      "Minuwangoda",
      "Nittambuwa",
      "Veyangoda",
      "Mirigama",
      "Divulapitiya",
      "Delgoda",
    ],
  },
  {
    name: "Kalutara",
    province: "Western",
    nearCities: [
      "Kalutara",
      "Panadura",
      "Horana",
      "Beruwala",
      "Aluthgama",
      "Wadduwa",
      "Bandaragama",
      "Matugama",
      "Ingiriya",
      "Bulathsinhala",
    ],
  },
  {
    name: "Kandy",
    province: "Central",
    nearCities: [
      "Kandy",
      "Peradeniya",
      "Katugastota",
      "Gampola",
      "Nawalapitiya",
      "Kundasale",
      "Digana",
      "Pilimathalawa",
      "Kadugannawa",
      "Akurana",
      "Wattegama",
    ],
  },
  {
    name: "Matale",
    province: "Central",
    nearCities: ["Matale", "Dambulla", "Sigiriya", "Ukuwela", "Galewela", "Rattota", "Naula"],
  },
  {
    name: "Nuwara Eliya",
    province: "Central",
    nearCities: ["Nuwara Eliya", "Hatton", "Talawakele", "Ginigathhena", "Maskeliya", "Ragala"],
  },
  {
    name: "Galle",
    province: "Southern",
    nearCities: [
      "Galle",
      "Ambalangoda",
      "Hikkaduwa",
      "Karapitiya",
      "Unawatuna",
      "Elpitiya",
      "Baddegama",
      "Ahangama",
      "Bentota",
    ],
  },
  {
    name: "Matara",
    province: "Southern",
    nearCities: ["Matara", "Weligama", "Akuressa", "Dikwella", "Kamburupitiya", "Deniyaya", "Hakmana"],
  },
  {
    name: "Hambantota",
    province: "Southern",
    nearCities: ["Hambantota", "Tangalle", "Tissamaharama", "Ambalantota", "Beliatta", "Walasmulla"],
  },
  {
    name: "Jaffna",
    province: "Northern",
    nearCities: ["Jaffna", "Nallur", "Chavakachcheri", "Point Pedro", "Chunnakam", "Kokuvil"],
  },
  {
    name: "Kilinochchi",
    province: "Northern",
    nearCities: ["Kilinochchi", "Paranthan", "Pallai", "Pooneryn"],
  },
  {
    name: "Mannar",
    province: "Northern",
    nearCities: ["Mannar", "Pesalai", "Murunkan", "Nanattan"],
  },
  {
    name: "Vavuniya",
    province: "Northern",
    nearCities: ["Vavuniya", "Cheddikulam", "Nedunkeni", "Omanthai"],
  },
  {
    name: "Mullaitivu",
    province: "Northern",
    nearCities: ["Mullaitivu", "Puthukkudiyiruppu", "Oddusuddan", "Mallavi"],
  },
  {
    name: "Batticaloa",
    province: "Eastern",
    nearCities: ["Batticaloa", "Kattankudy", "Eravur", "Valachchenai", "Kaluwanchikudy"],
  },
  {
    name: "Ampara",
    province: "Eastern",
    nearCities: ["Ampara", "Kalmunai", "Akkaraipattu", "Sainthamaruthu", "Pottuvil", "Dehiattakandiya"],
  },
  {
    name: "Trincomalee",
    province: "Eastern",
    nearCities: ["Trincomalee", "Kinniya", "Kantale", "Mutur", "Nilaveli"],
  },
  {
    name: "Kurunegala",
    province: "North Western",
    nearCities: [
      "Kurunegala",
      "Kuliyapitiya",
      "Narammala",
      "Pannala",
      "Wariyapola",
      "Mawathagama",
      "Polgahawela",
      "Alawwa",
      "Nikaweratiya",
    ],
  },
  {
    name: "Puttalam",
    province: "North Western",
    nearCities: ["Puttalam", "Chilaw", "Wennappuwa", "Marawila", "Dankotuwa", "Nattandiya", "Anamaduwa"],
  },
  {
    name: "Anuradhapura",
    province: "North Central",
    nearCities: ["Anuradhapura", "Kekirawa", "Tambuttegama", "Medawachchiya", "Eppawala", "Nochchiyagama"],
  },
  {
    name: "Polonnaruwa",
    province: "North Central",
    nearCities: ["Polonnaruwa", "Kaduruwela", "Hingurakgoda", "Medirigiriya", "Bakamuna"],
  },
  {
    name: "Badulla",
    province: "Uva",
    nearCities: ["Badulla", "Bandarawela", "Welimada", "Mahiyanganaya", "Haputale", "Ella", "Passara"],
  },
  {
    name: "Monaragala",
    province: "Uva",
    nearCities: ["Monaragala", "Wellawaya", "Bibile", "Buttala", "Kataragama", "Siyambalanduwa"],
  },
  {
    name: "Ratnapura",
    province: "Sabaragamuwa",
    nearCities: ["Ratnapura", "Embilipitiya", "Balangoda", "Pelmadulla", "Eheliyagoda", "Kuruwita", "Kahawatta"],
  },
  {
    name: "Kegalle",
    province: "Sabaragamuwa",
    nearCities: ["Kegalle", "Mawanella", "Warakapola", "Rambukkana", "Ruwanwella", "Dehiowita", "Deraniyagala"],
  },
];

export function getNearCitiesForDistrict(districtName: string): string[] {
  return (
    SRI_LANKA_DISTRICTS.find(
      (d) => d.name.toLowerCase() === districtName.trim().toLowerCase()
    )?.nearCities ?? []
  );
}
