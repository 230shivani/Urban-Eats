// InvoicePDF.js
import jsPDF from "jspdf";

const InvoicePDF = ({ order }: { order: any }) => {
  const generatePDF = () => {
    const doc = new jsPDF();

    // Header
    doc.setFontSize(20);
    doc.text("Meal 24x7", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.text("123 Food Street, Noida, Uttar Pradesh 456001", 105, 28, { align: "center" });
    doc.text("+91-9669787936", 105, 34, { align: "center" });

    //Invoice Info
    doc.setFontSize(12);
    doc.text(`Invoice ID: ${order.order_id}`, 14, 50);
    doc.text(`Print Date: ${new Date().toLocaleDateString()}`, 150, 56);
    doc.text(`Customer Name: ${order.name}`, 14, 56);
    doc.text(`Order Date: ${new Date(order.order_date).toLocaleDateString()}`, 150, 50);
    
    // Table Header
    const startY = 75;
    doc.line(14, startY - 5, 196, startY - 5); // top line
    doc.text("Item", 16, startY);
    doc.text("Qty", 100, startY);
    doc.text("Price", 130, startY);
    doc.text("Total", 170, startY);
    doc.line(14, startY + 2, 196, startY + 2); // under header

    // Table Rows
    let currentY = startY + 10;
    order.items.forEach((item: any) => {
      doc.text(item.dish_name, 16, currentY);
      doc.text(item.quantity.toString(), 100, currentY);
      doc.text(item.discounted_price.toString(), 130, currentY);
      doc.text((item.discounted_price * item.quantity).toString(), 170, currentY);
      currentY += 8;
    });

    // 💰 Total
    doc.line(14, currentY + 2, 196, currentY + 2);
    currentY += 10;
    doc.setFontSize(14);
    doc.text(`Total: ${order.payableAmount}`, 170, currentY);

    // 🖋 Footer
    doc.setFontSize(10);
    doc.text("Thank you for dining with us!", 105, 285, { align: "center" });
    doc.text("Visit again!", 105, 290, { align: "center" });

    const pdfBlob = doc.output("blob");
    const pdfUrl = URL.createObjectURL(pdfBlob);
    window.open(pdfUrl);
  };

  return (
    <div className="text-center">
      <button
        onClick={generatePDF}
        className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
      >
        Print Invoice
      </button>
    </div>
  );
};

export default InvoicePDF;