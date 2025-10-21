import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Container, Row } from "reactstrap";
import "./category.css";
import { MobileOutlined } from "@ant-design/icons";
import { apiUrl } from "../../utils/constant";
const Category = ({ categories, id }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <Container className="mb-1" fluid>
      <Row>
      <div className="navbar" >
     <div className="ulchild">
     {categories ? (
      categories.map((category) => (
        <div
          onClick={() =>
            navigate(`/admin/${category.categoryType}`, {
              state: { categories: categories, active: category.id,activeService: category.service,catCode: category.categoryCode  },
            })
          }
          key={category.id}
          className={`lichild ${
            category.id == id ? "active" : ""
          }`}
        >
          <div class="icon">
          <img height={25} width={25} src={`${apiUrl}/uploads/categoryimages/${category.categoryImage}`} />
          <div style={{textTransform: "capitalize"}}>{category.name}</div>

          </div>
        </div>
      ))
    ) : (
      <p></p>
    )}
    </div>
     </div>
       
      </Row>
    </Container>
  );
};

export default Category;
