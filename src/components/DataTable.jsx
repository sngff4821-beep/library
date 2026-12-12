
import { Pencil, Trash2 } from "lucide-react";

export default function DataTable({
    columns = [],
    data = [],
    onEdit,
    onDelete
}) {
    return (
        <div className="table-responsive">
            <table className="table custom-table align-middle">
                <thead>
                    <tr>
                        {columns.map(column => (
                            <th key={column}>{column.replaceAll("_", " ")}</th>
                        ))}
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length + 1} className="text-center py-5">
                                No records found
                            </td>
                        </tr>
                    ) : data.map((item, index) => (
                        <tr key={item.id ?? index}>
                            {columns.map(column => (
                                <td key={column}>
                                    {typeof item[column] === "object"
                                        ? JSON.stringify(item[column])
                                        : String(item[column] ?? "-")}
                                </td>
                            ))}

                            <td>
                                <button
                                    className="table-action edit"
                                    onClick={() => onEdit(item)}
                                    title="Edit"
                                >
                                    <Pencil size={16} />
                                </button>

                                <button
                                    className="table-action delete"
                                    onClick={() => onDelete(item.id)}
                                    title="Delete"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
