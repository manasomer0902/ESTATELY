
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Plus,
  Building2,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  SlidersHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";

import formatPrice from "../utils/formatPrice";
import PropertyForm from "./PropertyForm";
import {
  getProperties,
  savePropertyWithImages,
  deleteProperty,
  subscribeToProperties,
} from "../services/propertyService";
import {
  deletePropertyImages,
  getStoragePathFromUrl,
} from "../services/propertyImageService";
import "./AdminProperties.css";

function AdminProperties() {
  const [propertyList, setPropertyList] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load properties from Supabase.
  const loadProperties = async () => {
    try {
      setError("");
      const properties = await getProperties();
      setPropertyList(properties);
    } catch (err) {
      console.error("Failed to load properties:", err);
      setError(err.message || "Unable to load properties.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const refreshProperties = async () => {
      try {
        const properties = await getProperties();

        if (isMounted) {
          setPropertyList(properties);
          setError("");
        }
      } catch (err) {
        console.error("Failed to refresh properties:", err);

        if (isMounted) {
          setError(err.message || "Unable to refresh properties.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    refreshProperties();

    const unsubscribe = subscribeToProperties(() => {
      refreshProperties();
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const filteredProperties = useMemo(() => {
    const query = search.trim().toLowerCase();

    return propertyList.filter((property) => {
      const searchableValues = [
        property.title,
        property.location,
        property.city,
        property.propertyType,
      ];

      const matchesSearch =
        !query ||
        searchableValues
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(query));

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "published" && property.published === true) ||
        (statusFilter === "draft" && property.published !== true);

      return matchesSearch && matchesStatus;
    });
  }, [propertyList, search, statusFilter]);

  const publishedCount = propertyList.filter(
    (property) => property.published === true
  ).length;

  const draftCount = propertyList.length - publishedCount;

  const openAddForm = () => {
    setEditingProperty(null);
    setError("");
    setShowForm(true);
  };

  const openEditForm = (property) => {
    setEditingProperty(property);
    setError("");
    setShowForm(true);
  };

  const closeForm = () => {
    if (saving) return;

    setShowForm(false);
    setEditingProperty(null);
    setError("");
  };

  // Save a new property or update an existing one.
  const handleSaveProperty = async (propertyData) => {
    if (saving) return;

    try {
      setSaving(true);
      setError("");

      await savePropertyWithImages(
        propertyData,
        editingProperty
      );

      await loadProperties();

      window.dispatchEvent(new Event("estately:form-clean"));

      setShowForm(false);
      setEditingProperty(null);
    } catch (err) {
      console.error("Failed to save property:", err);
      setError(
        err.message || "Something went wrong while saving the property."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete a property and its stored images.
  const handleDeleteProperty = async (property) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${property.title}"?`
    );

    if (!confirmed) return;

    try {
      setError("");

      // Delete the database record first.
      await deleteProperty(property.id);

      // Then clean up images belonging to this property.
      const imageUrls = [
        ...(property.image ? [property.image] : []),
        ...(property.gallery || []),
      ];

      const imagePaths = imageUrls
        .map(getStoragePathFromUrl)
        .filter(Boolean);

      if (imagePaths.length) {
        try {
          await deletePropertyImages(imagePaths);
        } catch (cleanupError) {
          console.error("Property image cleanup failed:", cleanupError);
        }
      }

      setPropertyList((current) =>
        current.filter((item) => item.id !== property.id)
      );

      if (editingProperty?.id === property.id) {
        closeForm();
      }
    } catch (err) {
      console.error("Failed to delete property:", err);
      setError(err.message || "Unable to delete this property.");
    }
  };

  if (loading) {
    return (
      <div className="admin-properties">
        <div className="admin-properties-empty">
          <h3>Loading property inventory...</h3>
          <p>Connecting to your property database.</p>
        </div>
      </div>
    );
  }

  if (showForm) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={editingProperty?.id ?? "new-property"}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {error && (
            <div role="alert" style={{ marginBottom: "18px", color: "#e6a1a1" }}>
              {error}
            </div>
          )}

          <PropertyForm
            initialData={editingProperty}
            onSubmit={handleSaveProperty}
            onCancel={closeForm}
          />

          {saving && (
            <p style={{ textAlign: "center", marginTop: "16px" }}>
              Saving property and uploading images...
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <motion.div
      className="admin-properties"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="admin-properties-heading">
        <div>
          <span className="admin-eyebrow">PROPERTY MANAGEMENT</span>
          <h1>Property Inventory</h1>
          <p>Manage your listings and keep your collection up to date.</p>
        </div>

        <button
          type="button"
          className="admin-add-property-button"
          onClick={openAddForm}
        >
          <Plus size={17} />
          Add Property
        </button>
      </div>

      {error && (
        <div role="alert" style={{ color: "#e6a1a1", marginBottom: "18px" }}>
          {error}
        </div>
      )}

      <div className="admin-property-stats">
        <article>
          <div className="admin-property-stat-icon">
            <Building2 size={19} />
          </div>
          <div>
            <span>Total Properties</span>
            <strong>{propertyList.length}</strong>
          </div>
        </article>

        <article>
          <div className="admin-property-stat-icon">
            <Building2 size={19} />
          </div>
          <div>
            <span>Published</span>
            <strong>{publishedCount}</strong>
          </div>
        </article>

        <article>
          <div className="admin-property-stat-icon">
            <SlidersHorizontal size={19} />
          </div>
          <div>
            <span>Draft / Unpublished</span>
            <strong>{draftCount}</strong>
          </div>
        </article>
      </div>

      <section className="admin-property-list-panel">
        <div className="admin-property-list-heading">
          <div>
            <span className="admin-eyebrow">YOUR COLLECTION</span>
            <h2>All Properties</h2>
          </div>

          <span className="admin-property-count">
            {filteredProperties.length} LISTINGS
          </span>
        </div>

        <div className="admin-property-toolbar">
          <div className="admin-property-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search by property, location or type..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search properties"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter properties by publication status"
            className="admin-property-status-filter"
          >
            <option value="all">All Properties</option>
            <option value="published">Published</option>
            <option value="draft">Unpublished</option>
          </select>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="admin-property-table-wrap">
            <table className="admin-property-table">
              <thead>
                <tr>
                  <th>PROPERTY</th>
                  <th>TYPE</th>
                  <th>PRICE</th>
                  <th>DETAILS</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredProperties.map((property, index) => (
                  <motion.tr
                    key={property.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: index * 0.035 }}
                    layout
                  >
                    <td>
                      <div className="admin-property-name-cell">
                        <img
                          src={property.image}
                          alt={property.title}
                          loading="lazy"
                        />

                        <div>
                          <strong>{property.title}</strong>
                          <span>
                            <MapPin size={12} />
                            {property.location}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="admin-property-type">
                        {property.propertyType}
                      </span>
                    </td>

                    <td>
                      <strong className="admin-property-price">
                        {formatPrice(property.price)}
                      </strong>
                    </td>

                    <td>
                      <div className="admin-property-details-cell">
                        <span>
                          <BedDouble size={14} />
                          {property.bedrooms}
                        </span>

                        <span>
                          <Bath size={14} />
                          {property.bathrooms}
                        </span>

                        <span>
                          <Maximize size={14} />
                          {Number(property.areaSqFt).toLocaleString("en-IN")} sq.ft.
                        </span>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`admin-property-status ${
                          property.published === true
                            ? "is-published"
                            : "is-draft"
                        }`}
                      >
                        <span />
                        {property.published === true
                          ? "Published"
                          : "Unpublished"}
                      </span>
                    </td>

                    <td>
                      <div className="admin-property-actions">
                        <button
                          type="button"
                          className="admin-property-edit-button"
                          onClick={() => openEditForm(property)}
                          aria-label={`Edit ${property.title}`}
                        >
                          <Pencil size={14} />
                          Edit
                        </button>

                        <button
                          type="button"
                          className="admin-property-delete-button"
                          onClick={() => handleDeleteProperty(property)}
                          aria-label={`Delete ${property.title}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="admin-properties-empty">
            <Search size={27} />
            <h3>No properties found</h3>
            <p>
              {propertyList.length === 0
                ? "Your inventory is empty. Add your first property to get started."
                : "Try another search term or change the publication filter."}
            </p>

            {propertyList.length === 0 && (
              <button
                type="button"
                className="admin-add-property-button"
                onClick={openAddForm}
              >
                <Plus size={16} />
                Add Your First Property
              </button>
            )}
          </div>
        )}

        <div className="admin-property-list-footer">
          <span>ESTATELY PROPERTY INVENTORY</span>
          <span>SUPABASE DATABASE · LIVE DATA</span>
        </div>
      </section>
    </motion.div>
  );
}

export default AdminProperties;
