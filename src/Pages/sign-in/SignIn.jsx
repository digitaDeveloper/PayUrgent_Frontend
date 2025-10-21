import React, { useState } from "react";
import { Col, Container, Row } from "reactstrap";
import { Form, FormGroup, Input, Label, Button } from "reactstrap";
import { Link } from "react-router-dom";
import LottiePlayer from "../../Components/player";
import { validateUser } from "../../service/loginService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { updateWallet } from "../../store/reducer/userReducer";
import Loader from "../../Components/Loader";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading,setIsLoading] = useState(false)
  const history = useNavigate();
  const dispatch = useDispatch();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true)
      const response = await validateUser({ email, password });
      if (response.status === 200 && response.token.token) {
        document.cookie = `token=${response.token.token}; path=/`;
        localStorage.setItem('token', response.token.token);
        dispatch(updateWallet(response.token.wallet))
        toast.success('Login successfully.')
        history("/admin");
      } else {
        alert("Invalid credentials !");
      }
    } catch (error) {
      console.error("Error during login:", error);
    }finally{
      setIsLoading(false)

    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-content">
        <section>
          <Container>
            <Row className="align-items-center justify-content-between">
              <Col xs={12} lg={6}>
                <LottiePlayer src="https://lottie.host/cbbc0c83-044c-4cf0-ba2e-54438fcbafd8/6M8MI7snvI.json" />
              </Col>
              <Col lg={5} xs={12} className="mt-5">
                <div className="border border-light rounded-4 p-5">
                  <h2 className="mb-5">Login Your Account</h2>
                  <Form id="contact-form" onSubmit={handleSubmit}>
                    <div className="messages"></div>
                    <FormGroup>
                      <Input
                        type="email"
                        name="email"
                        id="form_email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </FormGroup>
                    <FormGroup>
                      <Input
                        type="password"
                        name="password"
                        id="form_password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </FormGroup>
                    <div className="mt-4 mb-5">
                      <div className="remember-checkbox d-flex align-items-center justify-content-between">
                        <div className="form-check">
                          <Input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            id="check1"
                          />
                          <Label className="form-check-label" htmlFor="check1">
                            Remember me
                          </Label>
                        </div>
                        <Link className="btn-link" to="/forgot-password">
                          Forgot Password?
                        </Link>
                      </div>
                    </div>
                    <Button color="primary">Login Now</Button>
                  </Form>
                  <div className="d-flex align-items-center mt-4">
                    <span className="text-muted me-1">
                      Don't have an account?
                    </span>
                    <Link to="/signup">Sign Up</Link>
                  </div>
                </div>
              </Col>
            </Row>
            {isLoading && <Loader />}
          </Container>
        </section>
      </div>
    </div>
  );
}

export default SignIn;
