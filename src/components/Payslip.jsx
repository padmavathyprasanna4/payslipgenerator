import React, { useState } from 'react';
import './Payslip.css';
import { useNavigate } from 'react-router-dom';
import Pdf from './Pdf.jsx';
import logo from '../assets/vetrilogo.jpg'; // Import your logo image

function Payslip() {
  const navigate = useNavigate();

  // State variables to store form data (earnings, deductions, employee details)
  const [employeeDetails, setEmployeeDetails] = useState({
    name: '',
    employeeId: '',
    payPeriod: '',
    payDate: '',
  });
  const [earnings, setEarnings] = useState({ basic: '', hra: '' });
  const [deductions, setDeductions] = useState({ tax: '', pf: '' });
  const [errors, setErrors] = useState({});
  const [grossEarnings, setGrossEarnings] = useState(0);
  const [totalDeductions, setTotalDeductions] = useState(0);
  const [netPayable, setNetPayable] = useState(0);
  const [showPayslip, setShowPayslip] = useState(false);

  // Handle logout
  const handleLogout = () => {
    navigate('/');
  };

  // Form validation
  const validateForm = () => {
    const validationErrors = {};
    let isValid = true;

    // Validate employee details
    if (!employeeDetails.name) {
      validationErrors.name = 'Employee Name is required.';
      isValid = false;
    }
    if (!employeeDetails.employeeId || isNaN(employeeDetails.employeeId)) {
      validationErrors.employeeId = 'Employee ID is required and must be a number.';
      isValid = false;
    }
    if (!employeeDetails.payPeriod) {
      validationErrors.payPeriod = 'Pay Period is required.';
      isValid = false;
    }
    if (!employeeDetails.payDate) {
      validationErrors.payDate = 'Pay Date is required.';
      isValid = false;
    }

    // Validate earnings (Basic and House Rent Allowance)
    if (!earnings.basic || earnings.basic <= 0) {
      validationErrors.basic = 'Basic salary is required and must be positive.';
      isValid = false;
    }
    if (!earnings.hra || earnings.hra <= 0) {
      validationErrors.hra = 'House Rent Allowance is required and must be positive.';
      isValid = false;
    }

    // Validate deductions (Income Tax and Provident Fund)
    if (!deductions.tax || deductions.tax < 0) {
      validationErrors.tax = 'Income Tax is required and must be positive or zero.';
      isValid = false;
    }
    if (!deductions.pf || deductions.pf < 0) {
      validationErrors.pf = 'Provident Fund is required and must be positive or zero.';
      isValid = false;
    }

    setErrors(validationErrors);
    return isValid;
  };

  // Handle form submission
  const handleSubmit = () => {
    if (validateForm()) {
      // Calculate values if the form is valid
      const newGrossEarnings = parseFloat(earnings.basic) + parseFloat(earnings.hra);
      const newTotalDeductions = parseFloat(deductions.tax) + parseFloat(deductions.pf);
      const newNetPayable = newGrossEarnings - newTotalDeductions;

      setGrossEarnings(newGrossEarnings);
      setTotalDeductions(newTotalDeductions);
      setNetPayable(newNetPayable);
      setShowPayslip(true); // Show the filled payslip
    }
  };

  return (
    <div className="payslip-container">
      <div className="header">
        {/* Displaying the logo */}
        <div className="logo">
          <img src={logo} alt="Company Logo" />
        </div>
        <div className="address">No2, Surandai, Thenkasi - 546678, India</div>
        <button onClick={handleLogout} className="logout-button">Logout</button>
      </div>

      {/* Form Section for Employee Details, Earnings, and Deductions */}
      {!showPayslip && (
        <div className="employee-info">
          <div className="info">
            {/* Employee details form */}
            <div className="form-group">
              <label>Employee Name: </label>
              <input
                type="text"
                value={employeeDetails.name}
                onChange={(e) =>
                  setEmployeeDetails({ ...employeeDetails, name: e.target.value })
                }
              />
              {errors.name && <span className="error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>Employee ID: </label>
              <input
                type="text"
                value={employeeDetails.employeeId}
                onChange={(e) =>
                  setEmployeeDetails({ ...employeeDetails, employeeId: e.target.value })
                }
              />
              {errors.employeeId && <span className="error">{errors.employeeId}</span>}
            </div>

            <div className="form-group">
              <label>Pay Period: </label>
              <input
                type="text"
                value={employeeDetails.payPeriod}
                onChange={(e) =>
                  setEmployeeDetails({ ...employeeDetails, payPeriod: e.target.value })
                }
              />
              {errors.payPeriod && <span className="error">{errors.payPeriod}</span>}
            </div>

            <div className="form-group">
              <label>Pay Date: </label>
              <input
                type="date"
                value={employeeDetails.payDate}
                onChange={(e) =>
                  setEmployeeDetails({ ...employeeDetails, payDate: e.target.value })
                }
              />
              {errors.payDate && <span className="error">{errors.payDate}</span>}
            </div>

            {/* Earnings Section */}
            <div className="form-group">
              <label>Basic: </label>
              <input
                type="number"
                value={earnings.basic}
                onChange={(e) => setEarnings({ ...earnings, basic: e.target.value })}
              />
              {errors.basic && <span className="error">{errors.basic}</span>}
            </div>

            <div className="form-group">
              <label>House Rent Allowance: </label>
              <input
                type="number"
                value={earnings.hra}
                onChange={(e) => setEarnings({ ...earnings, hra: e.target.value })}
              />
              {errors.hra && <span className="error">{errors.hra}</span>}
            </div>

            {/* Deductions Section */}
            <div className="form-group">
              <label>Income Tax: </label>
              <input
                type="number"
                value={deductions.tax}
                onChange={(e) => setDeductions({ ...deductions, tax: e.target.value })}
              />
              {errors.tax && <span className="error">{errors.tax}</span>}
            </div>

            <div className="form-group">
              <label>Provident Fund: </label>
              <input
                type="number"
                value={deductions.pf}
                onChange={(e) => setDeductions({ ...deductions, pf: e.target.value })}
              />
              {errors.pf && <span className="error">{errors.pf}</span>}
            </div>

            {/* Submit Button */}
            <button onClick={handleSubmit} className="submit-button">
              Generate Payslip
            </button>
          </div>
        </div>
      )}

      {/* Display Payslip once Form is Filled */}
      {showPayslip && (
        <div className="generated-payslip">
          <h2>Payslip For the Month of {employeeDetails.payPeriod}</h2>
          <div className="employee-summary">
            <div><strong>Employee Name:</strong> {employeeDetails.name}</div>
            <div><strong>Employee ID:</strong> {employeeDetails.employeeId}</div>
            <div><strong>Pay Date:</strong> {employeeDetails.payDate}</div>
          </div>

          <div className="earnings-section">
            <div className="section-title">Earnings</div>
            <div>Basic: ₹{earnings.basic}</div>
            <div>House Rent Allowance: ₹{earnings.hra}</div>
            <div><strong>Gross Earnings: ₹{grossEarnings}</strong></div>
          </div>

          <div className="deductions-section">
            <div className="section-title">Deductions</div>
            <div>Income Tax: ₹{deductions.tax}</div>
            <div>Provident Fund: ₹{deductions.pf}</div>
            <div><strong>Total Deductions: ₹{totalDeductions}</strong></div>
          </div>

          <div className="net-payable">
            <div><strong>Total Net Payable: ₹{netPayable}</strong></div>
            <div>Amount in Words: Indian Rupee {netPayable} Only</div>
          </div>

          {/* Generate PDF Button */}
          <Pdf earnings={earnings} deductions={deductions} netPayable={netPayable} employeeDetails={employeeDetails} />
        </div>
      )}
    </div>
  );
}

export default Payslip;
