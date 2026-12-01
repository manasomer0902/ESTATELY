
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  Home,
  Wallet,
  ChevronDown,
} from "lucide-react";
import "./PropertySearch.css";

const regions = [
  "All Delhi NCR",
  "Delhi",
  "Gurugram",
  "Noida",
  "Greater Noida",
  "Faridabad",
  "Ghaziabad",
];

const propertyTypes = [
  "All Property Types",
  "Apartment",
  "Villa",
  "Independent House",
  "Penthouse",
  "Builder Floor",
  "Plot",
];

const budgets = [
  { label: "Any Budget", value: "" },
  { label: "Under ₹50 Lakh", value: "under-50-lakh" },
  { label: "₹50 Lakh – ₹1 Crore", value: "50-lakh-1-crore" },
  { label: "₹1 – ₹2 Crore", value: "1-2-crore" },
  { label: "₹2 – ₹5 Crore", value: "2-5-crore" },
  { label: "₹5 – ₹10 Crore", value: "5-10-crore" },
  { label: "Above ₹10 Crore", value: "above-10-crore" },
];

function PropertySearch() {
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [region, setRegion] = useState("All Delhi NCR");
  const [propertyType, setPropertyType] = useState("All Property Types");
  const [budget, setBudget] = useState("");

  const handleSearch = (event) => {
    event.preventDefault();

    const params = new URLSearchParams();

    if (location.trim()) {
      params.set("location", location.trim());
    }

    if (region !== "All Delhi NCR") {
      params.set("region", region);
    }

    if (propertyType !== "All Property Types") {
      params.set("type", propertyType);
    }

    if (budget) {
      params.set("budget", budget);
    }

    const query = params.toString();

    navigate(query ? `/properties?${query}` : "/properties");
  };

  return (
    <section className="property-search-section" id="property-search">
      <div className="container">
        <div className="property-search-panel">
          <div className="search-heading">
            <div>
              <span className="search-eyebrow">
                FIND YOUR PLACE
              </span>

              <h2>
                Find a Property That
                <span> Feels Like Home.</span>
              </h2>
            </div>

            <p>
              Discover exceptional properties across Delhi NCR.
            </p>
          </div>

          <form
            className="property-search-form"
            onSubmit={handleSearch}
          >
            <div className="search-field search-location">
              <label htmlFor="property-location">
                LOCATION
              </label>

              <div className="search-input-wrapper">
                <MapPin size={19} />

                <input
                  id="property-location"
                  type="text"
                  list="ncr-locations"
                  placeholder="Enter sector, locality or area"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                />

                <datalist id="ncr-locations">
                  <option value="Connaught Place, Delhi" />
                  <option value="Dwarka, Delhi" />
                  <option value="Vasant Kunj, Delhi" />
                  <option value="Sector 56, Gurugram" />
                  <option value="Golf Course Road, Gurugram" />
                  <option value="DLF Phase 3, Gurugram" />
                  <option value="Sector 62, Noida" />
                  <option value="Sector 150, Noida" />
                  <option value="Greater Noida West" />
                  <option value="Sector 21C, Faridabad" />
                  <option value="Indirapuram, Ghaziabad" />
                  <option value="Vaishali, Ghaziabad" />
                </datalist>
              </div>
            </div>

            <div className="search-field">
              <label htmlFor="property-region">
                REGION
              </label>

              <div className="search-select-wrapper">
                <MapPin size={18} />

                <select
                  id="property-region"
                  value={region}
                  onChange={(event) => setRegion(event.target.value)}
                >
                  {regions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <ChevronDown size={16} className="select-chevron" />
              </div>
            </div>

            <div className="search-field">
              <label htmlFor="property-type">
                PROPERTY TYPE
              </label>

              <div className="search-select-wrapper">
                <Home size={18} />

                <select
                  id="property-type"
                  value={propertyType}
                  onChange={(event) => setPropertyType(event.target.value)}
                >
                  {propertyTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <ChevronDown size={16} className="select-chevron" />
              </div>
            </div>

            <div className="search-field">
              <label htmlFor="property-budget">
                YOUR BUDGET
              </label>

              <div className="search-select-wrapper">
                <Wallet size={18} />

                <select
                  id="property-budget"
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                >
                  {budgets.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>

                <ChevronDown size={16} className="select-chevron" />
              </div>
            </div>

            <button type="submit" className="property-search-button">
              <Search size={19} />
              <span>Search Properties</span>
            </button>
          </form>

          <div className="search-bottom">
            <span>EXPLORE PROPERTIES ACROSS DELHI NCR</span>
            <span>
              DELHI · GURUGRAM · NOIDA · FARIDABAD · GHAZIABAD
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PropertySearch;
