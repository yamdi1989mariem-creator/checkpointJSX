import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card, Row, Col } from "react-bootstrap";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

import products from "./Product.js";


const firstName = "Yemdi";


function App() {
  return (
    <div className="container py-5">

      <Row className="g-4">
        {products.map((item) => (
          <Col key={item.id} xs={12} sm={6} md={4} lg={3}>
            <Card
              style={{
                height: "100%",
                boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                borderRadius: "15px",
                padding: "10px",
              }}
            >
              <Image product={item} />
              <Card.Body>
                <Name product={item} />
                <Price product={item} />
                <Description product={item} />
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

    </div>
  );
}

export default App;
