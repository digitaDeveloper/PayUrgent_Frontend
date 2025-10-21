import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Modal } from "antd";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Container, Row, Col } from "reactstrap";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { getState } from "../../../service/Services";
import { getUserWithId, UpdateUserInfo } from "../../../service/authServices";
import Loader from "../../../Components/Loader";
import OtpVerification from "../../../Components/VerifyPin/OtpVerification";
import ResponsePopup from "../../../Components/Popups/ResponcePopup";
import { jwtDecode } from "jwt-decode";
import { Autocomplete, TextField } from "@mui/material";
import dayjs from "dayjs";
import MapSelector from "../../../Components/addressSelecter/AddressSelecter";
import { Map, MapTwoTone } from "@mui/icons-material";
import { SiGooglemaps } from "react-icons/si";
import { FaMapMarkedAlt } from "react-icons/fa";
import mapIcon from "../../../assets/images/maps.svg"

// Zod schema for validation
const schema = z.object({
  shopName: z.string().nullable().optional(),
  shopAddress: z.string().nullable().optional(),
  shopPinCode: z.string().nullable().optional(),
  shopCity: z.string().nullable().optional(),
  shopState: z.string().nullable().optional(),
  locationLatitude: z.string().nullable().optional(),
  locationLongitude: z.string().nullable().optional(),
  nearLandmark: z.string().nullable().optional(),
  businessNature: z.string().nullable().optional(),
  nearBank: z.string().nullable().optional(),
  businessType: z.string().nullable().optional(),
  friendMobile: z.string().nullable().optional(),
  gstNo: z.string().nullable().optional(),
  adharUdyog: z.string().nullable().optional(),
  shopOwnership: z.string().nullable().optional(),
  optional1: z.any().nullable().optional(),
  optional2: z.any().nullable().optional(),
  optional3: z.any().nullable().optional(),
  optional4: z.any().nullable().optional(),
});

