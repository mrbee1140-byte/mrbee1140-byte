export type FundingStatus = "อนุมัติ" | "รอพิจารณา" | "ปฏิเสธ";
export type FundingCategory = "วิจัย" | "พัฒนาบุคลากร" | "โครงสร้างพื้นฐาน" | "นวัตกรรม" | "สาธารณประโยชน์";

export interface FundingRequest {
  id: string;
  projectName: string;
  applicant: string;
  department: string;
  category: FundingCategory;
  requestedAmount: number;
  approvedAmount: number | null;
  status: FundingStatus;
  submittedDate: string;
  updatedDate: string;
}

export const fundingRequests: FundingRequest[] = [
  { id: "FR-001", projectName: "ระบบ AI วินิจฉัยโรค", applicant: "ดร.สมชาย ใจดี", department: "คณะแพทยศาสตร์", category: "นวัตกรรม", requestedAmount: 2500000, approvedAmount: 2200000, status: "อนุมัติ", submittedDate: "2026-01-05", updatedDate: "2026-02-10" },
  { id: "FR-002", projectName: "พัฒนาหลักสูตรออนไลน์", applicant: "อาจารย์สุภา วงศ์ทอง", department: "คณะศึกษาศาสตร์", category: "พัฒนาบุคลากร", requestedAmount: 800000, approvedAmount: 800000, status: "อนุมัติ", submittedDate: "2026-01-10", updatedDate: "2026-02-15" },
  { id: "FR-003", projectName: "ก่อสร้างห้องปฏิบัติการ", applicant: "รศ.ดร.ประเสริฐ มั่นคง", department: "คณะวิทยาศาสตร์", category: "โครงสร้างพื้นฐาน", requestedAmount: 5000000, approvedAmount: null, status: "รอพิจารณา", submittedDate: "2026-01-15", updatedDate: "2026-01-15" },
  { id: "FR-004", projectName: "วิจัยพลังงานทดแทน", applicant: "ดร.วิมล สมใจ", department: "คณะวิศวกรรมศาสตร์", category: "วิจัย", requestedAmount: 3200000, approvedAmount: 3200000, status: "อนุมัติ", submittedDate: "2026-01-20", updatedDate: "2026-03-01" },
  { id: "FR-005", projectName: "โครงการปลูกป่าชุมชน", applicant: "นายธนวัฒน์ สีเขียว", department: "คณะเกษตรศาสตร์", category: "สาธารณประโยชน์", requestedAmount: 1200000, approvedAmount: null, status: "ปฏิเสธ", submittedDate: "2026-01-22", updatedDate: "2026-02-20" },
  { id: "FR-006", projectName: "ระบบจัดการข้อมูลสุขภาพ", applicant: "ดร.นภา รักษ์ดี", department: "คณะสาธารณสุข", category: "นวัตกรรม", requestedAmount: 1800000, approvedAmount: null, status: "รอพิจารณา", submittedDate: "2026-02-01", updatedDate: "2026-02-01" },
  { id: "FR-007", projectName: "ทุนอบรมต่างประเทศ", applicant: "อาจารย์กมล เรียนรู้", department: "คณะบริหารธุรกิจ", category: "พัฒนาบุคลากร", requestedAmount: 600000, approvedAmount: 500000, status: "อนุมัติ", submittedDate: "2026-02-05", updatedDate: "2026-03-10" },
  { id: "FR-008", projectName: "วิจัยการเปลี่ยนแปลงภูมิอากาศ", applicant: "ศ.ดร.ชลิตา พงษ์ศรี", department: "คณะสิ่งแวดล้อม", category: "วิจัย", requestedAmount: 4500000, approvedAmount: null, status: "รอพิจารณา", submittedDate: "2026-02-10", updatedDate: "2026-02-10" },
  { id: "FR-009", projectName: "พัฒนาแอปพลิเคชันชุมชน", applicant: "นายปิยะ ดิจิตอล", department: "คณะเทคโนโลยีสารสนเทศ", category: "นวัตกรรม", requestedAmount: 950000, approvedAmount: null, status: "ปฏิเสธ", submittedDate: "2026-02-12", updatedDate: "2026-03-05" },
  { id: "FR-010", projectName: "ศูนย์ฝึกอบรมนวัตกรรม", applicant: "รศ.กานดา สร้างสรรค์", department: "คณะวิศวกรรมศาสตร์", category: "โครงสร้างพื้นฐาน", requestedAmount: 7500000, approvedAmount: 7000000, status: "อนุมัติ", submittedDate: "2026-02-15", updatedDate: "2026-04-01" },
  { id: "FR-011", projectName: "โครงการอาหารกลางวันนักเรียน", applicant: "นางสาวลดา ห่วงใย", department: "คณะศึกษาศาสตร์", category: "สาธารณประโยชน์", requestedAmount: 450000, approvedAmount: 450000, status: "อนุมัติ", submittedDate: "2026-02-18", updatedDate: "2026-03-15" },
  { id: "FR-012", projectName: "วิจัยยาต้านมะเร็ง", applicant: "ศ.ดร.มานะ ชีวิต", department: "คณะเภสัชศาสตร์", category: "วิจัย", requestedAmount: 6000000, approvedAmount: null, status: "รอพิจารณา", submittedDate: "2026-03-01", updatedDate: "2026-03-01" },
];

export const monthlyData = [
  { month: "ม.ค.", requests: 4, amount: 11500000, approved: 6200000 },
  { month: "ก.พ.", requests: 6, amount: 16300000, approved: 7500000 },
  { month: "มี.ค.", requests: 2, amount: 6450000, approved: 0 },
  { month: "เม.ย.", requests: 0, amount: 0, approved: 7000000 },
];

export const categoryData = [
  { name: "วิจัย", value: 3, amount: 13700000, color: "#6366f1" },
  { name: "พัฒนาบุคลากร", value: 2, amount: 1400000, color: "#22c55e" },
  { name: "โครงสร้างพื้นฐาน", value: 2, amount: 12500000, color: "#f59e0b" },
  { name: "นวัตกรรม", value: 3, amount: 5250000, color: "#3b82f6" },
  { name: "สาธารณประโยชน์", value: 2, amount: 1650000, color: "#ec4899" },
];
