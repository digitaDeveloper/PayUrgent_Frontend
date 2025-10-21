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

const RecentTransection = ({ entity, report_id, refresh }) => {
  const [reportData, setReportData] = useState([]);
  const [reportViweData, setReportView] = useState([]);
  const [open, setOpen] = useState(false);

  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const last30Days = () => {
    const startDate = dayjs().subtract(30, "day").startOf("day");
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

  const onClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    const fetchReportData = async () => {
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
  }, [entity, report_id, refresh]);

  const handleLast30DaysDateRange = () => {
    const startDate = moment().subtract(30, "days").startOf("day");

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
          filters: { limits: 5 },
          dateRange: handleLast30DaysDateRange(),
          userFilter: `userId = "${decoded.userId}"`,
          limits: 5,
        });
        debugger
        setTableData(response.data);
      } catch (error) {
        console.error("Error fetching report data:", error);
      } finally {
        setLoading(false);
      }
    };
    handleGetReportData();
  }, [reportData]);

  if (loading) {
    return <Loader />;
  }

  const columns =
    report_id == "2_13"
      ? [
          {
            header: "Status",
            accessorKey: "status",
            size: 80,
            cell: (row) => (
              <div>
                <Tag
                  color={
                    row.row.original.status === "Success"
                      ? "green"
                      : row.row.original.status === "Failed"
                      ? "red"
                      : row.row.original.status === "Pending"
                      ? "orange"
                      : "blue"
                  }
                >
                  {row.row.original.status}
                </Tag>
              </div>
            ),
          },
          {
            header: "Date",
            accessorKey: "createdDate",
          },
          {
            header: "Bank RefId",
            accessorKey: "BankRefId",
            size: 40,
          },
          {
            header: "Amount",
            accessorKey: "amount",
            size: 50,
          },
          {
            header: "Reciver",
            accessorKey: "reciver",
            cell: (row) => (
              <div>
                {row.row.original.response ?
                  JSON.parse(row.row.original.response)?.data?.beneficiaryName
                  ||
                  JSON.parse(row.row.original.response)?.benename
                  || ""
                  :""
                  }
                <br />
                {row.row.original.response ?
                  JSON.parse(row.row.original.response)?.data
                    ?.beneficiaryAccount
                    ||
                    JSON.parse(row.row.original.response)?.account_number
                     :""}
                <br />
                {row.row.original.response &&
                  JSON.parse(row.row.original.response)?.data?.beneficiaryIfsc
                  
                  }
                <br />
              </div>
            ),
          },
        ]
      : [
          {
            accessorKey: "status",
            header: "Status",
            cell: (row) => (
              <div>
                <Tag
                  color={
                    row.row.original.status === "Success"
                      ? "green"
                      : row.row.original.status === "Failed"
                      ? "red"
                      : row.row.original.status === "Pending"
                      ? "orange"
                      : "blue"
                  }
                >
                  {row.row.original.status}
                </Tag>
              </div>
            ),
          },
          {
            header: "Date",
            accessorKey: "createdDate",
          },
          {
            accessorKey: "bankRefId",
            header: "Ref Id",
            size: 80,
          },
          {
            accessorKey: "OpName",
            header: "Trx Type",
            size: 80,
          },
          {
            accessorKey: "bankName",
            header: "Bank",
          },
          {
            accessorKey: "aadhar",
            header: "Aadhar No.",
          },
          {
            accessorKey: "amount",
            header: "Amount",
          },
          {
            accessorKey: "response",
            header: "Message",
            cell: ({ row }) => {
              let response = null;
          
              try {
                // Parse the JSON response
                response = row.original?.response ? JSON.parse(row.original.response) : null;
              } catch (error) {
                console.error("Error parsing JSON:", error);
              }
          
              // Determine what to display
              const displayValue =
                response?.response_description || // Display response_description if available
                response?.transaction_id ||       // Fallback to transaction_id
                response?.transaction_type ||     // Fallback to transaction_type
                "";              // Default message if nothing is available
          
              return <div>{displayValue}</div>;
            },
          }
        ];

  return (
    <Container className="p-0">
      <BasicTable
        data={tableData}
        columns={columns}
        isFilters={true}
        filter={["status"]}
        isSeachable={false}
        isReport={false}
      />
      {open && (
        <ReportView open={open} onClose={onClose} data={reportViweData} />
      )}
    </Container>
  );
};

export default RecentTransection;