const EditCompanyInfo = () => {
  const [stateOptions, setStateOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState("");
  const [popupConfig, setPopupConfig] = useState({
    status: false,
    title: "",
    message: "",
    type: "",
  });
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    setValue,
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const token = localStorage.getItem("token");
  const { userId } = jwtDecode(token);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const userData = await getUserWithId(userId);
        if (userData) {
          setProfile(userData.profile);
          Object.entries(userData).forEach(([key, value]) => {
            setValue(key, value);
          });
        }
      } catch (error) {
        toast.error("Failed to fetch user data.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [userId, setValue]);

  const onSubmit = async (data) => {
    try {
      data.profile = profile;
      const token = localStorage.getItem("token");
      const { userId } = jwtDecode(token);

      await UpdateUserInfo(data, userId);

      setPopupConfig({
        status: true,
        title: "Success",
        message: "User updated successfully.",
        type: "success",
      });
    } catch (error) {
      setPopupConfig({
        status: true,
        title: "Error",
        message: error?.response?.data?.message || "Failed to update user.",
        type: "error",
      });
    }
  };

  const onLocationSelect = (location) => {
    setValue("optional1", location.lat);
    setValue("optional2", location.lng);
  };
  const { data: stateData } = useQuery({
    queryKey: ["states"],
    queryFn: async () => {
      try {
        const response = await getState();
        const formattedStates = response.states || [];
        setStateOptions(formattedStates);
        return formattedStates;
      } catch (error) {
        toast.error("Something went wrong!");
      }
    },
    refetchOnWindowFocus: false,
  });

  return (
    <div>
      <div>
        <h5>Update Company info</h5>
      </div>
      <div className="d-flex justify-content-end align-items-center mb-2"></div>
      <Container className="recharge__paymentbox" fluid>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Row className="mb-3">
            <Col md={6}>
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Shop Name"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter shop name"
                {...register("shopName")}
                error={!!errors.shopName}
                helperText={errors.shopName?.message}
              />
            </Col>

            <Col md={6}>
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Shop Address"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter shop address"
                {...register("shopAddress")}
                error={!!errors.shopAddress}
                helperText={errors.shopAddress?.message}
              />
            </Col>

            <Col md={4} className="mt-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Pincode"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter shop pincode"
                {...register("shopPinCode")}
                error={!!errors.shopPinCode}
                helperText={errors.shopPinCode?.message}
              />
            </Col>

            <Col md={4} className="mt-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="City"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter shop city"
                {...register("shopCity")}
                error={!!errors.shopCity}
                helperText={errors.shopCity?.message}
              />
            </Col>

            <Col md={4} className="mt-3">
              <Controller
                name="shopState"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    {...field}
                    options={stateOptions}
                    isOptionEqualToValue={(option, value) => option === value}
                    onChange={(event, newValue) => field.onChange(newValue)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Select State"
                        placeholder="Choose a state"
                        variant="outlined"
                        size="small"
                        error={!!errors.shopState}
                        helperText={errors.shopState?.message}
                      />
                    )}
                  />
                )}
              />
            </Col>
          </Row>

          <Row className="mb-3 mt-3">
            <Col md={4} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Latitude"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter latitude"
                type="number"
                {...register("locationLatitude")}
                error={!!errors.locationLatitude}
                helperText={errors.locationLatitude?.message}
              />
            </Col>

            <Col md={4} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Longitude"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter longitude"
                type="number"
                {...register("locationLongitude")}
                error={!!errors.locationLongitude}
                helperText={errors.locationLongitude?.message}
              />
            </Col>

            <Col md={4} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Near Landmark"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter near landmark"
                {...register("nearLandmark")}
                error={!!errors.nearLandmark}
                helperText={errors.nearLandmark?.message}
              />
            </Col>

            <Col md={4} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Business Nature"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter business nature"
                {...register("businessNature")}
                error={!!errors.businessNature}
                helperText={errors.businessNature?.message}
              />
            </Col>

            <Col md={4} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Business Type"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter business type"
                {...register("businessType")}
                error={!!errors.businessType}
                helperText={errors.businessType?.message}
              />
            </Col>

            <Col md={4} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Near Bank"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter near bank"
                {...register("nearBank")}
                error={!!errors.nearBank}
                helperText={errors.nearBank?.message}
              />
            </Col>

            <Col md={4} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Shop Ownership"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter shop ownership details"
                {...register("shopOwnership")}
                error={!!errors.shopOwnership}
                helperText={errors.shopOwnership?.message}
              />
            </Col>

            <Col md={4} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="GST No"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter GST number"
                {...register("gstNo")}
                error={!!errors.gstNo}
                helperText={errors.gstNo?.message}
              />
            </Col>

            <Col md={4} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Aadhar Udyog"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter Aadhar Udyog number"
                {...register("adharUdyog")}
                error={!!errors.adharUdyog}
                helperText={errors.adharUdyog?.message}
              />
            </Col>
            <Col md={4} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="Friend's Mobile"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter friend's mobile number"
                {...register("friendMobile")}
                error={!!errors.friendMobile}
                helperText={errors.friendMobile?.message}
              />
            </Col>
          </Row>

          <Row>
            <Col md={4} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="latitute"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter latitute"
                {...register("optional1")}
                error={!!errors.optional1}
                helperText={errors.optional1?.message}
              />
            </Col>

            <Col md={4} className="mb-3">
              <TextField
                InputLabelProps={{ shrink: true }}
                label="longitute"
                fullWidth
                size="small"
                variant="outlined"
                placeholder="Enter longitute"
                {...register("optional2")}
                error={!!errors.optional2}
                helperText={errors.optional2?.message}
              />
            </Col>

            <Col md={4} className="mb-3">
            <Button className="" onClick={()=> setOpen(true)}>
              <img src={mapIcon} alt=""  height={20} width={20} /> Get Location
          </Button>
            
            </Col>

           
          </Row>

          <Button type="primary" htmlType="submit" className="mt-3">
            Update
          </Button>
        </form>
      </Container>

      {loading && <Loader />}

      <Modal
        title={<p>Location</p>}
        width={1200}
        
        open={open}
        onCancel={() => setOpen(false)}
        onOk={() => setOpen(false)}
      >
             <MapSelector onLocationSelect={onLocationSelect} />

      </Modal>

      {popupConfig.status && (
        <ResponsePopup
          type={popupConfig.type}
          title={popupConfig.title}
          message={popupConfig.message}
          isOpen={popupConfig.status}
          toggle={
            (prev) => setPopupConfig({ ...prev, status: false })
          }
        />
      )}
    </div>
  );
};

export default EditCompanyInfo;
