import React from 'react';
import { jsPDF } from 'jspdf';

// Base64-encoded custom font (replace this with your actual Base64 string)
const customFontBase64 = "YOUR_BASE64_ENCODED_FONT"; // Add your Base64 string here

function Pdf({ earnings, deductions, netPayable, employeeDetails }) {
  const generatePdf = () => {
    const doc = new jsPDF();

    // Add custom font (Base64 string)
    doc.addFont(customFontBase64, 'RobotoCustom', 'normal'); // 'RobotoCustom' is the font name you can use

    // Set font to the custom font
    doc.setFont('RobotoCustom', 'normal');

    // Title - Payslip for the Month
    doc.setFontSize(16);
    doc.text('Payslip for the Month of ' + employeeDetails.payPeriod, 20, 20);

    // Company Details
    doc.setFontSize(12);
    doc.text('Vetri Technology Solutions', 20, 30);
    doc.text('No2, Surandai Thenkasi - 546678, India', 20, 40);

    // Employee Details
    doc.text('Employee Name: ' + employeeDetails.name, 20, 50);
    doc.text('Employee ID: ' + employeeDetails.employeeId, 20, 60);
    doc.text('Pay Date: ' + employeeDetails.payDate, 20, 70);

    // Net Pay Section (right-aligned)
    doc.setFontSize(14);
    doc.text('Total Net Pay:', 140, 50);
    doc.setFontSize(16);
    doc.text('₹ ' + netPayable, 170, 50);

    // Earnings Section
    doc.setFontSize(12);
    doc.text('Earnings:', 20, 90);
    doc.text('Amount', 140, 90);
    doc.text('Basic: ₹' + earnings.basic, 20, 100);
    doc.text('House Rent Allowance: ₹' + earnings.hra, 20, 110);
    doc.text('Gross Earnings: ₹' + (parseFloat(earnings.basic) + parseFloat(earnings.hra)), 20, 120);

    // Deductions Section
    doc.text('Deductions:', 20, 140);
    doc.text('Amount', 140, 140);
    doc.text('Income Tax: ₹' + deductions.tax, 20, 150);
    doc.text('Provident Fund: ₹' + deductions.pf, 20, 160);
    doc.text('Total Deductions: ₹' + (parseFloat(deductions.tax) + parseFloat(deductions.pf)), 20, 170);

    // Total Net Payable Section
    doc.setFontSize(12);
    doc.text('TOTAL NET PAYABLE:', 20, 200);
    doc.setFontSize(14);
    doc.text('₹ ' + netPayable, 140, 200);

    // Amount in Words
    doc.setFontSize(12);
    doc.text('Amount In Words: Indian Rupee ' + netPayable + ' Only', 20, 210);

    // Footer
    doc.setFontSize(10);
    doc.text('-- This is a system-generated document --', 20, 230);

    // Save PDF
    doc.save('payslip.pdf');
  };

  return (
    <button onClick={generatePdf}>Download Payslip</button>
  );
}

export default Pdf;
