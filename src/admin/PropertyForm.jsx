
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ImagePlus,
  Save,
  X,
  Upload,
  Trash2,
  Star,
} from "lucide-react";
import "./PropertyForm.css";

const MAX_IMAGE_SIZE = 20 * 1024 * 1024;

const createInitialForm = (property) => ({
  title: property?.title ?? "",
  location: property?.location ?? "",
  city: property?.city ?? "",
  propertyType: property?.propertyType ?? "Apartment",
  price: property?.price ?? "",
  bedrooms: property?.bedrooms ?? 0,
  bathrooms: property?.bathrooms ?? 0,
  areaSqFt: property?.areaSqFt ?? "",
  description: property?.description ?? "",
  amenities: property?.amenities?.join("\n") ?? "",
  featured: property?.featured ?? false,
  badge: property?.badge ?? "",
  published: property?.published ?? false,
});

const generateSlug = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function PropertyForm({ initialData = null, onSubmit, onCancel }) {
  const mainInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  const [form, setForm] = useState(() => createInitialForm(initialData));
  const [mainImage, setMainImage] = useState(
    initialData?.image
      ? { url: initialData.image, file: null, existing: true }
      : null
  );

  const [galleryImages, setGalleryImages] = useState(
    (initialData?.gallery ?? []).map((url, index) => ({
      id: `existing-${index}`,
      url,
      file: null,
      existing: true,
    }))
  );

  const [errors, setErrors] = useState({});
  const [imageError, setImageError] = useState("");

  const isEditing = Boolean(initialData);

  useEffect(() => {
    return () => {
      if (mainImage?.url && !mainImage.existing) {
        URL.revokeObjectURL(mainImage.url);
      }

      galleryImages.forEach((image) => {
        if (image.url && !image.existing) {
          URL.revokeObjectURL(image.url);
        }
      });
    };
    // Object URLs are owned by this form instance.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const validateImage = (file) => {
    if (!file.type.startsWith("image/")) {
      return "Please select a valid image file.";
    }

    if (file.size > MAX_IMAGE_SIZE) {
      return `${file.name} exceeds the 20 MB image limit.`;
    }

    return "";
  };

  const handleMainImageChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    const validationError = validateImage(file);

    if (validationError) {
      setImageError(validationError);
      return;
    }

    if (mainImage && !mainImage.existing) {
      URL.revokeObjectURL(mainImage.url);
    }

    setMainImage({
      url: URL.createObjectURL(file),
      file,
      existing: false,
    });

    setImageError("");
    setErrors((current) => ({ ...current, image: "" }));
  };

  const handleGalleryChange = (event) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";

    if (!files.length) return;

    const validImages = [];
    const rejectedImages = [];

    files.forEach((file) => {
      const validationError = validateImage(file);

      if (validationError) {
        rejectedImages.push(validationError);
      } else {
        validImages.push({
          id: `${file.name}-${file.lastModified}-${Math.random()}`,
          url: URL.createObjectURL(file),
          file,
          existing: false,
        });
      }
    });

    if (validImages.length) {
      setGalleryImages((current) => [...current, ...validImages]);
    }

    setImageError(
      rejectedImages.length
        ? rejectedImages.join(" ")
        : ""
    );
  };

  const removeMainImage = () => {
    if (mainImage && !mainImage.existing) {
      URL.revokeObjectURL(mainImage.url);
    }

    setMainImage(null);
  };

  const removeGalleryImage = (imageId) => {
    setGalleryImages((current) => {
      const imageToRemove = current.find((image) => image.id === imageId);

      if (imageToRemove && !imageToRemove.existing) {
        URL.revokeObjectURL(imageToRemove.url);
      }

      return current.filter((image) => image.id !== imageId);
    });
  };

  const makeMainImage = (image) => {
    if (mainImage && !mainImage.existing) {
      URL.revokeObjectURL(mainImage.url);
    }

    setMainImage(image);
    setGalleryImages((current) =>
      current.filter((item) => item.id !== image.id)
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!form.title.trim()) {
      nextErrors.title = "Property title is required.";
    }

    if (!form.location.trim()) {
      nextErrors.location = "Location is required.";
    }

    if (!form.city.trim()) {
      nextErrors.city = "City is required.";
    }

    if (!form.price || Number(form.price) <= 0) {
      nextErrors.price = "Enter a valid property price.";
    }

    if (!form.areaSqFt || Number(form.areaSqFt) <= 0) {
      nextErrors.areaSqFt = "Enter a valid property area.";
    }

    if (!mainImage) {
      nextErrors.image = "Please upload a main property image.";
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const title = form.title.trim();
    const location = form.location.trim();
    const city = form.city.trim();

    const propertyData = {
      ...(initialData ?? {}),
      id: initialData?.id,
      slug: generateSlug(title),
      title,
      location,
      city,
      propertyType: form.propertyType,
      price: Number(form.price),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      areaSqFt: Number(form.areaSqFt),
      image: mainImage.url,
      gallery: galleryImages.map((image) => image.url),
      featured: form.featured,
      badge: form.badge.trim(),
      description: form.description.trim(),
      amenities: form.amenities
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),

      // Temporary file references for the future storage integration.
      imageFile: mainImage.file,
      galleryFiles: galleryImages
        .filter((image) => image.file)
        .map((image) => image.file),

      locationDetails: {
        ...(initialData?.locationDetails ?? {}),
        locality: location.split(",")[0].trim(),
        city,
        displayAddress: location,
        description:
          initialData?.locationDetails?.description ?? null,
        privacy: initialData?.locationDetails?.privacy ?? {
          addressVisibility: "locality_only",
          exactAddress: null,
        },
        map: initialData?.locationDetails?.map ?? {
          status: "not_verified",
          latitude: null,
          longitude: null,
          googleMapsUrl: null,
        },
        nearbyPlaces: initialData?.locationDetails?.nearbyPlaces ?? {
          metroStations: [],
          schools: [],
          hospitals: [],
          shoppingAreas: [],
        },
        verification: initialData?.locationDetails?.verification ?? {
          status: "pending",
          verifiedAt: null,
          source: null,
        },
      },

      published: form.published,
      createdAt:
        initialData?.createdAt ??
        new Date().toISOString().slice(0, 10),
      verificationStatus:
        initialData?.verificationStatus ?? "pending",
    };

    onSubmit?.(propertyData);
  };

  return (
    <form className="property-form" onSubmit={handleSubmit}>
      <div className="property-form-heading">
        <button
          type="button"
          className="property-form-back"
          onClick={onCancel}
        >
          <ArrowLeft size={16} />
          Back to inventory
        </button>

        <span className="admin-eyebrow">
          PROPERTY MANAGEMENT / {isEditing ? "EDIT LISTING" : "NEW LISTING"}
        </span>

        <h1>{isEditing ? "Edit Property" : "Add New Property"}</h1>

        <p>
          {isEditing
            ? "Update the property details below."
            : "Enter the details to create a new property listing."}
        </p>
      </div>

      <section className="property-form-panel">
        <div className="property-form-section-heading">
          <span>01</span>
          <div>
            <h2>Basic Information</h2>
            <p>Give your property a name and define its location.</p>
          </div>
        </div>

        <div className="property-form-grid">
          <div className="property-form-field property-form-full">
            <label htmlFor="property-title">Property Title *</label>
            <input
              id="property-title"
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              placeholder="e.g. The Grand Residence"
              maxLength={120}
              required
            />
            {errors.title && <small>{errors.title}</small>}
          </div>

          <div className="property-form-field">
            <label htmlFor="property-type">Property Type *</label>
            <select
              id="property-type"
              value={form.propertyType}
              onChange={(event) =>
                updateField("propertyType", event.target.value)
              }
            >
              <option>Apartment</option>
              <option>Villa</option>
              <option>Builder Floor</option>
              <option>Penthouse</option>
              <option>Independent House</option>
              <option>Plot</option>
              <option>Commercial</option>
            </select>
          </div>

          <div className="property-form-field">
            <label htmlFor="property-city">City *</label>
            <input
              id="property-city"
              value={form.city}
              onChange={(event) => updateField("city", event.target.value)}
              placeholder="e.g. Gurugram"
              required
            />
            {errors.city && <small>{errors.city}</small>}
          </div>

          <div className="property-form-field property-form-full">
            <label htmlFor="property-location">Display Location *</label>
            <input
              id="property-location"
              value={form.location}
              onChange={(event) =>
                updateField("location", event.target.value)
              }
              placeholder="e.g. Golf Course Road, Gurugram"
              required
            />
            {errors.location && <small>{errors.location}</small>}
          </div>
        </div>
      </section>

      <section className="property-form-panel">
        <div className="property-form-section-heading">
          <span>02</span>
          <div>
            <h2>Property Specifications</h2>
            <p>Set the pricing and key property measurements.</p>
          </div>
        </div>

        <div className="property-form-grid">
          <div className="property-form-field">
            <label htmlFor="property-price">Price (INR) *</label>
            <input
              id="property-price"
              type="number"
              min="1"
              value={form.price}
              onChange={(event) => updateField("price", event.target.value)}
              placeholder="e.g. 85000000"
              required
            />
            {errors.price && <small>{errors.price}</small>}
          </div>

          <div className="property-form-field">
            <label htmlFor="property-area">Area (sq. ft.) *</label>
            <input
              id="property-area"
              type="number"
              min="1"
              value={form.areaSqFt}
              onChange={(event) => updateField("areaSqFt", event.target.value)}
              placeholder="e.g. 5200"
              required
            />
            {errors.areaSqFt && <small>{errors.areaSqFt}</small>}
          </div>

          <div className="property-form-field">
            <label htmlFor="property-bedrooms">Bedrooms</label>
            <input
              id="property-bedrooms"
              type="number"
              min="0"
              value={form.bedrooms}
              onChange={(event) => updateField("bedrooms", event.target.value)}
            />
          </div>

          <div className="property-form-field">
            <label htmlFor="property-bathrooms">Bathrooms</label>
            <input
              id="property-bathrooms"
              type="number"
              min="0"
              value={form.bathrooms}
              onChange={(event) => updateField("bathrooms", event.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="property-form-panel">
        <div className="property-form-section-heading">
          <span>03</span>
          <div>
            <h2>Property Images</h2>
            <p>
              Upload a cover image and multiple gallery images from your device.
            </p>
          </div>
        </div>

        <div className="property-form-upload-block">
          <div className="property-form-upload-heading">
            <div>
              <h3>Main Property Image *</h3>
              <p>Choose the image displayed on property cards.</p>
            </div>
            <span>MAX 20 MB</span>
          </div>

          {mainImage ? (
            <div className="property-main-image-preview">
              <img src={mainImage.url} alt="Main property preview" />

              <div className="property-main-image-overlay">
                <span>
                  <Star size={14} fill="currentColor" />
                  Main Image
                </span>

                <button
                  type="button"
                  onClick={removeMainImage}
                  aria-label="Remove main image"
                >
                  <Trash2 size={15} />
                  Remove
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              className="property-image-dropzone"
              onClick={() => mainInputRef.current?.click()}
            >
              <span className="property-upload-icon">
                <ImagePlus size={25} />
              </span>
              <strong>Choose Main Image</strong>
              <span>Browse your device gallery</span>
              <small>JPG, PNG, WEBP · Maximum 20 MB</small>
            </button>
          )}

          <input
            ref={mainInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleMainImageChange}
          />

          {mainImage && (
            <button
              type="button"
              className="property-replace-image"
              onClick={() => mainInputRef.current?.click()}
            >
              <Upload size={14} />
              Replace Main Image
            </button>
          )}

          {errors.image && <small className="property-image-error">{errors.image}</small>}
        </div>

        <div className="property-form-upload-block property-gallery-block">
          <div className="property-form-upload-heading">
            <div>
              <h3>Property Gallery</h3>
              <p>Upload additional images to showcase the property.</p>
            </div>
            <span>MAX 20 MB EACH</span>
          </div>

          <button
            type="button"
            className="property-gallery-dropzone"
            onClick={() => galleryInputRef.current?.click()}
          >
            <Upload size={21} />
            <strong>Add Gallery Images</strong>
            <span>Select multiple images from your device</span>
            <small>Each image can be up to 20 MB</small>
          </button>

          <input
            ref={galleryInputRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={handleGalleryChange}
          />

          {galleryImages.length > 0 && (
            <div className="property-gallery-grid">
              {galleryImages.map((image, index) => (
                <div className="property-gallery-item" key={image.id}>
                  <img src={image.url} alt={`Property gallery ${index + 1}`} />

                  <span className="property-gallery-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <button
                    type="button"
                    className="property-gallery-remove"
                    onClick={() => removeGalleryImage(image.id)}
                    aria-label={`Remove gallery image ${index + 1}`}
                  >
                    <X size={14} />
                  </button>

                  <button
                    type="button"
                    className="property-gallery-make-main"
                    onClick={() => makeMainImage(image)}
                  >
                    Set as Main
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="property-gallery-count">
            {galleryImages.length} gallery{" "}
            {galleryImages.length === 1 ? "image" : "images"} selected
          </div>
        </div>

        {imageError && (
          <div className="property-image-error property-image-error-box">
            {imageError}
          </div>
        )}
      </section>

      <section className="property-form-panel">
        <div className="property-form-section-heading">
          <span>04</span>
          <div>
            <h2>Description & Amenities</h2>
            <p>Tell visitors what makes this property special.</p>
          </div>
        </div>

        <div className="property-form-grid">
          <div className="property-form-field property-form-full">
            <label htmlFor="property-description">Description</label>
            <textarea
              id="property-description"
              rows={5}
              maxLength={2000}
              value={form.description}
              onChange={(event) =>
                updateField("description", event.target.value)
              }
              placeholder="Describe the property, its design and its features..."
            />
          </div>

          <div className="property-form-field property-form-full">
            <label htmlFor="property-amenities">
              Amenities <span>One amenity per line</span>
            </label>
            <textarea
              id="property-amenities"
              rows={4}
              value={form.amenities}
              onChange={(event) =>
                updateField("amenities", event.target.value)
              }
              placeholder={"Private Pool\nLandscaped Garden\nCovered Parking"}
            />
          </div>
        </div>
      </section>

      <section className="property-form-panel">
        <div className="property-form-section-heading">
          <span>05</span>
          <div>
            <h2>Listing Preferences</h2>
            <p>Control how this property is presented on the website.</p>
          </div>
        </div>

        <div className="property-form-grid">
          <div className="property-form-field property-form-full">
            <label htmlFor="property-badge">
              Listing Badge <span>Optional</span>
            </label>
            <input
              id="property-badge"
              value={form.badge}
              onChange={(event) => updateField("badge", event.target.value)}
              placeholder="e.g. FEATURED, EXCLUSIVE, NEW LISTING"
              maxLength={40}
            />
          </div>

          <label className="property-form-toggle">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(event) =>
                updateField("featured", event.target.checked)
              }
            />
            <span>
              <strong>Featured Property</strong>
              <small>Mark this listing as featured.</small>
            </span>
          </label>

          <label className="property-form-toggle">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(event) =>
                updateField("published", event.target.checked)
              }
            />
            <span>
              <strong>Publish Property</strong>
              <small>Mark this listing for public display.</small>
            </span>
          </label>
        </div>
      </section>

      <div className="property-form-actions">
        <button
          type="button"
          className="property-form-cancel"
          onClick={onCancel}
        >
          <X size={16} />
          Cancel
        </button>

        <button type="submit" className="property-form-save">
          <Save size={16} />
          {isEditing ? "Save Changes" : "Create Property"}
        </button>
      </div>
    </form>
  );
}

export default PropertyForm;
