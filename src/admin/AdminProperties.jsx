
import { useMemo, useState } from "react";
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

import initialProperties from "../data/properties";
import formatPrice from "../utils/formatPrice";
import PropertyForm from "./PropertyForm";
import "./AdminProperties.css";

function AdminProperties() {
  const [propertyList, setPropertyList] = useState(initialProperties);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);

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
    setShowForm(true);
  };

  const openEditForm = (property) => {
    setEditingProperty(property);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingProperty(null);
  };

  const handleSaveProperty = (propertyData) => {
    if (editingProperty) {
      setPropertyList((current) =>
        current.map((property) =>
          property.id === editingProperty.id
            ? {
                ...property,
                ...propertyData,
                id: property.id,
              }
            : property
        )
      );
    } else {
      setPropertyList((current) => {
        const nextId =
          Math.max(
            0,
            ...current.map((property) => Number(property.id) || 0)
          ) + 1;

        return [
          {
            ...propertyData,
            id: nextId,
          },
          ...current,
        ];
      });
    }

    closeForm();
  };

  const handleDeleteProperty = (property) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${property.title}"? This will remove it from the current admin inventory.`
    );

    if (!confirmed) return;

    setPropertyList((current) =>
      current.filter((item) => item.id !== property.id)
    );

    if (editingProperty?.id === property.id) {
      closeForm();
    }
  };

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
          <PropertyForm
            initialData={editingProperty}
            onSubmit={handleSaveProperty}
            onCancel={closeForm}
          />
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
          <span>SESSION-ONLY DATA · BACKEND NOT CONNECTED</span>
        </div>
      </section>
    </motion.div>
  );
}

export default AdminProperties;
