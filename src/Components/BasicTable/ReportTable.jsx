import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Button } from "reactstrap";
import { DatePicker, Tag } from "antd";
import { Autocomplete, TextField } from "@mui/material";
import dayjs from "dayjs";
import moment from "moment";
import Loader from "../Loader";
import BasicTable from "./BasicTable";
import { apiUrl } from "../../utils/constant";
import { jwtDecode } from "jwt-decode";
import ReportView from "../../Pages/adminDashboard/Drawer/ReportView";
import api from "../../service/axios/api";
import { FaRupeeSign } from "react-icons/fa";

const Reports = ({ entity, report_id }) => {
  const [reportData, setReportData] = useState([]);
  const [reportViweData, setReportView] = useState([]);
  const [open, setOpen] = useState(false);

  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const last30Days = () => {
    let startDate = dayjs().subtract(30, "day").startOf("day");
    if (report_id == "2_16") {
      startDate = dayjs().startOf("month");
    }
    const endDate = dayjs().endOf("day");
    const value = `createdDate between '${startDate.format(
      "YYYY-MM-DD HH:mm:ss"
    )}' and '${endDate.format("YYYY-MM-DD HH:mm:ss")}'`;
    return { startDate, endDate, value };
  };

  function formatDateString(dateString) {
    const date = new Date(dateString);

    // Convert UTC to IST by adding 5 hours and 30 minutes
    const utcOffset = 5 * 60 + 30; // IST is UTC + 5:30
    date.setMinutes(date.getMinutes() + utcOffset);

    // Format the date and time
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12; // Convert 24-hour to 12-hour format
    const formattedHours = String(hours).padStart(2, "0");

    const formattedDate = `${day}-${month}-${year}`;
    const formattedTime = `${formattedHours}:${minutes}:${seconds} ${ampm}`;

    return `${formattedDate} ${formattedTime}`;
  }

  // Get the last 30 days date range and initialize the state
  const { startDate, endDate, value: last30DaysDateRange } = last30Days();
  const [dateRange, setDateRange] = useState(last30DaysDateRange);
  const { RangePicker } = DatePicker;
  const token = localStorage.getItem("token");
  const decoded = jwtDecode(token);
  const rangePresets = [
    { label: "Yesterday", value: [dayjs().add(-1, "d"), dayjs()] },
    { label: "Last 7 Days", value: [dayjs().add(-7, "d"), dayjs()] },
    { label: "Last 14 Days", value: [dayjs().add(-14, "d"), dayjs()] },
    { label: "Last 30 Days", value: [dayjs().add(-30, "d"), dayjs()] },
    { label: "Last 90 Days", value: [dayjs().add(-90, "d"), dayjs()] },
  ];

  const showDrawer = () => {
    setOpen(true);
  };
  const onClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    // Fetch report data from the API
    const fetchReportData = async () => {
      setLoading(true);

      try {
        const response = await api.post(apiUrl + "/report/dynamicReport", {
          report_id: report_id,
          Entity: entity,
        });

        setReportData(response.data);
      } catch (error) {
        console.error("Error fetching report data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReportData();
  }, [entity, report_id]);

  const handleFilterChange = (filterName, filterValue, drop) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      [`dropdown[${drop}]`]: `${filterName} = '${filterValue}'`,
    }));
  };

  const handleDateRange = (DateModel, startDate, endDate) => {
    endDate.$d.setHours(24);
    const value = `${DateModel} between '${moment(startDate.$d).format(
      "YYYY-MM-DD HH:mm:ss"
    )}' and '${moment(endDate.$d).format("YYYY-MM-DD HH:mm:ss")}'`;
    setDateRange(value);
  };

  const handleLast30DaysDateRange = () => {
    // Get the date 30 days ago from today
    const startDate = moment().subtract(30, "days").startOf("day");

    // Get the current date and time
    const endDate = moment().endOf("day");

    const value = `createdDate between '${startDate.format(
      "YYYY-MM-DD HH:mm:ss"
    )}' and '${endDate.format("YYYY-MM-DD HH:mm:ss")}'`;

    return value;
  };

  useEffect(() => {
    const handleGetReportData = async () => {
      const token = localStorage.getItem("token");
      const decoded = jwtDecode(token);

      try {
        const response = await api.post(apiUrl + "/report/getReportData", {
          report_id: report_id,
          Entity: entity,
          filters: { ...filters, limits: 5 },
          dateRange: handleLast30DaysDateRange(),
          userFilter:
            report_id == "2_16"
              ? `"${decoded.userId}"`
              : `userId = "${decoded.userId}"`,
          limits: 5,
        });
        setTableData(response.data);
      } catch (error) {
        console.error("Error fetching report data:", error);
      } finally {
        setLoading(false);
      }
    };
    handleGetReportData();
  }, [reportData]);
  const handleGetReportData = async () => {
    try {
      const response = await api.post(apiUrl + "/report/getReportData", {
        report_id: report_id,
        Entity: entity,
        filters: filters,
        dateRange: dateRange,
        userFilter:
          report_id == "2_16"
            ? `"${decoded.userId}"`
            : `userId = "${decoded.userId}"`,
      });
      setTableData(response.data);
    } catch (error) {
      console.error("Error fetching report data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const columns =
    reportData?.Report?.DisplayColumns.map((col) => {
      let columnConfig = {
        header: col.name,
        accessorKey: col.prop,
        size: 80,
      };
      if (col.prop === "status") {
        columnConfig.cell = (info) => (
          <div
            style={{
              textAlign: "center",
            }}
          >
            <span
              onClick={() => {
                setReportView(info.row.original);
                showDrawer();
              }}
              className={`${
                info.getValue() === "Success"
                  ? "text-success"
                  : info.getValue() === "Failed"
                  ? "text-danger"
                  : info.getValue() === "Pending"
                  ? "text-warning"
                  : "text-primary"
              }`}
            >
              <div>
                <Tag
                  color={
                    info.getValue() === "Success"
                      ? "#87d068"
                      : info.getValue() === "Failed"
                      ? "#f50"
                      : info.getValue() === "Pending"
                      ? "#F29339"
                      : "blue"
                  }
                >
                  {info.getValue()}
                </Tag>
              </div>
            </span>
          </div>
        );
      }

      if (col.prop == "TraxId") {
        columnConfig.size = 180;
      }

      if (col.prop == "reciver") {
        columnConfig.size = 180;
        columnConfig.cell = (row) => (
          <div>
            {row.row.original.response &&
              JSON.parse(row.row.original.response)?.data?.beneficiaryName}
            <br />

            {row.row.original.response &&
              JSON.parse(row.row.original.response)?.data?.beneficiaryAccount}
            <br />
            {row.row.original.response &&
              JSON.parse(row.row.original.response)?.data?.beneficiaryIfsc}
            <br />
          </div>
        );
      }

      if (col.prop == "tranxDesc") {
        columnConfig.size = 150;
        columnConfig.cell = (info) => (
          <div
            style={{
              textAlign: "center",
            }}
          >
            {info.getValue()}
          </div>
        );
      }

      return columnConfig;
    }) || [];

  if (!reportData) {
    return <Loader />;
  }

  const filterableColumns = reportData?.Report?.DropDowns || [];
  const filterableDisplayColumns =
    reportData?.Report?.DropDownDisplayName || [];
  const DateModel = reportData?.Report?.DateModel || [];
  const dropdownValues = reportData?.DropDowns ? reportData?.DropDowns[0] : [];

  const onChangeMonth = (dateModel, selectedDate) => {
    debugger;
    const startOfMonth = moment(selectedDate.$d)
      .startOf("month")
      .format("YYYY-MM-DD HH:mm:ss");
    const endOfMonth = moment(selectedDate.$d)
      .endOf("month")
      .format("YYYY-MM-DD HH:mm:ss");

    const value = `${dateModel} between '${startOfMonth}' and '${endOfMonth}'`;
    console.log(value);
    setDateRange(value);
  };

  const servicesTotal =
    report_id == "2_16" &&
    tableData.length > 0 &&
    tableData.reduce(
      (acc, curr) => {
        acc.Money += curr?.Money;
        acc.Recharge += curr?.Recharge;
        acc.Apes += curr?.Apes;
        acc.Settlement += curr?.Settlement;
        acc.Upi += curr?.upi;
        acc.SubTotal += curr?.SubTotal;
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

  return (
    <Container fluid className="p-0">
      <div className="align-items-center mb-3">
        {
          <Col>
            <Row className="m-0">
              {filterableColumns.map((filterName, index) => (
                <Col key={filterName} className="mb-2">
                  <Autocomplete
                    value={filters[filterName]}
                    getOptionLabel={(option) => {
                      return option.showvalue;
                    }}
                    onChange={(event, newValue) =>
                      handleFilterChange(filterName, newValue.value, index)
                    }
                    id="controllable-states-demo"
                    options={[...dropdownValues[index]]}
                    size="small"
                    sx={{
                      "& .MuiInputBase-root": {
                        height: 40,
                      },
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        sx={{
                          "& .root-MuiOutlinedInput-root": {
                            fontSize: "0.8rem",
                          },
                        }}
                        variant="outlined"
                        label={`Select ${filterableDisplayColumns[index]}`}
                        InputProps={{
                          ...params.InputProps,
                        }}
                      />
                    )}
                  />
                </Col>
              ))}

              {report_id != "2_16" && (
                <Col className="mb-2">
                  <RangePicker
                    style={{ height: "45px" }}
                    presets={[
                      {
                        label: (
                          <span aria-label="Current Time to End of Day">
                            Today
                          </span>
                        ),
                        value: () => [dayjs(), dayjs().endOf("day")],
                      },
                      ...rangePresets,
                    ]}
                    onChange={(val) => {
                      if (val) {
                        const startDate = val[0];
                        const endDate = val[1];
                        handleDateRange(DateModel, startDate, endDate);
                      }
                    }}
                    defaultValue={[startDate, endDate]}
                  />
                </Col>
              )}
              {report_id == "2_16" && (
                <Col>
                  <DatePicker
                    style={{ height: "45px" }}
                    onChange={(val) => {
                      if (val) {
                        onChangeMonth(DateModel, val);
                      }
                    }}
                    picker="month"
                    defaultValue={[startDate]}
                  />
                </Col>
              )}
              <Col>
                <Button
                  style={{ padding: 6, width: "8rem", fontSize: "1rem" }}
                  color="primary"
                  onClick={handleGetReportData}
                >
                  Get Data
                </Button>
              </Col>
            </Row>
          </Col>
        }
      </div>

      <BasicTable
        data={tableData}
        columns={columns}
        isFilters={true}
        filter={["status", "userId"]}
        isSeachable={true}
        isReport={true}
        isShowSeq={report_id == "2_16" ? true : false}
        report_id={report_id}
      />
      {open && (
        <ReportView open={open} onClose={onClose} data={reportViweData} />
      )}
    </Container>
  );
};

export default Reports;
