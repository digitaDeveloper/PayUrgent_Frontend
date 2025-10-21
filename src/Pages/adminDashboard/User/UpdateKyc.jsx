import React, { useState, useEffect } from "react";
import BasicTable from "../../../Components/BasicTable/BasicTable";
import { getUserKyc, getUserKycFiles, uploadDoc } from "../../../service/authServices";
import { useQuery } from "@tanstack/react-query";
import {jwtDecode} from "jwt-decode"; // Adjust import if necessary
import { BsUpload } from "react-icons/bs";
import { toast } from "react-toastify";
import './User.css'; // Ensure you have styles for the modern upload button
import DocumentViewer from "../../../Components/DocumentView/DocumenView";
import { Tag } from "antd";

const UpdateKyc = ({id}) => {
  const token = localStorage.getItem("token");
  const { userId } = jwtDecode(token);
  const [documentPath, setDocumentPath] = useState("");
  const [open, setOpen] = useState(false);

  // Document types with their friendly names
  const showNameDoc = {
    aadharCard: "Aadhaar Card",
    panCard: "Pan Card",
    gstRegistrations: "GST Registrations",
    cancelCheque: "Cancel Cheque",
    passport: "Passport",
    voterId: "Voter Id",
    photograph: "Photograph",
    drivingLicense: "Driving License",
    shopPhotos: "Shop Photo",
    selfVideo: "Self Video",
  };

  // Initial data setup for documents
  const initialData = Object.keys(showNameDoc).map((key) => ({
    doctype: key,
    document: null,
    status: "Pending",
    comments: "",
  }));

  const [data, setData] = useState(initialData);

  // Fetch user KYC details and files
  const { refetch } = useQuery({
    queryKey: ["userkyc"],
    queryFn: async () => {
      const response = await getUserKyc(id ? id : userId);
      const filesData = await getUserKycFiles(id ? id :userId);
      
      const kycData = JSON.parse(response?.userKycDetails?.[0]?.kycJson) || [];

      const documentMap = new Map();
      initialData.forEach((item) => {
        const { doctype } = item;
        const statusObject = kycData.find((status) => status.doctype === doctype);
        const status = statusObject ? statusObject.status : "Pending";
        const comment = statusObject ? statusObject.comment : "";
        const files = filesData[doctype] || [];
        const document = files.length ? files.join(", ") : null;
        documentMap.set(doctype, {
          ...item,
          document,
          status,
          comments: comment,
        });
      });

      setData(Array.from(documentMap.values()));
      return response.data;
    },
    refetchOnWindowFocus: false,
  });

  // Handle file upload
  const handleUpload = async (doctype) => {
    try {
      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.accept = "image/*"; // Accept images, adjust if needed
      fileInput.multiple = true; // Allow multiple file uploads
      fileInput.click();

      fileInput.onchange = async (event) => {
        const files = Array.from((event.target).files || []);
        if (files.length === 0) return;

        const formData = new FormData();
        files.forEach((file) => formData.append("files", file));

        if (userId) {
          try {
            await uploadDoc(id ? id :userId, doctype, formData);
            toast.success("Document uploaded successfully.");
            refetch(); // Refresh data after upload
          } catch (uploadError) {
            toast.error("Error uploading document. Please try again.");
            console.error("Error uploading document:", uploadError);
          }
        }
      };
    } catch (error) {
      toast.error("An unexpected error occurred.");
      console.error("Error during the upload process:", error);
    }
  };

  const handleOpenDocument = (path) => {
    setDocumentPath(path);
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
  };

  // Define table columns
  const columns = [
    {
      header: "Document Type",
      accessorKey: "doctype",
      cell: ({ getValue }) => showNameDoc[getValue()], // Display friendly name
      size: 20,
    },
    {
      header: "Document",
      accessorKey: "document",
      cell: ({ row }) => (
        <div className="d-flex justify-content-center">
       
          {(row.original.document && row.original.status !="rejected") ? (
            // Display document preview if available
            row.original.document.split(", ").map((doc, index) => (
              <div key={index} className="document-preview"  onClick={() => handleOpenDocument(doc)}>
                <img
                  crossOrigin="anonymous"
                  height={20}
                  width={25}
                  src={doc}
                  alt="preview"
                  onClick={() => window.open(doc, "_blank")}
                />
                <span>{doc.split("/").pop()}</span>
              </div>
            ))
          ) : (
           <>
           <button
             className="modern-upload-btn d-flex align-items-center"
             onClick={() => handleUpload(row.original.doctype)}
           >
             <BsUpload className="me-2" />
             Upload Document
           </button>
           </>
          )}
        </div>
      ),
      size: 150,
    },
    {
      header: "Status",
      accessorKey: "status",
      size: 20,
      cell: (row) => {
        return <>
        {row.row.original.status === "approved" && (
            
              <Tag color="green">{row.row.original.status}</Tag>
            
          )}

          {row.row.original.status === "rejected" && (
        
              <Tag color="red">{row.row.original.status}</Tag>
           
          )}

          {row.row.original.status === "pending" && (
            <Tag color="orange">{row.row.original.status}</Tag>
          )}

          {row.row.original.status == undefined && (
            <Tag color="orange">Not Uploaded</Tag>
          )}
        </>
      }
    },
    {
      header: "Comments",
      accessorKey: "comments",
    },
  ];

  // Refetch data on component mount
  useEffect(() => {
    refetch();
  }, [refetch]);

  return (
    <div style={{ height: "100%" , width: "100%"}}>
      <BasicTable
        data={data}
        columns={columns}
        isFilters={true}
        filter={[]}
        isSeachable={false}
        isReport={false}
        ispagination={false}
      />
      <DocumentViewer
        path={documentPath}
        open={open}
        onClose={handleCloseDialog}
      />
    </div>
  );
};

export default UpdateKyc;
