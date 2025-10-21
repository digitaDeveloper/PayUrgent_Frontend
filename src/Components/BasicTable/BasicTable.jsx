import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { FaArrowDown, FaArrowUp, FaFilter, FaRupeeSign } from "react-icons/fa";
import TextField from "@mui/material/TextField";
import { SiMicrosoftexcel } from "react-icons/si";
import { GrDocumentCsv } from "react-icons/gr";
import { Button, Popover } from "antd";
import { mkConfig, generateCsv, download } from "export-to-csv";
import { Workbook } from "exceljs";
import { saveAs } from "file-saver";
import { Edit } from "@mui/icons-material";

const BasicTable = ({
  data,
  columns,
  actions,
  isFilters = true,
  filter = [],
  isSeachable = true,
  isReport = false,
  ispagination = true,
  isShowSeq=false,
  report_id,
}) => {
  const [sorting, setSorting] = useState([]);
  const [columnFilter, setColumnFilter] = useState([]);
  const [globalFilterValue, setGlobalFilterValue] = useState("");
  const [columnVisibility, setColumnVisibility] = useState({});

  const handleColumnFilterChange = (accessor, value) => {
    setColumnFilter((prev) => {
      return prev.concat({
        id: accessor,
        value: value,
      });
    });
  };

  const csvConfig = mkConfig({
    fieldSeparator: ",",
    filename: "Report", // export file name (without .csv)
    decimalSeparator: ".",
    useKeysAsHeaders: true,
  });

  const exportExcel = (rows) => {
    const rowData = rows.map((row) => row.original);
    const csv = generateCsv(csvConfig)(rowData);
    download(csvConfig)(csv);
  };

  const extendedColumns = [...columns];
  if (actions && actions.length > 0) {
    extendedColumns.push({
      id: "actions",
      header: "Actions",
      cell: (row) => (
        <div>
          <Edit />
        </div>
      ),
    });
  }

  if(isShowSeq){
    extendedColumns.unshift({
      id: "S_No.",
      header: "S_No.",
      cell: (row) => (
        <div className="flex justify-center">
          {JSON.stringify(row.row.index + 1)}
        </div>
      ),
    });
  }



  const table = useReactTable({
    data,
    columns: extendedColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      columnVisibility,
      sorting: sorting,
      columnFilters: columnFilter,
      globalFilter: globalFilterValue,
    },
    onSortingChange: setSorting,
    onFilterChange: handleColumnFilterChange,
    onGlobalFilterChange: setGlobalFilterValue,
    columnResizeMode: "onChange",
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  const getUniqueValues = (accessorKey) => {
    if (!data || data.length === 0 || data?.message === "No Record Found") {
      return [];
    }

    return [
      ...new Set(
        data
          .map((row) => row[accessorKey])
          .filter(
            (value) => value !== null && value !== undefined && value !== ""
          )
      ),
    ];
  };

  function capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  let content = (
    <div
      className="border border-dark shadow rounded "
      style={{ width: "600px" }}
    >
      <div className="row p-2 m-0">
        <div className="col-12 mb-2">
          <label>
            <input
              type="checkbox"
              checked={table.getIsAllColumnsVisible()}
              onChange={table.getToggleAllColumnsVisibilityHandler()}
            />{" "}
            Toggle All
          </label>
        </div>
        {table.getAllLeafColumns().map((column) => (
          <div key={column.id} className="col-3 mb-2">
            <label>
              <input
                type="checkbox"
                checked={column.getIsVisible()}
                onChange={column.getToggleVisibilityHandler()}
              />{" "}
              {column.id}
            </label>
          </div>
        ))}
      </div>
    </div>
  );

  async function exportExcel2(table, filename, applyFilters = true) {
    const wb = new Workbook();
    const ws = wb.addWorksheet("Sheet 1");

    const lastHeaderGroup = table.getHeaderGroups().at(-1);
    if (!lastHeaderGroup) {
      console.error("No header groups found", table.getHeaderGroups());
      return;
    }

    ws.columns = lastHeaderGroup.headers
      .filter((h) => h.column.getIsVisible())
      .map((header) => {
        return {
          header: header.column.columnDef.header,
          key: header.id,
          width: 20,
        };
      });

    const exportRows = applyFilters
      ? table.getFilteredRowModel().rows
      : table.getCoreRowModel().rows;

    exportRows.forEach((row) => {
      const cells = row.getVisibleCells();
      const values = cells.map((cell) => cell.getValue() ?? "");
      ws.addRow(values);
    });

    ws.getRow(1).eachCell((cell) => {
      cell.font = { bold: true };
    });

    const buf = await wb.xlsx.writeBuffer();
    saveAs(new Blob([buf]), `${filename}.xlsx`);
  }

  const servicesTotal = useMemo(() => {
    debugger
    if (report_id === "2_16" && table.getFilteredRowModel().rows.length > 0) {
      return table.getFilteredRowModel().rows.reduce(
        (acc, row) => {
          const curr = row.original;
          acc.Money += curr?.Money || 0;
          acc.Recharge += curr?.Recharge || 0;
          acc.Apes += curr?.Apes || 0;
          acc.Settlement += curr?.Settlement || 0;
          acc.Upi += curr?.Upi || 0;
          acc.SubTotal += curr?.SubTotal || 0;
          return acc;
        },
        {
          Money: 0,
          Recharge: 0,
          Apes: 0,
          Settlement: 0,
          Upi: 0,
          SubTotal: 0,
        }
      );
    }
    return null; // Or an empty object if preferred
  }, [table.getFilteredRowModel().rows, report_id]);
  

  return (
    <>
    <div className="row mb-3">

    {servicesTotal && Object.entries(servicesTotal).map(([key, value]) => {
        return (
          <div className="col-sm-2">
            <div className="card widget-flat">
              <div className="card-body">
                <div className="float-end">
                  <i className="mdi mdi-account-multiple widget-icon"></i>
                </div>
                <h6 className="text-muted fw-normal mt-0" title="Number of Customers">
                  {key}
                </h6>
                <h6 className="mt-3 mb-3"> <FaRupeeSign /> {value.toFixed(2)}</h6>
              </div>
            </div>
          </div>
        );
      })}

      
                               
                              
</div>
    <div
      className="rounded border bg-white shadow-sm"
      style={{ fontFamily: "Poppins",height: "100%" }}
    >
      <div
        className="table-responsive"
        style={{ minHeight: "100%", width: "auto"}}
      >
        <div className="d-flex justify-content-between align-items-center">
          {isSeachable && (
            <div className="w-100">
              <div className="w-25 m-2">
                <TextField
                  size="small"
                  name="search"
                  label="Search"
                  onChange={(e) => setGlobalFilterValue(e.target.value)}
                />
              </div>
              <div className="d-flex gap-2 m-2">
                {isFilters &&
                  columns
                    .filter((col) => filter.includes(col.accessorKey))
                    .map((column) => (
                      <div key={column.accessorKey}>
                        {column.accessorKey === "status" ? (
                          <div className="d-flex gap-3">
                            <div key={"fnd"} className="form-check">
                              <input
                                type="radio"
                                className="form-check-input"
                                name="statusFilter"
                                id={`status-${"hfghgf"}`}
                                value={""}
                                onChange={(e) =>
                                  handleColumnFilterChange(
                                    column.accessorKey,
                                    ""
                                  )
                                }
                              />
                              <label
                                className="form-check-label"
                                htmlFor={`status-${"fdf"}`}
                              >
                                All
                              </label>
                            </div>
                            {getUniqueValues(column.accessorKey).map(
                              (value, index) => (
                                <div key={index} className="form-check">
                                  <input
                                    type="radio"
                                    className="form-check-input"
                                    name="statusFilter"
                                    id={`status-${index}`}
                                    value={value}
                                    onChange={(e) =>
                                      handleColumnFilterChange(
                                        column.accessorKey,
                                        e.target.value
                                      )
                                    }
                                  />
                                  <label
                                    className={`form-check-label ${
                                      value === "Success"
                                        ? "text-success"
                                        : value === "Failed"
                                        ? "text-danger"
                                        : value === "Pending"
                                        ? "text-warning"
                                        : "text-primary"
                                    }`}
                                    htmlFor={`status-${index}`}
                                  >
                                    {value}
                                  </label>
                                </div>
                              )
                            )}
                          </div>
                        ) : (
                          ""
                        )}
                      </div>
                    ))}
              </div>
            </div>
          )}
          <div className="d-flex gap-2">
            {isFilters &&
              columns
                .filter((col) => filter.includes(col.accessorKey))
                .map((column) => (
                  <div key={column.accessorKey} className="mb-2">
                    {column.accessorKey === "status" ? (
                      ""
                    ) : (
                      <select
                        onChange={(e) =>
                          handleColumnFilterChange(
                            column.accessorKey,
                            e.target.value
                          )
                        }
                        className="form-select"
                      >
                        <option selected value="">
                          Select{" "}
                          {capitalizeFirstLetter(
                            column.accessorKey.replace(/([A-Z])/g, " $1").trim()
                          )}
                        </option>
                        {getUniqueValues(column.accessorKey).map(
                          (value, index) => (
                            <option key={index} value={value}>
                              {value}
                            </option>
                          )
                        )}
                      </select>
                    )}
                  </div>
                ))}
          </div>
          {data.length > 0 && isReport && (
            <div className="d-flex justify-end gap-3 mr-3">
              <div
                className="d-flex align-items-center justify-content-center rounded cursor-pointer"
                style={{
                  backgroundColor: "green",
                  width: "40px",
                  height: "40px",
                }}
              >
                <SiMicrosoftexcel
                  fontSize={25}
                  color="white"
                  onClick={() => exportExcel2(table, "report")}
                />
              </div>
              <div
                className="d-flex align-items-center justify-content-center rounded cursor-pointer"
                style={{
                  backgroundColor: "#f77e17",
                  width: "40px",
                  height: "40px",
                }}
                onClick={() => exportExcel(table.getFilteredRowModel().rows)}
              >
                <GrDocumentCsv fontSize={25} color="white" />
              </div>
              <div
                className="d-flex align-items-center justify-content-center rounded cursor-pointer"
                style={{
                  backgroundColor: "#1E40AF",
                  width: "40px",
                  height: "40px",
                }}
              >
                <Popover
                  placement="leftBottom"
                  title={"Choose which columns you want to display by default"}
                  content={content}
                >
                  <FaFilter fontSize={25} color="white" />
                </Popover>
              </div>
            </div>
          )}
        </div>
        <table className="table mt-2">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="bg-light text-center">
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    style={{
                      minWidth: header.getSize(),
                     
                      padding: "10px 20px",
                      whiteSpace: "nowrap",
                    }}
                    className="py-2 px-4 font-large"
                  >
                    <div className="d-flex align-items-center justify-content-center gap-2">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {
                        { asc: <FaArrowUp />, desc: <FaArrowDown /> }[
                          header.column.getIsSorted() ?? null
                        ]
                      }
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => {
                  return (
                    <td
                      key={cell.id}
                      style={{
                        minWidth: cell.column.getSize(),
                        fontSize: "0.75rem",
                        verticalAlign: "middle",
                        fontFamily: "Poppins",
                        textAlign: 'center'
                      }}
                      className={`py-1.5 px-4`}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        {data.length > 8 && ispagination ? (
          <div className="d-flex justify-content-end gap-2">
            <Button className="button" onClick={() => table.setPageIndex(0)}>
              First page
            </Button>
            <Button
              className=""
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.previousPage()}
            >
              Previous page
            </Button>
            <Button
              className=""
              disabled={!table.getCanNextPage()}
              onClick={() => table.nextPage()}
            >
              Next page
            </Button>
            <Button
              className=""
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            >
              Last page
            </Button>
          </div>
        ) : (
         isReport && <div className="d-flex justify-content-end">
            <Button className="" onClick={() => console.log("ok")}>
              Goto Report
            </Button>
          </div>
        )}
      </div>
    </div>
    </>
  );
};

export default BasicTable;
