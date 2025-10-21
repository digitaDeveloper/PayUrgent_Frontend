import React, { useEffect, useState } from "react";
import "./cardUi.css";
import { Button, Drawer, Input, Space, Tag, Typography } from "antd";
import Recharge from "../../assets/images/Recharge.png";
import api from "../../service/axios/api";
import axios from "axios";
import { toast } from "react-toastify";
import {
  CopyOutlined,
  DeleteOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { LocalActivitySharp } from "@mui/icons-material";
import { useQuery } from "@tanstack/react-query";
import { jwtDecode } from "jwt-decode";
import PinInput from "../../Components/VerifyPin/VerifyPin";

const { Title, Text } = Typography;

const ipRegex =
  /^(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])(\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3}$/;

const Developerapi = () => {
  const [services, setServices] = useState([]);
  const [open, setOpen] = useState(false);
  const [openPin, setOpenPin] = useState(false);

  const [loading, setLoading] = useState(false);
  const [activeService, setActiveService] = useState(null);
  const [ips, setIps] = useState([]);
  const [newIp, setNewIp] = useState("");
  const [token,setToken] = useState("")
  const authToken = localStorage.getItem("token");
  const decoded = jwtDecode(authToken);
  useEffect(() => {
    if (activeService) {
      setIps(activeService?.ip ? activeService?.ip.split(",") : []);
      setToken(activeService?.apitoken || "")
    }
  }, [activeService]);

  const showDrawer = (service) => {
    setOpen(true);
    setActiveService(service);
  };

  const onClose = () => {
    setOpen(false);
    setActiveService(null);
    setNewIp("");
  };

  const { isLoading, error, refetch } = useQuery({
    queryKey: ["risks"],
    queryFn: async () => {
      try {
        const data = await api.get(`risk/byId/RT10144`);
        setServices(data.data.service.filter((s) => s.userType === "apiuser"));
      } catch (error) {
        toast.error("No service enabled for you. Please contact the admin.");
      }
    },
    refetchOnWindowFocus: false,
  });

  const handleAddIp = () => {
    if (!newIp.trim()) return;

    const newIpList = newIp
      .split(",")
      .map((ip) => ip.trim())
      .filter((ip) => ip);

    for (let ip of newIpList) {
      if (!ipRegex.test(ip)) {
        toast.error(`Invalid IP format: ${ip}`);
        return;
      }
      if (ips.includes(ip)) {
        toast.error(`IP ${ip} is already added.`);
        return;
      }
    }

    if (ips.length + newIpList.length > 3) {
      toast.error("Maximum 3 IPs allowed.");
      return;
    }

    setIps([...ips, ...newIpList]);
    setNewIp("");
  };

  const handleDeleteIp = (ipToDelete) => {
    setIps(ips.filter((ip) => ip !== ipToDelete));
  };

  const handleGenerateApiKey = async() => {

    try {
      const data = await api.post("risk/generate-api-keys",{
        service: activeService.serviceId,
        ...decoded
      })
      setToken(data.data.token)

    } catch (error) {
      toast.error("Something went wrong.")
    }
  };

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText(activeService?.apitoken || "");
    toast.success("API Key copied!");
  };

  const updateSettings = async () => {
    debugger
    setOpenPin(false)
    try {
      setLoading(true);
      await api.post("/risk/updateSettings", {
        ips: ips.join(","),
        apitoken: token,
        serviceId: activeService.serviceId,
        userId: activeService.userId
      });
      refetch()
      toast.success("API settings updated successfully.");
    } catch (error) {
      toast.error("Something went wrong while updating API settings.");
    } finally {
      setLoading(false);
    }
  };

  
  
  return (
    <div className="d-flex gap-5 flex-wrap">
      {services.map((s) => (
        <div className="cont" key={s.id}>
          <div className="product-card">
            <div className="product_">
              <img src={Recharge} alt="Recharge" />
            </div>
            <div className="product-card__info">
              <h2 className="product-card__title">{s.serviceName}</h2>
              <p className="product-card__description">
                {s?.description?.slice(0, 60) + "..." || "Description here."}
              </p>
              <div className="product-card__price-row">
                <span className="product-card__price"> ₹ {s.charge} </span>
                {s.purchaseStatus ? (
                  <Tag
                    onClick={() => showDrawer(s)}
                    style={{ fontSize: "1rem", cursor: "pointer" }}
                    color="green">
                    <SettingOutlined /> Setting
                  </Tag>
                ) : (
                  <Tag style={{ fontSize: "1rem" }} color="blue">
                    <LocalActivitySharp /> Activate
                  </Tag>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      <Drawer
        width={500}
        title="Generate API Keys"
        onClose={onClose}
        open={open}>
        {activeService && (
          <>
            <Text strong>
              {`Generate API keys for ${activeService.serviceName}`}
            </Text> <br />
           
            <Space direction="vertical" className="w-100 mt-3">
              <Input.TextArea
                rows={5}
                disabled
                placeholder="Generated API key will appear here"
                value={ token || ""}
              />
              <Button icon={<CopyOutlined />} onClick={handleCopyApiKey}>
                Copy
              </Button>
            </Space>
            <Button
              type="primary"
              block
              className="mt-3"
              onClick={handleGenerateApiKey}>
              Generate API Key
            </Button>
            <div className="mt-4">
              <Title level={5}>Whitelisted IPs</Title>
              <div className="d-flex gap-2 align-items-center">
                <Input
                  size="large"
                  placeholder="Enter new IPs (comma-separated)"
                  value={newIp}
                  onChange={(e) => setNewIp(e.target.value)}
                  onPressEnter={handleAddIp}
                />
                <Button type="primary" onClick={handleAddIp}>
                  Add
                </Button>
              </div>
              <div className="mt-3">
                {ips.map((ip) => (
                  <div
                    key={ip}
                    className="d-flex align-items-center justify-content-between mt-2">
                    <Text>{ip}</Text>
                    <DeleteOutlined
                      className="text-danger pointer"
                      onClick={() => handleDeleteIp(ip)}
                    />
                  </div>
                ))}
              </div>
            </div>
            <Button
              type="primary"
              className="mt-3"
              onClick={()=> setOpenPin(true)}
              loading={loading}>
              Update
            </Button>
          </>
        )}
         {openPin && (
        <PinInput
          length={4}
          onComplete={updateSettings}
          setOpen={setOpenPin}
        />
      )}
      </Drawer>

     
    </div>
  );
};

export default Developerapi;
