import { TextField } from "@mui/material";
import { Button, Card, Drawer, Tag, Upload } from "antd";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CloseCircleOutlined } from "@ant-design/icons";
import Autocomplete from "@mui/material/Autocomplete";
import { BsArrowLeft } from "react-icons/bs";
import { InboxOutlined } from "@ant-design/icons";
import { z } from "zod";
import api from "../../../service/axios/api";
import { Input, Toast } from "reactstrap";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
const { Dragger } = Upload;

// Updated Zod schema for form validation
const fundRequestSchema = z
  .object({
    bank: z.string().nonempty("Bank is required"),
    accountNo: z.string().nonempty("Account Number is required"),
    paymentMode: z.string().nonempty("Payment Mode is required"),
    amount: z.string().nonempty("Amount must be greater than zero"),
    remarks: z.string().optional(),
    paymentInfo: z.string().optional(),
    branchCode: z.string().optional(),
    atmMachineNumber: z.string().optional(),
    receipt: z.any().optional(),
  })
  .refine(
    (data) => {
      // Conditionally make fields required based on paymentMode
      if (data.paymentMode === "CASH") {
        return (
          data.paymentInfo &&
          data.paymentInfo !== "" &&
          data.branchCode &&
          data.branchCode !== ""
        );
      }
      if (data.paymentMode === "CDM") {
        return (
          data.paymentInfo &&
          data.paymentInfo !== "" &&
          data.remarks &&
          data.remarks !== "" &&
          data.atmMachineNumber &&
          data.atmMachineNumber !== ""
        );
      }
      if (data.paymentMode === "NEFT" || data.paymentMode === "IMPS") {
        return data.paymentInfo && data.paymentInfo !== "";
      }
      return true; // If no condition is met, the form is valid
    },
    {
      message: "Please fill in the required fields for the selected payment mode.",
      path: ["paymentInfo"], // Set the error path to `paymentInfo` or others based on context
    }
  );


const banks = [
  { name: "Kotak Bank", accountNo: "3282639929", ifsc: "CBIN0283679" },
  { name: "State Bank of India", accountNo: "3282639930", ifsc: "SBIN0001234" },
  {
    name: "Bank of India",
    accountNo: "3282639931",
    ifsc: "BKID0006789",
    down: true,
  },
];

