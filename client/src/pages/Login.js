import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import axios from 'axios';
import './Login.css';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // For demo purposes - replace with actual API call
      if (email === 'supervisor@example.com' && password === 'password123') {
        const userData = {
          id: 1,
          name: 'FB Supervisor',
          email: email,
          role: 'supervisor'
        };
        const token = 'demo-token-123';
        
        onLogin(userData, token);
        alert('✅ Login successful!');
      } else {
        setError('Email atau password salah. Coba: supervisor@example.com / password123');
      }
    } catch (err) {
      setError('Login gagal. Silakan coba lagi.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Container>
        <Row className="justify-content-center align-items-center min-vh-100">
          <Col xs={12} sm={10} md={6} lg={5}>
            <Card className="login-card shadow-lg">
              <Card.Body className="p-5">
                <div className="text-center mb-4">
                  <h1 className="display-4 mb-3">📊</h1>
                  <h2 className="fw-bold text-primary">FB Reporting</h2>
                  <p className="text-muted">Supervisor Dashboard</p>
                </div>

                {error && <Alert variant="danger">{error}</Alert>}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold">Email</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="supervisor@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="form-control-lg"
                    />
                    <Form.Text className="text-muted">
                      Demo: supervisor@example.com
                    </Form.Text>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="fw-bold">Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="form-control-lg"
                    />
                    <Form.Text className="text-muted">
                      Demo: password123
                    </Form.Text>
                  </Form.Group>

                  <Button
                    variant="primary"
                    type="submit"
                    className="w-100 btn-lg fw-bold"
                    disabled={loading}
                  >
                    {loading ? 'Loading...' : 'Login'}
                  </Button>
                </Form>

                <hr className="my-4" />
                <p className="text-center text-muted small">
                  Demo credentials provided above
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Login;