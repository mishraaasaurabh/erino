import { useMemo, useRef, useState, useEffect } from "react";
import { AgGridReact } from "ag-grid-react";
import { api } from "../api/axios";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
ModuleRegistry.registerModules([AllCommunityModule]);

export default function LeadTable({ onEdit }) {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [pageState, setPageState] = useState({ page: 1, limit: 20, total: 0 });

  const columns = useMemo(
    () => [
      {
        headerName: "Name",
        valueGetter: (p) =>
          `${p.data?.first_name || ""} ${p.data?.last_name || ""}`,
      },
      { field: "email" },
      { field: "phone" },
      { field: "company" },
      { field: "city" },
      { field: "state" },
      { field: "source" },
      { field: "status" },
      { field: "score" },
      { field: "lead_value" },
      { field: "is_qualified" },
      { field: "last_activity_at" },
      {
        headerName: "Actions",
        cellRenderer: (p) => (
          <button
            onClick={() => onEdit(p.data)}
            className="px-3 py-1 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition"
          >
            Edit
          </button>
        ),
      },
    ],
    [onEdit]
  );

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      resizable: true,
      flex: 1,
      minWidth: 120,
    }),
    []
  );

  const fetchData = async (page = 1, limit = 20, filters = {}) => {
    const params = new URLSearchParams({ page, limit, ...filters });
    const { data } = await api.get(`/leads?${params.toString()}`);
    console.log("API Response:", data);

    setRowData(Array.isArray(data) ? data : data.data || []);
    setPageState({
      page: data.page || page,
      limit: data.limit || limit,
      total: data.total || (Array.isArray(data.data) ? data.data.length : 0),
    });
  };

  const [emailContains, setEmailContains] = useState("");
  const [statusIn, setStatusIn] = useState("");

  useEffect(() => {
    fetchData(1, pageState.limit);
  }, []); 

  const applyFilters = () => {
    const filters = {};
    if (emailContains) filters["email_contains"] = emailContains;
    if (statusIn) filters["status"] = statusIn;
    fetchData(1, pageState.limit, filters);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <input
          placeholder="Email contains"
          value={emailContains}
          onChange={(e) => setEmailContains(e.target.value)}
          className="px-3 py-2 border border-gray-600 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-gray-800 text-gray-100 placeholder-gray-400"
        />
        <input
          placeholder="Status in (new, won, ...)"
          value={statusIn}
          onChange={(e) => setStatusIn(e.target.value)}
          className="px-3 py-2 border border-gray-600 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-gray-800 text-gray-100 placeholder-gray-400"
        />
        <button
          onClick={applyFilters}
          className="px-4 py-2 font-medium text-white bg-indigo-600 rounded-lg shadow hover:bg-indigo-700 transition"
        >
          Apply Filters
        </button>
      </div>

      {/* Table */}
      <div
        className="ag-theme-quartz-dark rounded-lg shadow border border-gray-700"
        style={{ height: 400, width: 1000 }}
      >
        <AgGridReact
          rowData={rowData}
          columnDefs={columns}
          defaultColDef={defaultColDef}
        />
      </div>

      <div className="flex items-center gap-4 mt-4">
        <button
          disabled={pageState.page <= 1}
          onClick={() => fetchData(pageState.page - 1, pageState.limit)}
          className="px-3 py-1 text-sm border rounded-lg bg-gray-800 hover:bg-gray-700 disabled:opacity-50 text-gray-100 font-bold"
        >
          Prev
        </button>
        <span className="text-sm text-gray-300">
          Page <strong>{pageState.page}</strong> /{" "}
            {Math.max(1,  Math.ceil(pageState.total / pageState.limit))}
        </span>
        <button
          disabled={pageState.page >= Math.ceil(pageState.total / pageState.limit)}
          onClick={() => fetchData(pageState.page + 1, pageState.limit)}
          className  ="px-3 py-1 text-sm border rounded-lg bg-gray-800 hover:bg-gray-700 disabled:opacity-50 text-gray-100 font-bold"
        >
          Next
        </button>
        <select
          value={pageState.limit}
          onChange={(e) => fetchData(1, Number(e.target.value))}
          className="px-2 py-1 border rounded-lg text-sm bg-gray-800 text-gray-100 focus:ring-indigo-500 focus:border-indigo-500"
                  >
          {[10, 20, 50, 100].map((n) => (
            <option key={n} value={n}>
              {n} / page
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
