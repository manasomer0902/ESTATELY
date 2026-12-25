
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  SlidersHorizontal,
  Search,
  X,
  ArrowUpDown,
} from "lucide-react";

import {
  getPublishedProperties,
  subscribeToProperties,
} from "../services/propertyService";

import PropertyCard from "../components/property/PropertyCard";
import "./Properties.css";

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

const budgetOptions = [
  { label: "Any Budget", value: "" },
  { label: "Under ₹50 Lakh", value: "under-50-lakh" },
  { label: "₹50 Lakh – ₹1 Crore", value: "50-lakh-1-crore" },
  { label: "₹1 – ₹2 Crore", value: "1-2-crore" },
  { label: "₹2 – ₹5 Crore", value: "2-5-crore" },
  { label: "₹5 – ₹10 Crore", value: "5-10-crore" },
  { label: "Above ₹10 Crore", value: "above-10-crore" },
];

const budgetRanges = {
  "under-50-lakh": { min: 0, max: 5000000 },
  "50-lakh-1-crore": { min: 5000000, max: 10000000 },
  "1-2-crore": { min: 10000000, max: 20000000 },
  "2-5-crore": { min: 20000000, max: 50000000 },
  "5-10-crore": { min: 50000000, max: 100000000 },
  "above-10-crore": { min: 100000000, max: Infinity },
};

const legacyBudgetValues = {
  "5000000": "under-50-lakh",
  "10000000": "50-lakh-1-crore",
  "20000000": "1-2-crore",
  "50000000": "2-5-crore",
  "100000000": "5-10-crore",
  above100000000: "above-10-crore",
};

const validSortOptions = ["newest", "price-low", "price-high"];

function getBudgetValue(value) {
  if (budgetRanges[value]) return value;
  return legacyBudgetValues[value] || "";
}

