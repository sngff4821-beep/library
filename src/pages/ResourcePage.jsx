
import { useEffect, useMemo, useState } from "react";
import { Plus, RefreshCw, Search, X } from "lucide-react";
import { motion } from "framer-motion";
import api from "../services/api";
import DataTable from "../components/DataTable";
import Loading from "../components/Loading";

const ignoredFields = [
    "id", "created_at", "updated_at", "deleted_at"
];

function getRows(response) {
    // Supports Laravel Resource collections and normal arrays
    const result = response.data?.data ?? response.data;
    if (Array.isArray(result)) return result;
    if (Array.isArray(result?.data)) return result.data;
    return result ? [result] : [];
}

export default function ResourcePage({ title, endpoint, canManage = true }) {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({});
    const [saving, setSaving] = useState(false);

    // Get records from Laravel API
    const fetchRecords = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await api.get(`/${endpoint}`);
            setRecords(getRows(response));
        } catch (err) {
            setError(
                err.response?.data?.message ||
                `Cannot load ${title}. Check your API and permissions.`
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRecords();
    }, [endpoint]);

    // Use actual fields returned by Laravel
    const fields = useMemo(() => {
        const first = records[0];

        if (!first || typeof first !== "object") return [];

        return Object.keys(first).filter(
            key => !ignoredFields.includes(key) &&
            typeof first[key] !== "object"
        );
    }, [records]);

    const columns = useMemo(() => {
        if (!records.length) return [];
        return Object.keys(records[0]).filter(
            key => !ignoredFields.includes(key)
        );
    }, [records]);

    const filteredRecords = records.filter(record =>
        Object.values(record).some(value =>
            String(value ?? "").toLowerCase().includes(search.toLowerCase())
        )
    );

    const openCreate = () => {
        if (!fields.length) {
            setError("No records exist yet. Send me the model and migration so I can define the correct form fields.");
            return;
        }

        const emptyForm = {};
        fields.forEach(field => {
            emptyForm[field] = "";
        });

        setEditing(null);
        setForm(emptyForm);
    };

    const openEdit = (record) => {
        const editForm = {};

        fields.forEach(field => {
            editForm[field] = record[field] ?? "";
        });

        setEditing(record.id);
        setForm(editForm);
    };

    // Create or update
    const handleSave = async (event) => {
        event.preventDefault();
        setSaving(true);
        setError("");

        try {
            if (editing) {
                await api.put(`/${endpoint}/${editing}`, form);
            } else {
                await api.post(`/${endpoint}`, form);
            }

            setEditing(null);
            setForm({});
            await fetchRecords();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                JSON.stringify(err.response?.data?.errors || "Save failed")
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this record?")) {
            return;
        }

        try {
            await api.delete(`/${endpoint}/${id}`);
            await fetchRecords();
        } catch (err) {
            setError(err.response?.data?.message || "Delete failed");
        }
    };

    if (loading) return <Loading />;

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="page-heading">
                <div>
                    <span className="page-eyebrow">LIBRARY MANAGEMENT</span>
                    <h2>{title}</h2>
                    <p>Manage your {title.toLowerCase()} records.</p>
                </div>

                <div className="d-flex gap-2">
                    <button className="secondary-button" onClick={fetchRecords}>
                        <RefreshCw size={17} />
                    </button>

                    {canManage && (
                        <button className="primary-button" onClick={openCreate}>
                            <Plus size={18} /> Add New
                        </button>
                    )}
                </div>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                    <button className="btn-close float-end" onClick={() => setError("")} />
                </div>
            )}

            <div className="content-card">
                <div className="table-toolbar">
                    <h5>{title} List</h5>

                    <div className="search-box">
                        <Search size={17} />
                        <input
                            value={search}
                            onChange={event => setSearch(event.target.value)}
                            placeholder="Search records..."
                        />
                    </div>
                </div>

                {records.length > 0 ? (
                    <DataTable
                        columns={columns}
                        data={filteredRecords}
                        onEdit={canManage ? openEdit : undefined}
                        onDelete={canManage ? handleDelete : undefined}
                        canManage={canManage}
                    />
                ) : (
                    <div className="empty-state">
                        <h4>No records found</h4>
                        <p>Your API returned no records.</p>
                    </div>
                )}
            </div>

            {editing !== null || Object.keys(form).length > 0 ? (
                <div className="modal-backdrop-custom">
                    <div className="form-modal">
                        <div className="modal-heading">
                            <h4>{editing ? `Edit ${title}` : `Add ${title}`}</h4>
                            <button onClick={() => {
                                setEditing(null);
                                setForm({});
                            }}>
                                <X />
                            </button>
                        </div>

                        <form onSubmit={handleSave}>
                            {fields.map(field => (
                                <div className="mb-3" key={field}>
                                    <label className="form-label">
                                        {field.replaceAll("_", " ")}
                                    </label>

                                    <input
                                        className="form-control"
                                        value={form[field] ?? ""}
                                        onChange={event =>
                                            setForm({
                                                ...form,
                                                [field]: event.target.value
                                            })
                                        }
                                    />
                                </div>
                            ))}

                            <button
                                type="submit"
                                className="primary-button w-100"
                                disabled={saving}
                            >
                                {saving ? "Saving..." : "Save"}
                            </button>
                        </form>
                    </div>
                </div>
            ) : null}
        </motion.div>
    );
}
