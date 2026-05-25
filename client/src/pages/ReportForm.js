import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './ReportForm.css';

function ReportForm({ user }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    agent: '',
    items: '',
    status: 'In Progress',
    notes: ''
  });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Simulate API call
      console.log('Submitting report:', formData);
      setSuccess(true);
      
      setTimeout(() => {
        alert('✅ Report submitted successfully!');
        navigate('/');
      }, 1500);
    } catch (error) {
      console.error('Error submitting report:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-form-container">
      <Container className="py-4">
        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={6}>
            <Card className="form-card">
              <Card.Header className="bg-light fw-bold">
                📝 Create New Report
              </Card.Header>
              <Card.Body className="p-4">
                {success && (
                  <Alert variant="success" className="mb-4">
                    ✅ Report submitted successfully!
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  {/* Date Field */}
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold">Report Date</Form.Label>
                    <Form.Control
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="form-control-lg"
                    />
                  </Form.Group>

                  {/* Agent Field */}
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold">Agent Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="agent"
                      placeholder="Enter agent name"
                      value={formData.agent}
                      onChange={handleChange}
                      required
                      className="form-control-lg"
                    />
                  </Form.Group>

                  {/* Items Field */}
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold">Number of Items</Form.Label>
                    <Form.Control
                      type="number"
                      name="items"
                      placeholder="Enter number of items"
                      value={formData.items}
                      onChange={handleChange}
                      required
                      min="0"
                      className="form-control-lg"
                    />
                  </Form.Group>

                  {/* Status Field */}
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-bold">Status</Form.Label>
                    <Form.Select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="form-select-lg"
                    >
                      <option>In Progress</option>
                      <option>Completed</option>
                      <option>Pending Review</option>
                      <option>Approved</option>
                    </Form.Select>
                  </Form.Group>

                  {/* Notes Field */}
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-bold">Notes</Form.Label>
                    <Form.Control
                      as="textarea"
                      name="notes"
                      placeholder="Enter any additional notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={4}
                      className="form-control-lg"
                    />
                  </Form.Group>

                  {/* Submit Button */}
                  <div className="d-grid gap-2 mb-3">
                    <Button
                      variant="primary"
                      type="submit"
                      className="btn-lg fw-bold"
                      disabled={loading}
                    >
                      {loading ? '⏳ Submitting...' : '✓ Submit Report'}
                    </Button>
                  </div>

                  {/* Cancel Button */}
                  <div className="d-grid gap-2">
                    <Button
                      variant="outline-secondary"
                      onClick={() => navigate('/')}
                      className="btn-lg fw-bold"
                      disabled={loading}
                    >
                      ✕ Cancel
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default ReportForm;