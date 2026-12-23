import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export interface DonorPdfItem {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  bloodGroup: string;
  district: string;
  upazila: string;
}

export function exportDonorsToPdf(
  donors: DonorPdfItem[],
  filters: { bloodGroup?: string; district?: string; upazila?: string },
) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

  doc.setFillColor(73, 55, 71);
  doc.rect(0, 0, 210, 28, "F");

  doc.setTextColor(248, 241, 239);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("RedPulse - Donor Search Results", 14, 13);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Every Drop Matters. | Voluntary Blood Donor Directory", 14, 21);

  doc.setTextColor(48, 40, 50);
  doc.setFontSize(10);
  const summary = [
    `Blood Group: ${filters.bloodGroup || "Any"}`,
    `District: ${filters.district || "Any"}`,
    `Upazila: ${filters.upazila || "Any"}`,
    `Total Found: ${donors.length}`,
  ].join("   |   ");
  doc.text(summary, 14, 37);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 43);

  autoTable(doc, {
    startY: 49,
    head: [["#", "Name", "Blood Group", "District", "Upazila", "Email", "Phone"]],
    body: donors.map((donor, idx) => [
      String(idx + 1),
      donor.name,
      donor.bloodGroup,
      donor.district || "—",
      donor.upazila || "—",
      donor.email,
      donor.phone || "—",
    ]),
    headStyles: {
      fillColor: [153, 27, 27],
      textColor: [255, 255, 255],
      fontStyle: "bold",
    },
    alternateRowStyles: {
      fillColor: [248, 241, 239],
    },
    styles: {
      fontSize: 8.5,
      cellPadding: 2.5,
    },
  });

  doc.save(`redpulse-donors-${Date.now()}.pdf`);
}