function getPropertySearchText(property) {
  const locationDetails = property.locationDetails || {};

  return [
    property.title,
    property.location,
    property.city,
    property.propertyType,
    property.slug,
    locationDetails.locality,
    locationDetails.displayAddress,
    locationDetails.city,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function getCreatedTimestamp(property) {
  const timestamp = new Date(property.createdAt || 0).getTime();
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  // Fetch published listings from Supabase.
  useEffect(() => {
    let isMounted = true;

    const loadPublishedProperties = async () => {
      try {
        const data = await getPublishedProperties();

        if (isMounted) {
          setProperties(data);
          setLoadError("");
        }
      } catch (error) {
        console.error("Public property loading failed:", error);

        if (isMounted) {
          setLoadError(
            "We're unable to load property listings right now. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadPublishedProperties();

    const unsubscribe = subscribeToProperties(() => {
      loadPublishedProperties();
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);
  // Read filters directly from the URL.
  const search = searchParams.get("location") || "";

  const region = regions.includes(searchParams.get("region"))
    ? searchParams.get("region")
    : "All Delhi NCR";

  const propertyType = propertyTypes.includes(searchParams.get("type"))
    ? searchParams.get("type")
    : "All Property Types";

  const maxBudget = getBudgetValue(searchParams.get("budget") || "");

  const requestedSort = searchParams.get("sort");
  const sortBy = validSortOptions.includes(requestedSort)
    ? requestedSort
    : "newest";

  const publishedProperties = useMemo(
    () => properties.filter((property) => property.published === true),
    [properties]
  );

  // Update one URL parameter without removing the others.
  const updateFilter = (key, value, defaultValue = "") => {
    const params = new URLSearchParams(searchParams);

    if (!value || value === defaultValue) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    setSearchParams(params, { replace: true });
  };

  const filteredProperties = useMemo(() => {
    let result = [...publishedProperties];

    if (search.trim()) {
      const terms = search
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean);

      result = result.filter((property) => {
        const searchableText = getPropertySearchText(property);

        return terms.every((term) => searchableText.includes(term));
      });
    }

    if (region !== "All Delhi NCR") {
      result = result.filter(
        (property) =>
          (property.city || "").toLowerCase() === region.toLowerCase()
      );
    }

    if (propertyType !== "All Property Types") {
      result = result.filter(
        (property) => property.propertyType === propertyType
      );
    }

    const selectedRange = budgetRanges[maxBudget];

    if (selectedRange) {
      result = result.filter((property) => {
        const price = Number(property.price);

        if (!Number.isFinite(price)) return false;

        if (selectedRange.max === Infinity) {
          return price > selectedRange.min;
        }

        return (
          price >= selectedRange.min &&
          price < selectedRange.max
        );
      });
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    } else {
      result.sort(
        (a, b) => getCreatedTimestamp(b) - getCreatedTimestamp(a)
      );
    }

    return result;
  }, [
    publishedProperties,
    search,
    region,
    propertyType,
    maxBudget,
    sortBy,
  ]);

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    region !== "All Delhi NCR" ||
    propertyType !== "All Property Types" ||
    maxBudget !== "";

  return (
    <main className="properties-page">
      <section className="properties-hero">
        <div className="container">
          <span className="properties-eyebrow">
            THE ESTATELY COLLECTION
          </span>

          <h1>
            Find a Place
            <span> to Call Your Own.</span>
          </h1>

          <p>
            Explore residential property opportunities across
            Delhi NCR and discover a space that fits your lifestyle.
          </p>
        </div>
      </section>

      <section className="properties-content">
        <div className="container">
          <div className="properties-toolbar">
            <div
              className="properties-result-count"
              aria-live="polite"
            >
              <span>
                {loading ? "—" : filteredProperties.length}
              </span>{" "}
              {loading
                ? "loading properties"
                : filteredProperties.length === 1
                  ? "property found"
                  : "properties found"}
            </div>

            <div className="properties-toolbar-actions">
              <button
                type="button"
                className={`filter-toggle ${filtersOpen ? "active" : ""}`}
                onClick={() => setFiltersOpen((current) => !current)}
                aria-expanded={filtersOpen}
                aria-controls="properties-filter-panel"
              >
                <SlidersHorizontal size={17} />
                Filters
              </button>

              <label className="sort-control">
                <ArrowUpDown size={16} />

                <select
                  value={sortBy}
                  onChange={(event) =>
                    updateFilter("sort", event.target.value, "newest")
                  }
                  aria-label="Sort properties"
                >
                  <option value="newest">Newest first</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>

          <div
            className={`properties-layout ${
              filtersOpen ? "filters-visible" : ""
            }`}
          >
            <aside
              id="properties-filter-panel"
              className="properties-filters"
            >
              <div className="filter-heading">
                <h2>Refine Search</h2>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="clear-filters"
                >
                  Clear all
                </button>
              </div>

              <div className="filter-group">
                <label htmlFor="listing-search">
                  LOCATION / KEYWORD
                </label>

                <div className="listing-search-input">
                  <Search size={17} />

                  <input
                    id="listing-search"
                    type="search"
                    placeholder="Search city or locality"
                    value={search}
                    onChange={(event) =>
                      updateFilter("location", event.target.value)
                    }
                  />
                </div>
              </div>

              <div className="filter-group">
                <label htmlFor="listing-region">REGION</label>

                <select
                  id="listing-region"
                  value={region}
                  onChange={(event) =>
                    updateFilter("region", event.target.value, "All Delhi NCR")
                  }
                >
                  {regions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="listing-type">PROPERTY TYPE</label>

                <select
                  id="listing-type"
                  value={propertyType}
                  onChange={(event) =>
                    updateFilter(
                      "type",
                      event.target.value,
                      "All Property Types"
                    )
                  }
                >
                  {propertyTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="listing-budget">PRICE RANGE</label>

                <select
                  id="listing-budget"
                  value={maxBudget}
                  onChange={(event) =>
                    updateFilter("budget", event.target.value)
                  }
                >
                  {budgetOptions.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="apply-filters-button"
                onClick={() => setFiltersOpen(false)}
              >
                SHOW {filteredProperties.length} PROPERTIES
              </button>
            </aside>

            <div className="properties-results">
              {hasActiveFilters && (
                <div className="active-filter-summary">
                  <span>FILTERS APPLIED</span>

                  <button type="button" onClick={clearFilters}>
                    Clear filters <X size={14} />
                  </button>
                </div>
              )}

              {loading ? (
                <div className="properties-loading">
                  <span className="properties-loading-spinner" />
                  <span>EXPLORING THE COLLECTION</span>
                  <h2>Loading Properties</h2>
                  <p>
                    Please wait while we bring you the latest listings.
                  </p>
                </div>
              ) : loadError ? (
                <div className="properties-empty" role="alert">
                  <div className="empty-icon">
                    <Search size={25} />
                  </div>

                  <span>PROPERTY COLLECTION</span>
                  <h2>Something went wrong.</h2>
                  <p>{loadError}</p>

                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="empty-clear-button"
                  >
                    Try Again
                  </button>
                </div>
              ) : filteredProperties.length > 0 ? (
                <div className="properties-grid">
                  {filteredProperties.map((property, index) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      index={index}
                    />
                  ))}
                </div>
              ) : (
                <div className="properties-empty">
                  <div className="empty-icon">
                    <Search size={25} />
                  </div>

                  <span>PROPERTY COLLECTION</span>

                  <h2>
                    {publishedProperties.length === 0
                      ? "Our collection is being prepared."
                      : "No matching properties found."}
                  </h2>

                  <p>
                    {publishedProperties.length === 0
                      ? "Published property listings will appear here once they are available."
                      : "Try adjusting your search criteria or clearing your filters to explore other properties."}
                  </p>

                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="empty-clear-button"
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Properties;