const FundRequest = ({ open, onClose, accountNo: propAccountNo }) => {
  const [childrenDrawer, setChildrenDrawer] = useState(false);
  const [selectedBank, setSelectedBank] = useState(null);
  const [mode, setMode] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [Banks, setbanks] = useState([]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    resolver: zodResolver(fundRequestSchema),
  });
  console.log(errors);
  const onSubmit = async (data) => {
    ;
    try {
      // Prepare form data
      const formData = new FormData();
      formData.append("userId", data.userId);
      formData.append("bank", data.bank);
      formData.append("accountNo", selectedBank.AcNo);
      formData.append("paymentMode", data.paymentMode);
      formData.append("paymentInfo", data.paymentInfo || "");
      formData.append("amount", data.amount);
      formData.append("remarks", data.remarks || "");

      if (receipt) {
        formData.append("receipt", receipt);
      }

      const response = await api.post(
        "/fund-request/create-request",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      reset();

      return toast.success("Request submitted successfully:");
    } catch (error) {
      toast.error(error.response.data.message)
      console.error("Error submitting form:", error);
    }
  };

  const { isLoading, error, data } = useQuery({
    queryKey: ["banks"],
    queryFn: async () => {
      try {
        ;
        const response = await api.get(`/bank/getAdminBanks`);
        setbanks(response.data);
        return response.data;
      } catch (error) {
        toast.error("Something went wrong!");
      }
    },
    refetchOnWindowFocus: false,
  });

  const showChildrenDrawer = (bank) => {
    ;
    reset();
    setSelectedBank(bank);
    setValue("paymentMode", "");
    setValue("bank", bank.bankName);
    setChildrenDrawer(true);
  };

  const onChildrenDrawerClose = () => {
    setChildrenDrawer(false);
    setValue("paymentMode", null);
    setMode("");
    reset();
  };

  const receiptUploadProps = {
    name: "file",
    multiple: false,
    onChange(info) {
      setReceipt(info.file);
    },
  };

  function handleModeChange(mode) {
    setMode(mode);
    setValue("paymentMode", mode);
  }
  return (
    <Drawer
      title="Fund Request"
      width={500}
      closable={false}
      onClose={onClose}
      open={open}
      closeIcon={<CloseCircleOutlined />}
    >
      <div className="d-flex flex-column gap-3">
        {Banks.length > 0 &&
          Banks.map((bank) => (
            <Card
              key={bank.bankName}
              title={
                bank?.down ? (
                  <>
                    <span style={{ marginRight: "10px" }}>{bank.bankName}</span>
                    <Tag color="Red">Bank Down</Tag>
                  </>
                ) : (
                  bank.bankName
                )
              }
              bordered={true}
              onClick={() => showChildrenDrawer(bank)}
              style={{
                height: "120px",
                boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
              }}
            >
              <div className="wallet-details d-flex justify-content-between">
                <div>
                  <span className="text-muted">{bank.AcName}</span>
                  <h6 style={{ color: "#034C91" }}>{bank.AcNo}</h6>
                </div>
                <div>
                  <span className="text-muted">IFSC CODE</span>
                  <h6 style={{ color: "#034C91" }}>{bank.ifscCode}</h6>
                </div>
              </div>
            </Card>
          ))}
      </div>

      <Drawer
        title="Create Request"
        width={700}
        closable={false}
        onClose={onChildrenDrawerClose}
        open={childrenDrawer}
      >
        <Button
          type="default"
          size="middle"
          icon={<BsArrowLeft />}
          className="mb-5"
          onClick={onChildrenDrawerClose}
        >
          Back
        </Button>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="row">
            <div className="col-md-6">
              <Autocomplete
                size="small"
                value={selectedBank?.bankName || ""}
                disabled
                options={banks.map((bank) => bank.bankName)}
                renderInput={(params) => (
                  <TextField {...params} label="Select Bank" />
                )}
              
              />
              <span>{selectedBank?.AcName}</span>
              <input
                {...register("bank")}
                type="hidden"
                value={selectedBank?.bankName}
              />
              <input
                {...register("accountNo", { required: true })}
                type="hidden"
                value={selectedBank?.AcNo || propAccountNo}
              />
              {errors.accountNo && <span>Account number is required</span>}
            </div>

            <div className="col-md-6">
              <Controller
                name="paymentMode"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    {...field}
                    options={selectedBank?.modeNames?.split(",")}
                    size="small"
                    onChange={(event, newValue) => handleModeChange(newValue)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Select Mode"
                        placeholder="Choose an option"
                        variant="outlined"
                        size="small"
                        error={!!errors.paymentMode}
                      />
                    )}
                  />
                )}
              />
              {errors.paymentMode && <span>{errors.paymentMode.message}</span>}
            </div>

            <div className="col-md-6 mt-3">
              <TextField
                label="Amount"
                placeholder="Enter Amount"
                size="small"
                fullWidth
                {...register("amount", { required: true })}
                error={!!errors.amount}
              />
              {errors.amount && <span>amount is required</span>}
            </div>

            {/* Conditional fields based on payment mode */}
            {mode === "CDM" && (
              <>
                <div className="col-md-6 mt-3">
                  <TextField
                    label="Txn ID/ATM Location"
                    placeholder="Txn ID/ATM Location"
                    size="small"
                    fullWidth
                    {...register("paymentInfo", { required: true })}
                    error={!!errors.paymentInfo}
                  />
                  {errors.paymentInfo && <span>Txn ID is required</span>}
                </div>
                <div className="col-md-6 mt-3">
                  <TextField
                    label="ATM Machine Number"
                    placeholder="Enter ATM Machine Number"
                    size="small"
                    fullWidth
                    {...register("atmMachineNumber", { required: true })}
                    error={!!errors.atmMachineNumber}
                  />
                  {errors.atmMachineNumber && (
                    <span>ATM machine number is required</span>
                  )}
                </div>
              </>
            )}

            {mode === "CASH" && (
              <>
                <div className="col-md-6 mt-3">
                  <TextField
                    label="Branch Location/Depositor Name"
                    placeholder="Branch Location/Depositor Name"
                    size="small"
                    fullWidth
                    {...register("paymentInfo", { required: true })}
                    error={!!errors.paymentInfo}
                  />
                  {errors.paymentInfo && (
                    <span>Branch location is required</span>
                  )}
                </div>
                <div className="col-md-6 mt-3">
                  <TextField
                    label="Branch Code"
                    placeholder="Enter Branch Code"
                    size="small"
                    fullWidth
                    {...register("branchCode", { required: true })}
                    error={!!errors.branchCode}
                  />
                  {errors.branchCode && <span>Branch code is required</span>}
                </div>
              </>
            )}

            {(mode === "IMPS" || mode === "NEFT") && (
              <>
                <div className="col-md-6 mt-3">
                  <TextField
                    label="UTR No."
                    placeholder="Enter UTR No."
                    size="small"
                    fullWidth
                    {...register("paymentInfo", { required: true })}
                    error={!!errors.paymentInfo}
                  />
                  {errors.paymentInfo && <span>UTR number is required</span>}
                </div>
              </>
            )}
          </div>
          <div className="row mt-3">
            <div className="col-md-12 ">
              <TextField
                label="Remarks"
                placeholder="Enter any remarks"
                size="small"
                fullWidth
                {...register("remarks")}
              />
            </div>
          </div>
          {/* Receipt upload */}
          <div className="row mt-3">
            <div className="col-md-12">
              <Input
                type="file"
                name="receipt"
                onChange={(e) => setReceipt(e.target.files[0])}
              />
            </div>
          </div>

          <div className="row mt-3">
            <div className="col-md-3">
              <Button type="primary" size="large" htmlType="submit">
                Submit Request
              </Button>
            </div>
          </div>
        </form>
      </Drawer>
    </Drawer>
  );
};

export default FundRequest;
