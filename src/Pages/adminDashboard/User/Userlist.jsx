import React, { useState } from "react";
import BasicTable from "../../../Components/BasicTable/BasicTable";
import { Button, Tag } from "antd";
import { EditOutlined, UserAddOutlined } from "@ant-design/icons";
import { useNavigate, useNavigation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "../../../service/axios/api";
import { jwtDecode } from "jwt-decode";
import Loader from "../../../Components/Loader"
import { toast } from "react-toastify";
import { Edit } from "@mui/icons-material";
const Userlist = () => {
    const token = localStorage.getItem("token");
      const {userId} = jwtDecode(token);
      const [userInfo,setUserInfo] = useState({})
      
  const columns = [
    {
      accessorKey: "userUniqueId",
      header: "User ID",
    },
    {
      accessorKey: "fullName",
      header: "Name",
    },
    {
      accessorKey: "phoneNumber",
      header: "Mobile",
    },
    {
      accessorKey: "userType",
      header: "User Type",
    },
    {
      accessorKey: "dob",
      header: "DOB",
    },
    {
      accessorKey: "ekycStatus",
      header: "E-kyc status",
      cell: (row)=> {
        return row.row.original.ekycStatus == 1 ? <Tag color="green" style={{width: "80px",textAlign: 'center'}}>Verified</Tag> : <Tag color="red">Not Verified</Tag>
      }
    },
    {
      accessorKey: "Action",
      header: "Action",
      cell: (row)=> {
        return <div className="d-flex items-center justify-content-center" style={{cursor : "pointer"}} onClick={()=> onEdit(row.row.original.userUniqueId)}>
          <EditOutlined />
        </div>
        }
    }
  ];
  const navigate = useNavigate()

  const { isLoading, error, data } = useQuery({
    queryKey: ["sponcerusers"],
    queryFn: async () => {
      try {
        const response = await api.post("/users/getusers", {id:userId});
        
        console.log(response.data.users);
        
        return response.data.users;
      } catch (error) {
        toast.error("Something went wrong!");
      }
    },
    refetchOnWindowFocus: false,
  });

  const onEdit = async(userId) => {
    try {
      const userData = await api.get(`/users/getuserinfo/${userId}`)
      setUserInfo(userData.data.user)
      navigate("/admin/adduser", {
        state: { user: userData.data.user , isEdit: true } // Passing user data in state
      });
    } catch (error) {
      toast.error(error.response.data.message ?? "Something went wrong.")
    }
  }

  return (
    <div>
      <div className="mb-2">
      <Button type="primary" size="large" style={{width: 150}} icon={<UserAddOutlined />} onClick={()=> navigate("/admin/adduser")} >Add User</Button>
      </div>
      <BasicTable
        data={data ? data : []}
        columns={columns}
        isFilters={true}
        filter={[]}
        isSeachable={false}
        isReport={false}
      />
     {isLoading &&  <Loader />}
    </div>
  );
};

export default Userlist;
