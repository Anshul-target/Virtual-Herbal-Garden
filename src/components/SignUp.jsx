import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

const SignUp = ({ onSwitchToSignIn }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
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
    console.log('Sign up form submitted:', formData);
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
              <h3 className="mb-2" style={{ color: '#333', fontWeight: '700' }}>Join Our Garden</h3>
              <p className="text-muted">Start your herbal wellness journey today</p>
            </div>

            {/* Form Card */}
            <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
              <Card.Body className="p-4">
                <h4 className="text-center mb-3" style={{ color: '#333', fontWeight: '600' }}>Create Account</h4>
                <p className="text-center text-muted mb-4">Enter your details to grow with us</p>

                <Form onSubmit={handleSubmit}>
                  {/* Name Fields */}
                  <Row className="mb-3">
                    <Col xs={6}>
                      <Form.Label className="text-muted small">First Name</Form.Label>
                      <div className="position-relative">
                        <Form.Control
                          type="text"
                          name="firstName"
                          placeholder="John"
                          value={formData.firstName}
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
                          👤
                        </span>
                      </div>
                    </Col>
                    <Col xs={6}>
                      <Form.Label className="text-muted small">Last Name</Form.Label>
                      <div className="position-relative">
                        <Form.Control
                          type="text"
                          name="lastName"
                          placeholder="Doe"
                          value={formData.lastName}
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
                          👤
                        </span>
                      </div>
                    </Col>
                  </Row>

                  {/* Email Field */}
                  <div className="mb-3">
                    <Form.Label className="text-muted small">Email</Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="john@example.com"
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
                        placeholder="Create a strong password"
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

                  {/* Confirm Password Field */}
                  <div className="mb-3">
                    <Form.Label className="text-muted small">Confirm Password</Form.Label>
                    <div className="position-relative">
                      <Form.Control
                        type={showConfirmPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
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
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? '🙈' : '👁️'}
                      </button>
                    </div>
                  </div>

                  {/* Terms Agreement */}
                  <div className="mb-4">
                    <Form.Check
                      type="checkbox"
                      name="agreeToTerms"
                      id="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onChange={handleInputChange}
                      label={
                        <span>
                          I agree to the{' '}
                          <a href="#" style={{ color: '#28a745', textDecoration: 'none' }}>
                            Terms of Service
                          </a>
                          {' '}and{' '}
                          <a href="#" style={{ color: '#28a745', textDecoration: 'none' }}>
                            Privacy Policy
                          </a>
                        </span>
                      }
                    />
                  </div>

                  {/* Create Account Button */}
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
                    Create Account
                  </Button>

                  {/* Divider */}
                  <div className="text-center mb-3">
                    <span className="text-muted small">OR SIGN UP WITH</span>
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

                  {/* Sign In Link */}
                  <div className="text-center">
                    <span className="text-muted">Already have an account? </span>
                    <button
                      type="button"
                      className="btn btn-link p-0"
                      style={{ color: '#28a745', textDecoration: 'none' }}
                      onClick={onSwitchToSignIn}
                    >
                      Sign in here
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

export default SignUp;