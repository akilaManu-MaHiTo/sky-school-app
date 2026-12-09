import React from "react";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Card,
  CardContent,
  Chip,
  Stack,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import HomeIcon from "@mui/icons-material/Home";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import KeyIcon from "@mui/icons-material/Key";
import SchoolIcon from "@mui/icons-material/School";
import BookmarkAddedIcon from "@mui/icons-material/BookmarkAdded";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import AddTaskIcon from "@mui/icons-material/AddTask";
import StoreIcon from "@mui/icons-material/Store";
import DvrIcon from "@mui/icons-material/Dvr";
import NotificationImportantIcon from "@mui/icons-material/NotificationImportant";
import CastForEducationIcon from "@mui/icons-material/CastForEducation";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import InfoIcon from "@mui/icons-material/Info";
import TipsAndUpdatesIcon from "@mui/icons-material/TipsAndUpdates";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import registrationVideoThumbnail from "../../assets/pic2.jpg";
import PermissionWrapper from "../../components/PermissionWrapper";
import { PermissionKeys } from "../Administration/SectionList";
import useCurrentUser from "../../hooks/useCurrentUser";
import ReactPlayer from "react-player";

interface HelpManual {
  label: string;
  fileName: string;
}

const manualFiles = import.meta.glob<string>(
  [
    "../../assets/manuals/2. Teacher Manual/Teacher_Logging_English.pdf",
    "../../assets/manuals/2. Teacher Manual/Teacher_Logging Sinhala.pdf",
    "../../assets/manuals/3. Student Manual/Student_Logging English.pdf",
    "../../assets/manuals/3. Student Manual/Student_Logging Sinhala.pdf",
    "../../assets/manuals/4. Parents Manual/Parent Logging_English.pdf",
    "../../assets/manuals/4. Parents Manual/Parent_Logging_Sinhala.pdf",
    "../../assets/manuals/5. guest user role chnge/Guest User_User Access_English.pdf",
    "../../assets/manuals/5. guest user role chnge/Guest User_User_Access_Sinhala.pdf",
    "../../assets/manuals/6. page Access/Page_Access_English.pdf",
    "../../assets/manuals/6. page Access/Page_Access_Sinhala.pdf",
    "../../assets/manuals/7. class teacher assign/Class_Teacher_Assignment_English.pdf",
    "../../assets/manuals/7. class teacher assign/Class_Teacher_Assignment_Sinhala.pdf",
    "../../assets/manuals/8. payment category/Payment_Categories_English.pdf",
    "../../assets/manuals/8. payment category/Payment_Categories_Sinhala.pdf",
    "../../assets/manuals/9. service charge/Student_Service_Charges_English.pdf",
    "../../assets/manuals/9. service charge/Student_Service_Charges_Sinhala.pdf",
    "../../assets/manuals/10. student notification/Student_Notifications_English.pdf",
    "../../assets/manuals/10. student notification/Student_Notifications_Sinhala.pdf",
    "../../assets/manuals/11. student add teacher record/Student_Teacher_Academic_Record_Input_English (1).pdf",
    "../../assets/manuals/11. student add teacher record/Student_Teacher_Academic_Record_Input_Sinhala.pdf",
    "../../assets/manuals/12. view teacher record/View Teacher_Work_Records_English.pdf",
    "../../assets/manuals/12. view teacher record/View Teacher_Work_Records_Sinhala.pdf",
    "../../assets/manuals/13. marks entry/Marks_Entry_English.pdf",
    "../../assets/manuals/13. marks entry/Marks_Entry_Sinhala.pdf",
    "../../assets/manuals/14. admin report/Admin_All_Reports_English.pdf",
    "../../assets/manuals/14. admin report/Admin_All_Reports_Sinhala.pdf",
    "../../assets/manuals/15. Principal Report/Principal Reports_English.pdf",
    "../../assets/manuals/15. Principal Report/Principal Reports_Sinhala.pdf",
    "../../assets/manuals/16. Teacher Report/Teacher Reports_English.pdf",
    "../../assets/manuals/16. Teacher Report/Teacher Reports_Sinhala.pdf",
    "../../assets/manuals/17. Parent Report/Parent Report_English.pdf",
    "../../assets/manuals/17. Parent Report/Parent Report_Sinhala.pdf",
    "../../assets/manuals/18. Principal Mark Entering Monitoring/Marks Entry Monitoring_English.pdf",
    "../../assets/manuals/18. Principal Mark Entering Monitoring/Marks Entry Monitoring_Sinhala.pdf",
  ],
  { eager: true, query: "?url", import: "default" }
);

