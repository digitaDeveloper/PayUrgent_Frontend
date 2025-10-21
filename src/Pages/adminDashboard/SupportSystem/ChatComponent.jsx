import React, { useState } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardText,
  Form,
  Input,
  Button,
  ListGroup,
  ListGroupItem,
  Navbar,
  NavbarBrand,
} from 'reactstrap';

export default function ChatComponent() {
  const [messages, setMessages] = useState([
    { sender: 'Admin', text: 'Hi there, how can I assist you with the app today?', time: '2m' },
    { sender: 'You', text: "I'm having trouble logging in, the app keeps crashing.", time: '5m' },
    { sender: 'Admin', text: 'Okay, let me take a look at that. Can you try clearing the app cache and restarting your device?', time: '10m' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newMessage = { sender: 'You', text: inputValue, time: 'Just now' };
    setMessages([...messages, newMessage]);
    setInputValue('');
  };

  return (
    <Container fluid className="vh-100 d-flex flex-column p-0">
      <Navbar color="primary" dark>
        <NavbarBrand className="text-white">
          <i className="bi bi-chat-dots"></i> App Support
        </NavbarBrand>
        <Button color="light" className="rounded-circle">
          <i className="bi bi-chat-dots"></i>
        </Button>
      </Navbar>

      <Row className="flex-grow-1 m-0">
        <Col md={3} className="bg-light border-right p-3 overflow-auto">
          <h2 className="h5 mb-3">Chats</h2>
          <ListGroup>
            {messages.map((msg, index) => (
              <ListGroupItem key={index} className="list-group-item-action d-flex justify-content-between align-items-start">
                <div>
                  <h5 className="mb-1">{msg.sender}</h5>
                  <p className="mb-1 text-muted">{msg.text}</p>
                </div>
                <small>{msg.time}</small>
              </ListGroupItem>
            ))}
          </ListGroup>
        </Col>

        <Col md={9} className="d-flex flex-column p-0">
          <div className="flex-grow-1 p-3 overflow-auto chat-window">
            {messages.map((msg, index) => (
              <Card key={index} className={`mb-3 ${msg.sender === 'You' ? 'align-self-end bg-primary text-white' : ''} shadow-sm`}>
                <CardBody>
                  <CardTitle>{msg.sender}</CardTitle>
                  <CardText>{msg.text}</CardText>
                </CardBody>
              </Card>
            ))}
          </div>
          <Form onSubmit={handleSendMessage} className="border-top p-3">
            <div className="d-flex">
              <Input
                type="text"
                placeholder="Type your message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                autoComplete="off"
                className="flex-grow-1"
                style={{ borderRadius: '20px' }}
              />
              <Button type="submit" color="primary" className="ml-2" style={{ borderRadius: '50%' }}>
                <i className="bi bi-send"></i>
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}
