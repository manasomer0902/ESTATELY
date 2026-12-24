
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowUpRight,
  BedDouble,
  Bath,
  Maximize,
  MapPin,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  TrainFront,
  GraduationCap,
  Hospital,
  ShoppingBag,
  Map,
} from "lucide-react";

import { getPublishedPropertyBySlug } from "../services/propertyService";

import {
  getResponsiveImageUrl,
  getResponsiveImageSrcSet,
} from "../utils/imageUtils";

import "./PropertyDetails.css";

const formatPrice = (price) => {
  const amount = Number(price) || 0;

  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2).replace(/\.?0+$/, "")} Cr`;
  }

  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2).replace(/\.?0+$/, "")} Lac`;
  }

  return `₹${amount.toLocaleString("en-IN")}`;
};

const nearbyCategories = [
  {
    key: "metroStations",
    title: "Metro Stations",
    icon: TrainFront,
  },
  {
    key: "schools",
    title: "Schools",
    icon: GraduationCap,
  },
  {
    key: "hospitals",
    title: "Hospitals",
    icon: Hospital,
  },
  {
    key: "shoppingAreas",
    title: "Shopping & Retail",
    icon: ShoppingBag,
  },
];

function PropertyDetails() {
  const { slug } = useParams();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [selectedImage, setSelectedImage] = useState(0);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  // Load the requested published property from Supabase.
  useEffect(() => {
    let isMounted = true;

    const loadProperty = async () => {
      try {
        setLoading(true);
        setLoadError("");
        setProperty(null);

        const data = await getPublishedPropertyBySlug(slug);

        if (isMounted) {
          setProperty(data);
        }
      } catch (error) {
        console.error("Property details loading failed:", error);

        if (isMounted) {
          setLoadError(
            "We're unable to load this property right now. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadProperty();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const galleryImages = property
    ? [
        ...new Set(
          [property.image, ...(property.gallery || [])].filter(Boolean)
        ),
      ]
    : [];

  const locationDetails = property?.locationDetails || {};

  const previousImage = () => {
    if (!galleryImages.length) return;

    setSelectedImage((current) =>
      current === 0 ? galleryImages.length - 1 : current - 1
    );
  };

  const nextImage = () => {
    if (!galleryImages.length) return;

    setSelectedImage((current) =>
      current === galleryImages.length - 1 ? 0 : current + 1
    );
  };

  useEffect(() => {
    setSelectedImage(0);
    setIsViewerOpen(false);
  }, [slug]);

  useEffect(() => {
    if (!isViewerOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsViewerOpen(false);
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isViewerOpen, galleryImages.length]);

  // Loading state.
  if (loading) {
    return (
      <main className="property-state-page">
        <div className="property-state-content">
          <span className="property-state-label">
            ESTATELY COLLECTION
          </span>

          <div className="property-details-loader" />

          <h1>Loading Property</h1>

          <p>
            Please wait while we prepare the property details.
          </p>
        </div>
      </main>
    );
  }

  // Database/network error.
  if (loadError) {
    return (
      <main className="property-state-page">
        <div className="property-state-content">
          <span className="property-state-label">
            PROPERTY COLLECTION
          </span>

          <h1>Something Went Wrong</h1>

          <p>{loadError}</p>

          <button
            type="button"
            className="property-state-button"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  // Property doesn't exist or isn't published.
  if (!property) {
    return (
      <main className="property-state-page">
        <div className="property-state-content">
          <span className="property-state-label">
            404 — PROPERTY NOT FOUND
          </span>

          <h1>Property Not Found</h1>

          <p>
            The property you're looking for doesn't exist or may have been
            removed.
          </p>

          <Link to="/properties" className="property-state-button">
            <ArrowLeft size={17} />
            Explore Properties
          </Link>
        </div>
      </main>
    );
  }

  const privacyLevel =
    locationDetails?.privacy?.addressVisibility || "locality_only";

  const displayedAddress =
    privacyLevel === "public" && locationDetails?.privacy?.exactAddress
      ? locationDetails.privacy.exactAddress
      : locationDetails?.displayAddress || property.location;

  const mapIsVerified =
    locationDetails?.map?.status === "verified" &&
    typeof locationDetails?.map?.googleMapsUrl === "string" &&
    locationDetails.map.googleMapsUrl.startsWith("https://");

  const hasNearbyPlaces =
    locationDetails?.verification?.status === "verified" &&
    nearbyCategories.some(
      (category) =>
        Array.isArray(locationDetails?.nearbyPlaces?.[category.key]) &&
        locationDetails.nearbyPlaces[category.key].length > 0
    );

  const renderNearbyPlace = (place, index) => {
    if (typeof place === "string") {
      return (
        <div className="nearby-place-item" key={`${place}-${index}`}>
          <span className="nearby-place-name">{place}</span>
        </div>
      );
    }

    return (
      <div
        className="nearby-place-item"
        key={place.id || `${place.name}-${index}`}
      >
        <div>
          <span className="nearby-place-name">{place.name}</span>

          {place.distance && (
            <span className="nearby-place-distance">
              {place.distance}
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <main className="property-details-page">
      <div className="property-details-container">

        <Link to="/properties" className="property-back-link">
          <ArrowLeft size={17} />
          Back to Properties
        </Link>

        {/* PROPERTY HEADER */}
        <section className="property-details-header">
          <div className="property-details-heading">
            <span className="property-details-eyebrow">
              {property.badge || "ESTATELY COLLECTION"}
            </span>

            <h1>{property.title}</h1>

            <p className="property-details-location">
              <MapPin size={17} />
              {property.location}
            </p>
          </div>

          <div className="property-details-price">
            <span>Asking Price</span>
            <strong>{formatPrice(property.price)}</strong>
          </div>
        </section>

        {/* PROPERTY GALLERY */}
        <section className="property-gallery-section">
          <div className="property-gallery-main">
            <button
              type="button"
              className="property-gallery-main-button"
              onClick={() => setIsViewerOpen(true)}
              aria-label="Open property image gallery"
            >
              <img
                src={getResponsiveImageUrl(
                  galleryImages[selectedImage],
                  1400,
                  78
                )}
                srcSet={getResponsiveImageSrcSet(
                  galleryImages[selectedImage],
                  [600, 900, 1200, 1600],
                  78
                )}
                sizes="(max-width: 768px) 100vw, 75vw"
                alt={`${property.title} - image ${selectedImage + 1}`}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />

              <span className="gallery-expand-label">
                <Images size={16} />
                View Gallery
              </span>
            </button>
          </div>

          <div className="property-gallery-thumbnails">
            {galleryImages.slice(0, 4).map((image, index) => (
              <button
                type="button"
                key={image}
                className={`property-gallery-thumbnail ${
                  selectedImage === index ? "active" : ""
                }`}
                onClick={() => setSelectedImage(index)}
                aria-label={`View image ${index + 1}`}
              >
                <img
                  src={getResponsiveImageUrl(image, 350, 70)}
                  srcSet={getResponsiveImageSrcSet(
                    image,
                    [180, 260, 350],
                    70
                  )}
                  sizes="(max-width: 600px) 25vw, 180px"
                  alt={`${property.title} thumbnail ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                />

                {index === 3 && galleryImages.length > 4 && (
                  <span className="gallery-more-overlay">
                    +{galleryImages.length - 4}
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* PROPERTY OVERVIEW */}
        <div className="property-details-layout">
          <div className="property-details-main">

            <section className="property-overview-section">
              <div className="property-section-heading">
                <span className="property-section-eyebrow">
                  THE PROPERTY
                </span>
                <h2>Property Overview</h2>
              </div>

              <div className="property-specifications">
                <div className="property-specification">
                  <BedDouble size={21} />
                  <div>
                    <strong>{property.bedrooms}</strong>
                    <span>Bedrooms</span>
                  </div>
                </div>

                <div className="property-specification">
                  <Bath size={21} />
                  <div>
                    <strong>{property.bathrooms}</strong>
                    <span>Bathrooms</span>
                  </div>
                </div>

                <div className="property-specification">
                  <Maximize size={21} />
                  <div>
                    <strong>
                      {Number(property.areaSqFt || 0).toLocaleString("en-IN")}
                    </strong>
                    <span>Sq. Ft.</span>
                  </div>
                </div>
              </div>

              <div className="property-description">
                <h3>About This Property</h3>
                <p>{property.description}</p>
              </div>
            </section>

            {/* AMENITIES */}
            <section className="property-amenities-section">
              <div className="property-section-heading">
                <span className="property-section-eyebrow">
                  COMFORT & LIFESTYLE
                </span>
                <h2>Property Amenities</h2>
              </div>

              <div className="property-amenities-grid">
                {property.amenities?.map((amenity) => (
                  <div className="property-amenity" key={amenity}>
                    <span className="amenity-check">
                      <Check size={15} />
                    </span>
                    {amenity}
                  </div>
                ))}
              </div>
            </section>

            {/* LOCATION INFORMATION */}
            <section className="property-location-section">
              <div className="property-section-heading">
                <span className="property-section-eyebrow">
                  THE NEIGHBOURHOOD
                </span>
                <h2>Location & Neighbourhood</h2>
              </div>

              <div className="property-location-card">
                <div className="property-location-icon">
                  <MapPin size={23} />
                </div>

                <div className="property-location-information">
                  <h3>
                    {locationDetails?.locality || property.location}
                  </h3>

                  <p>{locationDetails?.city || property.city}</p>

                  <span className="property-location-address">
                    {displayedAddress}
                  </span>

                  {locationDetails?.description && (
                    <p className="property-location-description">
                      {locationDetails.description}
                    </p>
                  )}

                  {privacyLevel !== "public" && (
                    <span className="property-privacy-note">
                      Exact property address is shared privately.
                    </span>
                  )}
                </div>
              </div>

              {mapIsVerified && (
                <div className="property-map-card">
                  <div className="property-map-heading">
                    <div>
                      <span className="property-section-eyebrow">
                        EXPLORE THE AREA
                      </span>
                      <h3>Property Location</h3>
                    </div>
                    <Map size={21} />
                  </div>

                  <a
                    href={locationDetails.map.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="property-map-link"
                  >
                    View Location on Google Maps
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              )}

              {!mapIsVerified && (
                <div className="property-map-unavailable">
                  <Map size={20} />
                  <div>
                    <strong>Map location coming soon</strong>
                    <p>
                      Verified map information will be added when available.
                    </p>
                  </div>
                </div>
              )}

              {hasNearbyPlaces && (
                <div className="property-nearby-section">
                  <div className="property-section-heading">
                    <span className="property-section-eyebrow">
                      LOCAL CONVENIENCES
                    </span>
                    <h3>What's Nearby</h3>
                  </div>

                  <div className="property-nearby-grid">
                    {nearbyCategories.map((category) => {
                      const places =
                        locationDetails.nearbyPlaces[category.key];

                      if (!Array.isArray(places) || places.length === 0) {
                        return null;
                      }

                      const CategoryIcon = category.icon;

                      return (
                        <div
                          className="property-nearby-card"
                          key={category.key}
                        >
                          <div className="nearby-card-heading">
                            <CategoryIcon size={19} />
                            <h4>{category.title}</h4>
                          </div>

                          <div className="nearby-place-list">
                            {places.map(renderNearbyPlace)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* ENQUIRY CARD */}
          <aside className="property-enquiry-card">
            <span className="property-section-eyebrow">
              INTERESTED IN THIS PROPERTY?
            </span>

            <h2>Make It Yours.</h2>

            <p>
              Connect with our team to learn more about this property and
              arrange a viewing.
            </p>

            <Link
              to={`/contact?property=${encodeURIComponent(property.slug)}`}
              className="property-enquiry-button"
            >
              Enquire Now
              <ArrowUpRight size={17} />
            </Link>

            <div className="property-enquiry-divider" />

            <div className="property-enquiry-detail">
              <span>Property Reference</span>
              <strong>EST-{String(property.id).padStart(4, "0")}</strong>
            </div>

            <div className="property-enquiry-detail">
              <span>Property Type</span>
              <strong>{property.propertyType}</strong>
            </div>

            <div className="property-enquiry-detail">
              <span>Location</span>
              <strong>{property.city}</strong>
            </div>
          </aside>
        </div>
      </div>

      {/* FULL-SCREEN IMAGE VIEWER */}
      {isViewerOpen && galleryImages.length > 0 && (
        <div
          className="property-image-viewer"
          role="dialog"
          aria-modal="true"
          aria-label="Property image gallery"
          onClick={() => setIsViewerOpen(false)}
        >
          <button
            type="button"
            className="viewer-close-button"
            onClick={() => setIsViewerOpen(false)}
            aria-label="Close gallery"
          >
            <X size={25} />
          </button>

          <span className="viewer-image-counter">
            {selectedImage + 1} / {galleryImages.length}
          </span>

          <button
            type="button"
            className="viewer-navigation viewer-previous"
            onClick={(event) => {
              event.stopPropagation();
              previousImage();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={29} />
          </button>

          <img
            src={getResponsiveImageUrl(
              galleryImages[selectedImage],
              1800,
              82
            )}
            srcSet={getResponsiveImageSrcSet(
              galleryImages[selectedImage],
              [800, 1200, 1600, 2000],
              82
            )}
            sizes="100vw"
            alt={`${property.title} - image ${selectedImage + 1}`}
            className="viewer-main-image"
            loading="eager"
            decoding="async"
            onClick={(event) => event.stopPropagation()}
          />

          <button
            type="button"
            className="viewer-navigation viewer-next"
            onClick={(event) => {
              event.stopPropagation();
              nextImage();
            }}
            aria-label="Next image"
          >
            <ChevronRight size={29} />
          </button>
        </div>
      )}
    </main>
  );
}

export default PropertyDetails;
