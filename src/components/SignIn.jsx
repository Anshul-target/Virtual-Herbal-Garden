import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

const SignIn = ({ onSwitchToSignUp }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Sign in form submitted:', formData);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center" style={{ backgroundColor: '#e8f5e8' }}>
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6} xl={5}>
            {/* Header */}
            <div className="text-center mb-4">
              <div className="d-flex align-items-center justify-content-center mb-3">
                <div className="me-2" style={{ fontSize: '24px', color: '#28a745' }}>🌿</div>
                <h2 className="mb-0" style={{ color: '#333', fontWeight: '600' }}>HerbalGarden</h2>
              </div>
              <h3 className="mb-2" style={{ color: '#333', fontWeight: '700' }}>Welcome Back</h3>
              <p className="text-muted">Continue your herbal journey</p>
            </div>

            {/* Form Card */}
            <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
              <Card.Body className="p-4">
                <h4 className="text-center mb-3" style={{ color: '#333', fontWeight: '600' }}>Sign In</h4>
                <p className="text-center text-muted mb-4">Enter your credentials to access your garden</p>

                <Form onSubmit={handleSubmit}>
                  {/* Email Field */}
                  <div className="mb-3">
                    <Form.Label className="text-muted small">Email</Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        style={{ 
                          paddingLeft: '40px',
                          border: '1px solid #e0e0e0',
                          borderRadius: '8px',
                          backgroundColor: '#f8f9fa'
                        }}
                      />
                      <span 
                        className="position-absolute text-muted"
                        style={{ left: '12px', top: '50%', transform: 'translateY(-50%)' }}
                      >
                        ✉️
                      </span>
                    </div>
                  </div>

                  {/* Password Field */}
                  <div className="mb-3">
                    <Form.Label className="text-muted small">Password</Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleInputChange}
                        style={{ 
                          paddingLeft: '40px',
                          paddingRight: '40px',
                          border: '1px solid #e0e0e0',
                          borderRadius: '8px',
                          backgroundColor: '#f8f9fa'
                        }}
                      />
                      <span 
                        className="position-absolute text-muted"
                        style={{ left: '12px', top: '50%', transform: 'translateY(-50%)' }}
                      >
                        🔒
                      </span>
                      <button
                        type="button"
                        className="position-absolute border-0 bg-transparent text-muted"
                        style={{ right: '12px', top: '50%', transform: 'translateY(-50%)' }}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? '🙈' : '👁️'}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me and Forgot Password */}
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <Form.Check
                      type="checkbox"
                      name="rememberMe"
                      id="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                      label="Remember me"
                    />
                    <a href="#" style={{ color: '#28a745', textDecoration: 'none', fontSize: '14px' }}>
                      Forgot password?
                    </a>
                  </div>

                  {/* Sign In Button */}
                  <Button
                    type="submit"
                    className="w-100 mb-3"
                    style={{
                      backgroundColor: '#28a745',
                      borderColor: '#28a745',
                      borderRadius: '8px',
                      padding: '12px',
                      fontWeight: '600'
                    }}
                  >
                    Sign In
                  </Button>

                  {/* Divider */}
                  <div className="text-center mb-3">
                    <span className="text-muted small">OR CONTINUE WITH</span>
                  </div>

                  {/* Social Login Buttons */}
                  <Row className="mb-4">
                    <Col xs={6}>
                      <Button
                        variant="outline-secondary"
                        className="w-100"
                        style={{ borderRadius: '8px', padding: '10px' }}
                      >
                        <span className="me-2">G</span> Google
                      </Button>
                    </Col>
                    <Col xs={6}>
                      <Button
                        variant="outline-secondary"
                        className="w-100"
                        style={{ borderRadius: '8px', padding: '10px' }}
                      >
                        <span className="me-2">🐦</span> Twitter
                      </Button>
                    </Col>
                  </Row>

                  {/* Sign Up Link */}
                  <div className="text-center">
                    <span className="text-muted">Don't have an account? </span>
                    <button
                      type="button"
                      className="btn btn-link p-0"
                      style={{ color: '#28a745', textDecoration: 'none' }}
                      onClick={onSwitchToSignUp}
                    >
                      Sign up here
                    </button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default SignIn;