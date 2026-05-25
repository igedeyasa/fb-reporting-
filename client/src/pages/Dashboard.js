import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard({ user }) {
  const [reports, setReports] = useState([
    {
      id: 1,
      date: '2024-05-20',
      agent: 'Agent 1',
      status: 'Completed',
      items: 15,
      notes: 'All tasks completed'
    },
    {
      id: 2,
      date: '2024-05-21',
      agent: 'Agent 2',
      status: 'In Progress',
      items: 8,
      notes: 'Pending review'
    },
    {
      id: 3,
      date: '2024-05-22',
      agent: 'Agent 3',
      status: 'Completed',
      items: 12,
      notes: 'All approved'
    }
  ]);

  const [stats, setStats] = useState({
    totalReports: 3,
    completedReports: 2,
    inProgressReports: 1,
    totalItems: 35
  });

  const getStatusBadge = (status) => {
    return status === 'Completed' 
      ? <Badge bg="success">{status}</Badge>
      : <Badge bg="warning">{status}</Badge>;
  };

  return (
    <div className="dashboard-container">
      <Container fluid className="py-4">
        <Row className="mb-4">
          <Col md={12}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="fw-bold">👋 Welcome, {user?.name}</h1>
                <p className="text-muted">Here's your reporting dashboard</p>
              </div>
              <Link to="/report">
                <Button variant="primary" size="lg" className="fw-bold">
                  ➕ New Report
                </Button>
              </Link>
            </div>
          </Col>
        </Row>

        {/* Stats Cards */}
        <Row className="mb-4">
          <Col xs={12} sm={6} md={3} className="mb-3">
            <Card className="stat-card">
              <Card.Body>
                <h6 className="text-muted">Total Reports</h6>
                <h2 className="fw-bold text-primary">{stats.totalReports}</h2>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={3} className="mb-3">
            <Card className="stat-card">
              <Card.Body>
                <h6 className="text-muted">Completed</h6>
                <h2 className="fw-bold text-success">{stats.completedReports}</h2>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={3} className="mb-3">
            <Card className="stat-card">
              <Card.Body>
                <h6 className="text-muted">In Progress</h6>
                <h2 className="fw-bold text-warning">{stats.inProgressReports}</h2>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} sm={6} md={3} className="mb-3">
            <Card className="stat-card">
              <Card.Body>
                <h6 className="text-muted">Total Items</h6>
                <h2 className="fw-bold text-info">{stats.totalItems}</h2>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Reports Table */}
        <Row>
          <Col md={12}>
            <Card className="table-card">
              <Card.Header className="bg-light fw-bold">
                📋 Recent Reports
              </Card.Header>
              <Card.Body className="p-0">
                <div className="table-responsive">
                  <Table hover className="mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Date</th>
                        <th>Agent</th>
                        <th>Items</th>
                        <th>Status</th>
                        <th>Notes</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reports.map((report) => (
                        <tr key={report.id}>
                          <td>{report.date}</td>
                          <td>{report.agent}</td>
                          <td><Badge bg="light" text="dark">{report.items}</Badge></td>
                          <td>{getStatusBadge(report.status)}</td>
                          <td>{report.notes}</td>
                          <td>
                            <Button variant="outline-primary" size="sm">
                              View
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Dashboard;