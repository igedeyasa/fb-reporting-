import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Tabs, Tab } from 'react-bootstrap';
import DigitalClock from '../components/DigitalClock';
import AnalogClock from '../components/AnalogClock';
import './ClockPage.css';

function ClockPage() {
  const [selectedClocks, setSelectedClocks] = useState([
    'Asia/Jakarta',
    'America/New_York',
    'Europe/London'
  ]);

  const availableTimezones = [
    { name: 'Jakarta (WIB)', timezone: 'Asia/Jakarta' },
    { name: 'Bangkok (ICT)', timezone: 'Asia/Bangkok' },
    { name: 'Singapore (SGT)', timezone: 'Asia/Singapore' },
    { name: 'Tokyo (JST)', timezone: 'Asia/Tokyo' },
    { name: 'Dubai (GST)', timezone: 'Asia/Dubai' },
    { name: 'London (GMT)', timezone: 'Europe/London' },
    { name: 'Paris (CET)', timezone: 'Europe/Paris' },
    { name: 'New York (EST)', timezone: 'America/New_York' },
    { name: 'Los Angeles (PST)', timezone: 'America/Los_Angeles' },
    { name: 'Sydney (AEDT)', timezone: 'Australia/Sydney' }
  ];

  const toggleClock = (timezone) => {
    setSelectedClocks(prev =>
      prev.includes(timezone)
        ? prev.filter(tz => tz !== timezone)
        : [...prev, timezone]
    );
  };

  return (
    <div className="clock-page-container">
      <Container fluid className="py-5">
        <Row className="mb-5">
          <Col md={12}>
            <div className="text-center">
              <h1 className="fw-bold display-4">🕐 World Clock</h1>
              <p className="text-muted fs-5">Display current time in different time zones</p>
            </div>
          </Col>
        </Row>

        <Tabs defaultActiveKey="digital" className="mb-5 clock-tabs">
          {/* Digital Clock Tab */}
          <Tab eventKey="digital" title="📊 Digital Clock" className="tab-content">
            <DigitalClock />
          </Tab>

          {/* Analog Clock Tab */}
          <Tab eventKey="analog" title="🕰️ Analog Clock" className="tab-content">
            <div className="analog-container">
              <div className="analog-grid">
                {availableTimezones.slice(0, 6).map((tz) => (
                  <div key={tz.timezone} className="analog-card">
                    <h4 className="text-center mb-3">{tz.name}</h4>
                    <AnalogClock timezone={tz.timezone} />
                  </div>
                ))}
              </div>
            </div>
          </Tab>

          {/* Custom Clock Selection Tab */}
          <Tab eventKey="custom" title="⚙️ Custom Selection" className="tab-content">
            <Row className="mb-5">
              <Col md={12}>
                <Card className="selection-card">
                  <Card.Header className="bg-light fw-bold">
                    Select Timezones to Display
                  </Card.Header>
                  <Card.Body>
                    <Row>
                      {availableTimezones.map((tz) => (
                        <Col xs={12} sm={6} md={4} lg={3} key={tz.timezone} className="mb-3">
                          <Button
                            variant={selectedClocks.includes(tz.timezone) ? 'primary' : 'outline-primary'}
                            className="w-100"
                            onClick={() => toggleClock(tz.timezone)}
                          >
                            {selectedClocks.includes(tz.timezone) ? '✓ ' : ''}
                            {tz.name}
                          </Button>
                        </Col>
                      ))}
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            {/* Display Selected Clocks */}
            {selectedClocks.length > 0 && (
              <Row className="mt-5">
                <Col md={12}>
                  <h3 className="mb-4">Your Selected Clocks</h3>
                  <div className="custom-clocks-grid">
                    {selectedClocks.map((timezone) => {
                      const tzInfo = availableTimezones.find(tz => tz.timezone === timezone);
                      return (
                        <div key={timezone} className="custom-clock-card">
                          <h5>{tzInfo?.name}</h5>
                          <AnalogClock timezone={timezone} />
                        </div>
                      );
                    })}
                  </div>
                </Col>
              </Row>
            )}
          </Tab>
        </Tabs>
      </Container>
    </div>
  );
}

export default ClockPage;