const registrationVideos = [
  {
    title: "Student registration",
    fileName: "1. Student Registation.mp4",
  },
  {
    title: "Teacher registration",
    fileName: "2. Teacher Registation.mp4",
  },
  {
    title: "Parent registration",
    fileName: "3. Parent Registation.mp4",
  },
];

const videoFiles = import.meta.glob<string>(
  "../../assets/manuals/1. Registation Video/*.mp4",
  { eager: true, query: "?url", import: "default" }
);

const getAssetUrl = (
  assets: Record<string, string>,
  fileName: string
): string | undefined =>
  Object.entries(assets).find(([path]) => path.endsWith(`/${fileName}`))?.[1];

interface HelpSection {
  title: string;
  icon: React.ReactNode;
  description: string;
  features: string[];
  tips: string[];
  accessKey: PermissionKeys;
  manuals?: HelpManual[];
}

interface HelpCategory {
  category: string;
  categoryIcon: React.ReactNode;
  accessKeys: PermissionKeys[];
  sections: HelpSection[];
}

const helpData: HelpCategory[] = [
  {
    category: "Home",
    categoryIcon: <HomeIcon />,
    accessKeys: [PermissionKeys.INSIGHT_VIEW],
    sections: [
      {
        title: "Home Page",
        icon: <HomeIcon fontSize="small" />,
        description:
          "The Home Page serves as your central hub and landing page after logging into the Sky School App. It provides a personalized welcome message and displays your school's logo. This page offers quick access to real-time insights about the school's operations and serves as the starting point for navigating to other sections of the application.",
        features: [
          "Personalized welcome message with your name",
          "School logo display",
          "Quick overview of school insights",
          "Easy navigation to all app sections",
        ],
        tips: [
          "Use the sidebar menu to navigate to different sections",
          "Check this page regularly for important updates",
          "The home page is customized based on your role and permissions",
        ],
        manuals: [
          { label: "Student guide (English)", fileName: "Student_Logging English.pdf" },
          { label: "Teacher guide (English)", fileName: "Teacher_Logging_English.pdf" },
          { label: "Parent guide (English)", fileName: "Parent Logging_English.pdf" },
          { label: "Parent guide (Sinhala)", fileName: "Parent_Logging_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.INSIGHT_VIEW,
      },
    ],
  },
  {
    category: "Dashboard",
    categoryIcon: <DashboardIcon />,
    accessKeys: [
      PermissionKeys.STUDENT_PARENT_DASHBOARD_VIEW,
      PermissionKeys.TEACHERS_DASHBOARD_VIEW,
      PermissionKeys.MANAGEMENT_DASHBOARD_VIEW,
    ],
    sections: [
      {
        title: "Student Dashboard",
        icon: <DashboardIcon fontSize="small" />,
        description:
          "The Student Dashboard is designed for students and their parents to view academic progress, attendance records, and important announcements. It provides a comprehensive overview of the student's educational journey including grades, upcoming assignments, and school events.",
        features: [
          "View academic performance and grades",
          "Track attendance records",
          "Access upcoming assignments and deadlines",
          "View school announcements and events",
          "Monitor overall academic progress",
        ],
        tips: [
          "Check the dashboard regularly for new assignments",
          "Review your grades after each assessment period",
          "Contact your class teacher if you notice any discrepancies",
        ],
        manuals: [
          { label: "Student guide (English)", fileName: "Student_Logging English.pdf" },
          { label: "Student guide (Sinhala)", fileName: "Student_Logging Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.STUDENT_PARENT_DASHBOARD_VIEW,
      },
      {
        title: "Teachers Dashboard",
        icon: <DashboardIcon fontSize="small" />,
        description:
          "The Teachers Dashboard provides educators with tools to manage their classes, track student performance, and access teaching resources. It offers insights into class-wide performance metrics and helps teachers identify students who may need additional support.",
        features: [
          "View assigned classes and students",
          "Track class-wide performance metrics",
          "Access student attendance records",
          "Manage assignments and assessments",
          "View teaching schedule and timetable",
          "Identify students requiring additional support",
        ],
        tips: [
          "Review class performance trends weekly",
          "Use the dashboard to prepare for parent-teacher meetings",
          "Regularly update marks to keep parents informed",
        ],
        manuals: [
          { label: "Teacher guide (English)", fileName: "Teacher_Logging_English.pdf" },
          { label: "Teacher guide (Sinhala)", fileName: "Teacher_Logging Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.TEACHERS_DASHBOARD_VIEW,
      },
      {
        title: "Management Dashboard",
        icon: <DashboardIcon fontSize="small" />,
        description:
          "The Management Dashboard provides school administrators and management staff with a bird's-eye view of the entire institution. It includes comprehensive analytics, staff performance metrics, student enrollment data, and financial summaries to support strategic decision-making.",
        features: [
          "School-wide performance analytics",
          "Staff and teacher performance metrics",
          "Student enrollment and demographic data",
          "Department-wise performance comparison",
          "Resource allocation insights",
          "Strategic planning support tools",
        ],
        tips: [
          "Use filters to drill down into specific departments or grades",
          "Export reports for board meetings and presentations",
          "Monitor trends over academic terms for better planning",
        ],
        manuals: [
          { label: "Administration reports (English)", fileName: "Admin_All_Reports_English.pdf" },
          { label: "Administration reports (Sinhala)", fileName: "Admin_All_Reports_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.MANAGEMENT_DASHBOARD_VIEW,
      },
    ],
  },
  {
    category: "Administration",
    categoryIcon: <PeopleAltIcon />,
    accessKeys: [
      PermissionKeys.ADMIN_USERS_VIEW,
      PermissionKeys.ADMIN_ACCESS_MNG_VIEW,
      PermissionKeys.SCHOOL_SETTINGS_VIEW,
      PermissionKeys.ADD_CLASS_TEACHER_VIEW,
      PermissionKeys.TEACHER_WORK_RECORDS_VIEW,
      PermissionKeys.STUDENT_PROMOTION_VIEW,
    ],
    sections: [
      {
        title: "User Management - All Users",
        icon: <PeopleAltIcon fontSize="small" />,
        description:
          "The All Users section allows administrators to view, manage, and organize all user accounts in the system. This includes students, parents, teachers, and staff members. You can search, filter, edit user information, and manage account statuses from this centralized location.",
        features: [
          "View complete list of all system users",
          "Search and filter users by role, status, or department",
          "Edit user profiles and contact information",
          "Activate or deactivate user accounts",
          "View user activity and login history",
          "Export user data for reporting",
        ],
        tips: [
          "Regularly audit user accounts to maintain security",
          "Use bulk actions for efficient user management",
          "Deactivate accounts of users who have left the institution",
        ],
        manuals: [
          { label: "User access guide (English)", fileName: "Guest User_User Access_English.pdf" },
          { label: "User access guide (Sinhala)", fileName: "Guest User_User_Access_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.ADMIN_USERS_VIEW,
      },
      {
        title: "User Management - Access Management",
        icon: <KeyIcon fontSize="small" />,
        description:
          "Access Management allows administrators to define and manage user roles and permissions. Create custom permission sets, assign roles to users, and control what features and data each user type can access. This ensures proper security and data privacy across the application.",
        features: [
          "Create and manage user roles",
          "Define granular permissions for each role",
          "Assign roles to individual users",
          "View and audit permission assignments",
          "Create custom permission templates",
          "Manage role hierarchies",
        ],
        tips: [
          "Follow the principle of least privilege when assigning permissions",
          "Regularly review and update role permissions",
          "Create role templates for common user types",
        ],
        manuals: [
          { label: "Page access guide (English)", fileName: "Page_Access_English.pdf" },
          { label: "Page access guide (Sinhala)", fileName: "Page_Access_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.ADMIN_ACCESS_MNG_VIEW,
      },
      {
        title: "School Management - School Settings",
        icon: <SchoolIcon fontSize="small" />,
        description:
          "School Settings is the central configuration hub for your institution. Configure school information, academic year settings, grading systems, class structures, and other essential parameters. These settings form the foundation for all other features in the application.",
        features: [
          "Configure school profile and branding",
          "Set up academic year and terms",
          "Define grading systems and scales",
          "Configure class and section structures",
          "Manage school timings and schedules",
          "Set up notification preferences",
        ],
        tips: [
          "Configure school settings before the academic year begins",
          "Update the school logo and branding for a professional appearance",
          "Review grading scales with academic coordinators",
        ],
        manuals: [
          { label: "Payment categories (English)", fileName: "Payment_Categories_English.pdf" },
          { label: "Payment categories (Sinhala)", fileName: "Payment_Categories_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.SCHOOL_SETTINGS_VIEW,
      },
      {
        title: "Staff Management - Add Class Teacher",
        icon: <BookmarkAddedIcon fontSize="small" />,
        description:
          "The Add Class Teacher feature allows administrators to assign teachers to specific classes and sections. This assignment is crucial for proper class management, attendance tracking, and parent-teacher communication. Teachers can be assigned as primary or co-teachers for each class.",
        features: [
          "Assign teachers to classes and sections",
          "Designate primary and co-teachers",
          "View current class-teacher assignments",
          "Transfer teacher assignments between classes",
          "Manage multiple subject assignments",
          "Track teacher workload distribution",
        ],
        tips: [
          "Balance teacher workloads across classes",
          "Assign experienced teachers to challenging classes",
          "Update assignments promptly when staff changes occur",
        ],
        manuals: [
          { label: "Class teacher assignment (English)", fileName: "Class_Teacher_Assignment_English.pdf" },
          { label: "Class teacher assignment (Sinhala)", fileName: "Class_Teacher_Assignment_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.ADD_CLASS_TEACHER_VIEW,
      },
      {
        title: "Staff Management - Teacher Work Records",
        icon: <DvrIcon fontSize="small" />,
        description:
          "Teacher Work Records lets staff review teachers' assigned academic work and workload details.",
        features: [
          "View teacher work record details",
          "Filter records to find relevant assignments",
        ],
        tips: [
          "Review teacher records when confirming academic assignments",
        ],
        manuals: [
          { label: "Teacher work records (English)", fileName: "View Teacher_Work_Records_English.pdf" },
          { label: "Teacher work records (Sinhala)", fileName: "View Teacher_Work_Records_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.TEACHER_WORK_RECORDS_VIEW,
      },
      {
        title: "Student Management - Student Service Charges",
        icon: <StoreIcon fontSize="small" />,
        description:
          "Student Service Charges is used to manage and review service charges assigned to students.",
        features: [
          "View student service charge records",
          "Check charges assigned to students",
        ],
        tips: [
          "Confirm the relevant student and payment category when reviewing a charge",
        ],
        manuals: [
          { label: "Student service charges (English)", fileName: "Student_Service_Charges_English.pdf" },
          { label: "Student service charges (Sinhala)", fileName: "Student_Service_Charges_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.STUDENT_PROMOTION_VIEW,
      },
      {
        title: "Student Management - Student Promotion",
        icon: <FileUploadIcon fontSize="small" />,
        description:
          "The Student Promotion feature facilitates the end-of-year process of moving students to the next grade level. It supports bulk promotions, handles special cases like retention or acceleration, and maintains complete academic history throughout the student's educational journey.",
        features: [
          "Bulk promote students to next grade",
          "Handle retention and acceleration cases",
          "Transfer students between sections",
          "Manage graduation and alumni records",
          "Preserve academic history during promotion",
          "Generate promotion reports and certificates",
        ],
        tips: [
          "Review student performance before bulk promotions",
          "Coordinate with teachers for retention decisions",
          "Complete promotions before the new academic year begins",
        ],
        accessKey: PermissionKeys.STUDENT_PROMOTION_VIEW,
      },
    ],
  },
  {
    category: "Reports",
    categoryIcon: <AssessmentOutlinedIcon />,
    accessKeys: [
      PermissionKeys.STUDENT_PARENT_PARENT_REPORTS_VIEW,
      PermissionKeys.TEACHER_ClASS_REPORTS_VIEW,
      PermissionKeys.TEACHER_STUDENT_REPORTS_VIEW,
      PermissionKeys.MARKS_ENTRY_MONITORING_REPORTS_VIEW,
      PermissionKeys.MANAGEMENT_STAFF_STUDENT_REPORTS_VIEW,
    ],
    sections: [
      {
        title: "Student/Parent Report - Parent Report",
        icon: <AssessmentOutlinedIcon fontSize="small" />,
        description:
          "The Parent Report provides parents with detailed insights into their child's academic performance. View comprehensive report cards, attendance summaries, behavior notes, and progress tracking across all subjects. Parents can track their child's educational journey throughout the academic year.",
        features: [
          "View detailed report cards for each term",
          "Track subject-wise performance trends",
          "Access attendance and punctuality records",
          "View teacher remarks and feedback",
          "Download and print report cards",
          "Compare performance across terms",
        ],
        tips: [
          "Review reports after each assessment period",
          "Discuss areas of improvement with teachers",
          "Use trend data to identify subjects needing attention",
        ],
        manuals: [
          { label: "Parent report guide (English)", fileName: "Parent Report_English.pdf" },
          { label: "Parent report guide (Sinhala)", fileName: "Parent Report_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.STUDENT_PARENT_PARENT_REPORTS_VIEW,
      },
      {
        title: "Teacher Report - Class Report",
        icon: <AssessmentOutlinedIcon fontSize="small" />,
        description:
          "The Class Report provides teachers with comprehensive analytics for their assigned classes. View class-wide performance metrics, identify trends, compare student achievements, and generate reports for parent meetings or administrative review. This tool helps teachers make data-driven decisions for their teaching strategies.",
        features: [
          "View class-wide performance statistics",
          "Analyze subject-wise class performance",
          "Identify top performers and students needing support",
          "Compare performance across assessments",
          "Generate class summary reports",
          "Track attendance patterns for the class",
        ],
        tips: [
          "Use class reports to identify common learning gaps",
          "Share insights with other subject teachers for collaboration",
          "Prepare class reports before parent-teacher conferences",
        ],
        manuals: [
          { label: "Teacher reports (English)", fileName: "Teacher Reports_English.pdf" },
          { label: "Teacher reports (Sinhala)", fileName: "Teacher Reports_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.TEACHER_ClASS_REPORTS_VIEW,
      },
      {
        title: "Teacher Report - Student Report",
        icon: <AssessmentOutlinedIcon fontSize="small" />,
        description:
          "The Student Report allows teachers to generate detailed individual student reports. Access complete academic profiles, track progress over time, add personalized remarks, and create comprehensive reports for parent consultations. This feature supports individualized attention to each student's educational needs.",
        features: [
          "Generate individual student progress reports",
          "View complete academic history",
          "Add personalized teacher remarks",
          "Track improvement over time",
          "Compare with class averages",
          "Export reports for parent meetings",
        ],
        tips: [
          "Review individual reports before parent meetings",
          "Add constructive and specific feedback",
          "Track progress of at-risk students regularly",
        ],
        manuals: [
          { label: "Teacher reports (English)", fileName: "Teacher Reports_English.pdf" },
          { label: "Teacher reports (Sinhala)", fileName: "Teacher Reports_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.TEACHER_STUDENT_REPORTS_VIEW,
      },
      {
        title: "Management Staff Report - Grade Report",
        icon: <AssessmentOutlinedIcon fontSize="small" />,
        description:
          "The Grade Report provides management with grade-level analytics across the institution. Compare performance across sections, analyze teacher effectiveness, and identify systemic issues or successes. This report supports curriculum planning and resource allocation decisions.",
        features: [
          "View grade-wise performance summaries",
          "Compare sections within the same grade",
          "Analyze subject-wise trends across grades",
          "Identify high-performing and struggling sections",
          "Track year-over-year improvement",
          "Generate executive summary reports",
        ],
        tips: [
          "Use grade reports for curriculum review meetings",
          "Identify grades needing additional resources",
          "Share insights with department heads for action planning",
        ],
        manuals: [
          { label: "Principal reports (English)", fileName: "Principal Reports_English.pdf" },
          { label: "Principal reports (Sinhala)", fileName: "Principal Reports_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.MANAGEMENT_STAFF_STUDENT_REPORTS_VIEW,
      },
      {
        title: "Management Staff Report - Marks Entry Monitoring",
        icon: <AssessmentOutlinedIcon fontSize="small" />,
        description:
          "The Marks Entry Monitoring report helps administrators track the status of marks entry across all classes and subjects. Monitor which teachers have completed their marks entry, identify pending entries, and ensure timely completion before report card generation deadlines.",
        features: [
          "Track marks entry completion status",
          "View pending entries by teacher and subject",
          "Monitor deadline compliance",
          "Send reminders to teachers with pending entries",
          "Generate completion statistics",
          "Audit marks entry timeline",
        ],
        tips: [
          "Set clear deadlines for marks entry",
          "Monitor progress regularly as deadlines approach",
          "Follow up promptly with teachers having pending entries",
        ],
        manuals: [
          { label: "Marks entry monitoring (English)", fileName: "Marks Entry Monitoring_English.pdf" },
          { label: "Marks entry monitoring (Sinhala)", fileName: "Marks Entry Monitoring_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.MARKS_ENTRY_MONITORING_REPORTS_VIEW,
      },
      {
        title: "Management Staff Report - Student Report",
        icon: <AssessmentOutlinedIcon fontSize="small" />,
        description:
          "The Management Student Report provides administrators with comprehensive student analytics across the institution. Access detailed performance data, enrollment statistics, and demographic breakdowns. This report supports strategic planning and institutional improvement initiatives.",
        features: [
          "View institution-wide student statistics",
          "Analyze demographic distributions",
          "Track enrollment and retention rates",
          "Compare performance across departments",
          "Generate board-level summary reports",
          "Export data for external reporting",
        ],
        tips: [
          "Use these reports for annual planning sessions",
          "Track metrics aligned with institutional goals",
          "Share relevant insights with stakeholders",
        ],
        manuals: [
          { label: "Administration reports (English)", fileName: "Admin_All_Reports_English.pdf" },
          { label: "Administration reports (Sinhala)", fileName: "Admin_All_Reports_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.MANAGEMENT_STAFF_STUDENT_REPORTS_VIEW,
      },
    ],
  },
  {
    category: "Academics",
    categoryIcon: <AddTaskIcon />,
    accessKeys: [
      PermissionKeys.ADD_MARKS_VIEW,
      PermissionKeys.ADD_STUDENT_NOTIFICATIONS_VIEW,
      PermissionKeys.TEACHER_ACADEMIC_RECORDS_VIEW,
    ],
    sections: [
      {
        title: "Student Marks",
        icon: <AddTaskIcon fontSize="small" />,
        description:
          "The Student Marks section is where teachers enter and manage student assessment scores. Record marks for various assessments including class tests, assignments, mid-terms, and final exams. The system automatically calculates grades based on the configured grading system and supports multiple assessment types.",
        features: [
          "Enter marks for various assessment types",
          "Bulk entry for efficient data input",
          "Automatic grade calculation",
          "Edit and update previously entered marks",
          "View mark entry history",
          "Support for different grading scales",
          "Validate entries against maximum marks",
        ],
        tips: [
          "Double-check entries before saving",
          "Enter marks promptly after assessments",
          "Use bulk entry for efficiency with large classes",
          "Review calculated grades for accuracy",
        ],
        manuals: [
          { label: "Marks entry guide (English)", fileName: "Marks_Entry_English.pdf" },
          { label: "Marks entry guide (Sinhala)", fileName: "Marks_Entry_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.ADD_MARKS_VIEW,
      },
      {
        title: "Student Notifications",
        icon: <NotificationImportantIcon fontSize="small" />,
        description:
          "Student Notifications allows staff to create and manage announcements for students.",
        features: [
          "Create notifications for students",
          "Review and update existing notifications",
        ],
        tips: [
          "Keep notification details clear and relevant to the intended students",
        ],
        manuals: [
          { label: "Student notifications (English)", fileName: "Student_Notifications_English.pdf" },
          { label: "Student notifications (Sinhala)", fileName: "Student_Notifications_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.ADD_STUDENT_NOTIFICATIONS_VIEW,
      },
      {
        title: "Teacher Academic Records",
        icon: <CastForEducationIcon fontSize="small" />,
        description:
          "Teacher Academic Records lets staff enter and manage teacher academic records for students.",
        features: [
          "Add teacher academic records",
          "Review and update existing academic records",
        ],
        tips: [
          "Check the student and academic details before saving a record",
        ],
        manuals: [
          { label: "Teacher academic records (English)", fileName: "Student_Teacher_Academic_Record_Input_English (1).pdf" },
          { label: "Teacher academic records (Sinhala)", fileName: "Student_Teacher_Academic_Record_Input_Sinhala.pdf" },
        ],
        accessKey: PermissionKeys.TEACHER_ACADEMIC_RECORDS_VIEW,
      },
    ],
  },
];

const Help: React.FC = () => {
  const [expanded, setExpanded] = React.useState<string | false>(false);
  const { user } = useCurrentUser();
  const userPermissionObject = user?.permissionObject;

  const handleChange =
    (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  // Check if user has access to any section in a category
  const hasAccessToCategory = (accessKeys: PermissionKeys[]): boolean => {
    if (!userPermissionObject) return false;
    return accessKeys.some((key) => userPermissionObject[key] === true);
  };

  return (
    <Box
      sx={{
        minHeight: "100%",
        bgcolor: "#f7f9fa",
        px: { xs: 2, sm: 3, md: 5 },
        py: { xs: 3, md: 5 },
      }}
    >
      <Box sx={{ maxWidth: 1180, mx: "auto" }}>
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="overline"
            sx={{ color: "#b16e43", fontWeight: 700, letterSpacing: 1.5 }}
          >
            SKY SCHOOL APP
          </Typography>
          <Typography
            variant="h4"
            sx={{
              color: "var(--pallet-blue)",
              fontSize: { xs: "1.8rem", sm: "2.25rem" },
              fontWeight: 700,
              letterSpacing: "-0.03em",
              mb: 1,
            }}
          >
            Help centre
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 720, lineHeight: 1.7 }}
          >
            Practical guidance for the tools available to you. Choose a topic
            below to review its features, tips, and downloadable guides.
          </Typography>
        </Box>

        <Card
          variant="outlined"
          sx={{
            mb: 4,
            borderColor: "#dce5e9",
            borderRadius: 3,
            bgcolor: "#fff",
            boxShadow: "0 5px 18px rgba(23, 59, 76, 0.04)",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, sm: 3 }, "&:last-child": { pb: 3 } }}>
            <Typography
              variant="h6"
              sx={{ color: "var(--pallet-blue)", fontWeight: 700, mb: 2 }}
            >
              Getting started
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                gap: 2,
              }}
            >
              {[
                ["Navigate", "Use the sidebar to move between app sections."],
                ["Find records", "Use each page’s search and filter controls."],
                ["Manage information", "Use the page actions to add or update records."],
                ["Get guidance", "Open a topic below for instructions and manuals."],
              ].map(([title, description]) => (
                <Box key={title} sx={{ display: "flex", gap: 1.25 }}>
                  <CheckCircleIcon
                    sx={{ color: "#4b806c", fontSize: 19, mt: 0.2 }}
                  />
                  <Box>
                    <Typography
                      variant="body2"
                      sx={{ color: "#263f4c", fontWeight: 700 }}
                    >
                      {title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {description}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>

        <Box sx={{ mb: 5 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <PlayCircleOutlineIcon sx={{ color: "#b16e43" }} />
            <Box>
              <Typography variant="h6" sx={{ color: "var(--pallet-blue)", fontWeight: 700 }}>
                Account registration videos
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Watch the available student, teacher, and parent setup walkthroughs.
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
              gap: 2,
            }}
          >
            {registrationVideos.map((video) => {
              const videoUrl = getAssetUrl(videoFiles, video.fileName);

              return (
                <Card
                  key={video.fileName}
                  variant="outlined"
                  sx={{
                    overflow: "hidden",
                    borderColor: "#dce5e9",
                    borderRadius: 2.5,
                    bgcolor: "#fff",
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      aspectRatio: "16 / 9",
                      bgcolor: "var(--pallet-blue)",
                    }}
                  >
                    {videoUrl ? (
                      <ReactPlayer
                        url={videoUrl}
                        controls
                        light={registrationVideoThumbnail}
                        width="100%"
                        height="100%"
                        style={{ position: "absolute", inset: 0 }}
                      />
                    ) : (
                      <Typography sx={{ color: "white", p: 2 }}>
                        This video is currently unavailable.
                      </Typography>
                    )}
                  </Box>
                  <CardContent sx={{ py: 1.5, "&:last-child": { pb: 1.5 } }}>
                    <Typography
                      variant="body2"
                      sx={{ color: "#263f4c", fontWeight: 700 }}
                    >
                      {video.title}
                    </Typography>
                  </CardContent>
                </Card>
              );
            })}
          </Box>
        </Box>

        {helpData.map((category, categoryIndex) =>
          hasAccessToCategory(category.accessKeys) ? (
            <Box key={category.category} sx={{ mb: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  mb: 1.5,
                  mt: categoryIndex > 0 ? 4 : 0,
                }}
              >
                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: 2,
                    bgcolor: "#e9f0f3",
                    color: "var(--pallet-blue)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {category.categoryIcon}
                </Box>
                <Typography
                  variant="h5"
                  sx={{ color: "var(--pallet-blue)", fontSize: "1.25rem", fontWeight: 700 }}
                >
                  {category.category}
                </Typography>
              </Box>

              {category.sections.map((section, sectionIndex) => (
                <PermissionWrapper
                  key={`${category.category}-${section.title}`}
                  accessKey={section.accessKey}
                >
                  <Accordion
                    expanded={
                      expanded === `panel-${categoryIndex}-${sectionIndex}`
                    }
                    onChange={handleChange(
                      `panel-${categoryIndex}-${sectionIndex}`
                    )}
                    sx={{
                      mb: 1.25,
                      "&:before": { display: "none" },
                      border: "1px solid #dce5e9",
                      borderRadius: "10px !important",
                      boxShadow: "0 2px 8px rgba(23, 59, 76, 0.03)",
                      overflow: "hidden",
                      "&.Mui-expanded": { my: 0, mb: 1.25 },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      sx={{
                        minHeight: 58,
                        px: { xs: 2, sm: 2.5 },
                        bgcolor:
                          expanded === `panel-${categoryIndex}-${sectionIndex}`
                            ? "#f3f7f8"
                            : "#fff",
                        "&:hover": { bgcolor: "#f3f7f8" },
                        "& .MuiAccordionSummary-content": { my: 1.5 },
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Box
                          sx={{
                            color: "var(--pallet-blue)",
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          {section.icon}
                        </Box>
                        <Typography sx={{ color: "#263f4c", fontWeight: 600 }}>
                          {section.title}
                        </Typography>
                      </Box>
                    </AccordionSummary>
                    <AccordionDetails sx={{ p: { xs: 2, sm: 3 } }}>
                      <Box sx={{ mb: 3 }}>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            mb: 1,
                          }}
                        >
                          <InfoIcon sx={{ color: "var(--pallet-blue)" }} fontSize="small" />
                          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                            Overview
                          </Typography>
                        </Box>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ lineHeight: 1.8 }}
                        >
                          {section.description}
                        </Typography>
                      </Box>

                      <Divider sx={{ my: 2.5 }} />

                      <Box sx={{ mb: 3 }}>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            mb: 1,
                          }}
                        >
                          <CheckCircleIcon
                            sx={{ color: "#4b806c" }}
                            fontSize="small"
                          />
                          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                            Key features
                          </Typography>
                        </Box>
                        <List dense disablePadding>
                          {section.features.map((feature, featureIndex) => (
                            <ListItem key={featureIndex} sx={{ py: 0.35 }}>
                              <ListItemIcon sx={{ minWidth: 32 }}>
                                <Chip
                                  label={featureIndex + 1}
                                  size="small"
                                  sx={{
                                    height: 21,
                                    bgcolor: "#eef3f5",
                                    color: "var(--pallet-blue)",
                                    fontSize: 11,
                                    fontWeight: 700,
                                  }}
                                />
                              </ListItemIcon>
                              <ListItemText
                                primary={feature}
                                primaryTypographyProps={{
                                  variant: "body2",
                                  color: "text.secondary",
                                }}
                              />
                            </ListItem>
                          ))}
                        </List>
                      </Box>

                      <Divider sx={{ my: 2.5 }} />

                      <Box sx={{ mb: 3 }}>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            mb: 1,
                          }}
                        >
                          <TipsAndUpdatesIcon
                            sx={{ color: "#b16e43" }}
                            fontSize="small"
                          />
                          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                            Helpful tips
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            bgcolor: "#f5f7f5",
                            border: "1px solid #e3ebe5",
                            p: 2,
                            borderRadius: 2,
                          }}
                        >
                          <Stack spacing={1}>
                            {section.tips.map((tip) => (
                              <Typography
                                key={tip}
                                variant="body2"
                                color="text.secondary"
                              >
                                {tip}
                              </Typography>
                            ))}
                          </Stack>
                        </Box>
                      </Box>

                      <Divider sx={{ my: 2.5 }} />

                      <Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            mb: 1.25,
                          }}
                        >
                          <DownloadOutlinedIcon
                            sx={{ color: "var(--pallet-blue)" }}
                            fontSize="small"
                          />
                          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                            Downloadable guides
                          </Typography>
                        </Box>
                        {section.manuals?.length ? (
                          <Stack
                            direction="row"
                            spacing={1}
                            useFlexGap
                            flexWrap="wrap"
                          >
                            {section.manuals.map((manual) => {
                              const manualUrl = getAssetUrl(
                                manualFiles,
                                manual.fileName
                              );

                              return manualUrl ? (
                                <Button
                                  key={manual.fileName}
                                  component="a"
                                  href={manualUrl}
                                  download={manual.fileName}
                                  variant="outlined"
                                  size="small"
                                  startIcon={<DownloadOutlinedIcon />}
                                  sx={{
                                    borderColor: "#cbd9df",
                                    color: "var(--pallet-blue)",
                                    textTransform: "none",
                                    "&:hover": {
                                      borderColor: "var(--pallet-blue)",
                                      bgcolor: "#f3f7f8",
                                    },
                                  }}
                                >
                                  {manual.label}
                                </Button>
                              ) : (
                                <Typography
                                  key={manual.fileName}
                                  variant="body2"
                                  color="error"
                                >
                                  {manual.label} is currently unavailable.
                                </Typography>
                              );
                            })}
                          </Stack>
                        ) : (
                          <Typography variant="body2" color="text.secondary">
                            A PDF guide is not available for this topic yet.
                          </Typography>
                        )}
                      </Box>
                    </AccordionDetails>
                  </Accordion>
                </PermissionWrapper>
              ))}
            </Box>
          ) : null
        )}

        <Card
          variant="outlined"
          sx={{
            mt: 5,
            borderColor: "#dce5e9",
            borderRadius: 3,
            bgcolor: "#fff",
            textAlign: "center",
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ color: "var(--pallet-blue)", fontWeight: 700, mb: 1 }}>
              Need more help?
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Contact your school administrator or the Sky Smart Tech support team
              for additional assistance.
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default Help;
