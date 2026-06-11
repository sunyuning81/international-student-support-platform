/**
 * KU International Student Support Web Platform (KU-ISSP)
 * Main Application Script
 */

// ==========================================
// 1. Localization & Translation Dictionary
// ==========================================
const translations = {
  ko: {
    // General
    "app-title": "KU-ISSP",
    "app-subtitle": "고려대 유학생 지원",
    "footer-made-for": "유학생 생활 적응 지원",
    "welcome-prefix": "안녕하세요, ",
    "welcome-suffix": "님!",
    "banner-title": "KU 캠퍼스 라이프에 오신 것을 환영합니다!",
    "banner-subtitle": "수업 일정, 과제, 시험 일정을 체계적으로 관리하고 고려대학교 생활 정보와 대학 학습 한국어 가이드를 확인해보세요.",
    
    // Sidebar
    "menu-dashboard": "대시보드",
    "menu-schedule": "수업 일정",
    "menu-tasks": "과제/시험",
    "menu-life": "대학 생활",
    "menu-korean": "한국어 지원",
    "menu-mypage": "마이페이지",

    // Stats
    "stat-classes": "등록된 수업",
    "stat-assignments": "진행 중인 과제",
    "stat-exams": "다가오는 시험",

    // Dashboard
    "dash-today-classes": "오늘의 수업",
    "dash-urgent-tasks": "진행 중인 과제",
    "dash-upcoming-exams": "시험 디데이 (D-Day)",
    "btn-go-timetable": "시간표 이동",
    "btn-go-tasks": "과제 관리",
    "btn-go-exams": "시험 관리",
    "no-classes-today": "오늘 예정된 수업이 없습니다. 🎉",
    "no-active-tasks": "현재 진행 중인 과제가 없습니다. 👍",
    "no-upcoming-exams": "예정된 시험 일정이 없습니다.",

    // Schedule View
    "schedule-title": "수업 시간표",
    "btn-add-class": "수업 추가",
    "schedule-list-heading": "등록된 수업 정보",
    "day-mon": "월요일",
    "day-tue": "화요일",
    "day-wed": "수요일",
    "day-thu": "목요일",
    "day-fri": "금요일",
    "label-class-name": "수업명",
    "label-classroom": "강의실",
    "label-day": "요일",
    "label-color": "테마 색상",
    "label-start-time": "시작 시간",
    "label-end-time": "종료 시간",
    
    // Tasks & Exams View
    "tasks-assignment-title": "과제 관리",
    "btn-add-task": "과제 추가",
    "filter-all": "전체",
    "filter-pending": "진행 중",
    "filter-completed": "완료됨",
    "label-task-name": "과제명",
    "label-task-course": "수강 과목",
    "label-deadline": "마감 기한",
    
    "tasks-exam-title": "시험 관리",
    "btn-add-exam": "시험 추가",
    "label-exam-name": "시험구분 (예: 중간고사/기말고사)",
    "label-exam-course": "수강 과목",
    "label-exam-date": "시험 일시",
    
    // Modals
    "modal-class-add-title": "수업 일정 추가",
    "modal-class-edit-title": "수업 일정 수정",
    "modal-task-add-title": "과제 추가",
    "modal-task-edit-title": "과제 수정",
    "modal-exam-add-title": "시험 일정 추가",
    "modal-exam-edit-title": "시험 일정 수정",
    "modal-profile-title": "내 정보 수정",
    "btn-cancel": "취소",
    "btn-save": "저장",

    // Life support view
    "life-title": "고려대학교 생활 적응 가이드",
    "life-subtitle": "고려대학교 서울캠퍼스(안암) 이용에 꼭 필요한 시설 및 학사 지원 정보를 제공합니다.",
    "life-map-title": "캠퍼스 지도",
    "life-map-desc": "고려대학교 서울 캠퍼스는 인문사회계, 자연계, 녹지 캠퍼스로 나뉘어 있습니다. 처음 방문하는 건물을 쉽게 찾아보세요.",
    "life-map-sub1": "인문사회계: 지하철 6호선 안암역 1/2번 출구, 고려대역 1번 출구",
    "life-map-sub2": "자연계: 안암역 3/4번 출구 (하나스퀘어 방면)",
    "life-btn-map": "공식 캠퍼스맵",
    
    "life-lib-title": "중앙도서관 이용 안내",
    "life-lib-desc": "도서 대출, 열람실 좌석 예약, 스터디룸 이용 방법 및 주요 도서관 위치 안내를 제공합니다.",
    "life-lib-sub1": "일반 열람실: 24시간 개방 (일부 제한)",
    "life-lib-sub2": "좌석 예약: 도서관 모바일 앱 설치 후 예약 필수",
    "life-lib-sub3": "주요 위치: 중앙도서관(신관), 백주년기념삼성관(CDL), 과학도서관",
    "life-btn-lib": "도서관 홈페이지",
    
    "life-cafe-title": "학생식당 정보",
    "life-cafe-desc": "캠퍼스 내에서 저렴하고 든든하게 식사할 수 있는 주요 학생식당 안내입니다.",
    "life-cafe-sub1": "학생회관 식당: 학생회관 2층 (가장 큰 규모)",
    "life-cafe-sub2": "애지헌 식당: 교우회관 근처 (교직원 및 학생 이용 가능)",
    "life-cafe-sub3": "이공계 학생식당: 애기능 학생회관 내 위치",
    "life-btn-cafe": "편의시설 정보",
    
    "life-gsc-title": "국제처 (Global Services)",
    "life-gsc-desc": "외국인 유학생의 비자, 학업 상담, 생활 정착 및 교류 프로그램을 총괄 관리하는 부서입니다.",
    "life-gsc-sub3": "위치: 동원글로벌리더십홀 2층 국제처",
    "life-btn-gsc": "국제처 홈페이지",
    
    "life-notice-title": "학교 공지사항",
    "life-notice-desc": "포털에 올라오는 학사 일정 변경, 수강 신청 안내, 졸업 요건 등 중요 공지사항 바로가기를 제공합니다.",
    "life-notice-sub1": "일반공지: 장학금, 행사, 학사 변경점 확인 필수",
    "life-notice-sub2": "포털(KUPID): 성적 조회 및 이메일 수신 확인",
    "life-btn-notice": "KUPID 포털 바로가기",
    
    "life-scholarship-title": "장학금 및 학사 일정",
    "life-scholarship-desc": "학기 등록금 지원 장학제도 및 학기 개시일, 수강정정 기간, 휴·복학 신청 기간 등을 한눈에 확인하세요.",
    "life-schol-sub1": "유학생 장학금: Global Leader, Anam Global 등",
    "life-schol-sub2": "학사정보 안내: sugang.korea.ac.kr 에서 상세 일정 확인",
    "life-btn-schol": "학사일정 바로가기",

    // Korean Helper
    "korean-title": "대학생활 서바이벌 한국어",
    "tab-email": "교수님 이메일 예시",
    "tab-academic": "학업 학술 표현",
    "tab-pres-start": "발표 시작",
    "tab-pres-mid": "발표 진행",
    "tab-pres-end": "발표 마무리",
    
    "composer-title": "교수님 이메일 작성기",
    "composer-prof-label": "교수님 성함",
    "composer-course-label": "수강 과목명",
    "composer-scenario-label": "이메일 작성 목적",
    "scenario-grade": "성적 문의 및 정정 요청",
    "scenario-extension": "과제 제출기한 연장 신청",
    "scenario-absence": "공결/질병 유계 결석 신청",
    "scenario-meeting": "면담 약속 잡기",
    "composer-details-label": "상세 사유 또는 하고 싶은 말",
    "btn-generate": "메일 완성하기",
    "btn-copy": "이메일 복사",
    
    // My Page
    "my-name": "이름",
    "my-student-id": "학번",
    "my-dept": "학과",
    "my-motto": "학기 목표 / 각오",
    "btn-edit-profile": "내 정보 수정",
    "my-stat-classes": "등록된 과목 수",
    "my-stat-assignments": "수행 중인 과제 수",
    "my-stat-exams": "다가오는 시험 수",
    "label-profile-name": "이름",
    "label-profile-student-id": "학번",
    "label-profile-dept": "학과",
    "label-profile-motto": "학기 목표 / 각오",

    // Dialog messages
    "confirm-delete-class": "이 수업을 시간표에서 삭제하시겠습니까?",
    "confirm-delete-task": "이 과제를 삭제하시겠습니까?",
    "confirm-delete-exam": "이 시험 일정을 삭제하시겠습니까?",
    "msg-saved": "저장되었습니다!",
    "msg-copied": "클립보드에 복사되었습니다!",
    "msg-email-ready": "이메일 템플릿이 성공적으로 완성되었습니다. 아래 상자에서 확인 후 복사해보세요!",
    "msg-fill-all": "모든 필드를 입력해 주세요."
  },
  
  en: {
    // General
    "app-title": "KU-ISSP",
    "app-subtitle": "KU International Student Support",
    "footer-made-for": "International Student Life Adaption",
    "welcome-prefix": "Hello, ",
    "welcome-suffix": "!",
    "banner-title": "Welcome to KU Campus Life!",
    "banner-subtitle": "Organize your class schedules, assignments, and exams efficiently, and check Korea University life information and academic Korean guide templates.",
    
    // Sidebar
    "menu-dashboard": "Dashboard",
    "menu-schedule": "Class Schedule",
    "menu-tasks": "Tasks & Exams",
    "menu-life": "KU Life Guide",
    "menu-korean": "Korean Helper",
    "menu-mypage": "My Page",

    // Stats
    "stat-classes": "Enrolled Classes",
    "stat-assignments": "Active Tasks",
    "stat-exams": "Upcoming Exams",

    // Dashboard
    "dash-today-classes": "Today's Classes",
    "dash-urgent-tasks": "In Progress Tasks",
    "dash-upcoming-exams": "Exam Countdowns (D-Day)",
    "btn-go-timetable": "Go to Timetable",
    "btn-go-tasks": "Manage Tasks",
    "btn-go-exams": "Manage Exams",
    "no-classes-today": "No classes scheduled for today. 🎉",
    "no-active-tasks": "No assignments in progress. 👍",
    "no-upcoming-exams": "No upcoming exams scheduled.",

    // Schedule View
    "schedule-title": "Class Timetable",
    "btn-add-class": "Add Class",
    "schedule-list-heading": "Registered Courses Info",
    "day-mon": "Monday",
    "day-tue": "Tuesday",
    "day-wed": "Wednesday",
    "day-thu": "Thursday",
    "day-fri": "Friday",
    "label-class-name": "Course Title",
    "label-classroom": "Classroom",
    "label-day": "Day of Week",
    "label-color": "Theme Color",
    "label-start-time": "Start Time",
    "label-end-time": "End Time",
    
    // Tasks & Exams View
    "tasks-assignment-title": "Assignments",
    "btn-add-task": "Add Task",
    "filter-all": "All",
    "filter-pending": "In Progress",
    "filter-completed": "Completed",
    "label-task-name": "Task Name",
    "label-task-course": "Course Title",
    "label-deadline": "Due Date & Time",
    
    "tasks-exam-title": "Exams",
    "btn-add-exam": "Add Exam",
    "label-exam-name": "Exam Type (e.g. Midterm/Final)",
    "label-exam-course": "Course Title",
    "label-exam-date": "Exam Date & Time",
    
    // Modals
    "modal-class-add-title": "Add Class Schedule",
    "modal-class-edit-title": "Edit Class Schedule",
    "modal-task-add-title": "Add Assignment",
    "modal-task-edit-title": "Edit Assignment",
    "modal-exam-add-title": "Add Exam Schedule",
    "modal-exam-edit-title": "Edit Exam Schedule",
    "modal-profile-title": "Edit Personal Profile",
    "btn-cancel": "Cancel",
    "btn-save": "Save",

    // Life support view
    "life-title": "Korea University Campus Life Guide",
    "life-subtitle": "Essential facilities and academic support services for international students at Anam Campus.",
    "life-map-title": "Campus Map",
    "life-map-desc": "Korea University Seoul Campus is divided into Humanities & Social Sciences, Science & Engineering, and Nokji campuses. Find buildings easily.",
    "life-map-sub1": "Humanities: Subway Line 6 Anam Stn Exit 1/2, Korea Univ Stn Exit 1",
    "life-map-sub2": "Sciences: Anam Stn Exit 3/4 (Heading towards Hana Square)",
    "life-btn-map": "Official Campus Map",
    
    "life-lib-title": "Central Library Guide",
    "life-lib-desc": "Book borrowing policies, reading room reservations, study rooms, and locations of main library buildings.",
    "life-lib-sub1": "Reading Rooms: Open 24/7 (with minor exceptions)",
    "life-lib-sub2": "Reservations: Essential via the official KU Library mobile application",
    "life-lib-sub3": "Locations: Main Library (New), Samsung Centennial Hall (CDL), Science Library",
    "life-btn-lib": "Library Homepage",
    
    "life-cafe-title": "Student Cafeterias",
    "life-cafe-desc": "List of major campus cafeterias serving budget-friendly and delicious meals.",
    "life-cafe-sub1": "Student Union Cafeteria: Student Union Building 2F (Largest layout)",
    "life-cafe-sub2": "Aeju Hall Cafeteria: Near Alumni Hall (Available for students & faculty)",
    "life-cafe-sub3": "Sciences Cafeteria: Inside Aegineung Student Union Building",
    "life-btn-cafe": "Amenities Directory",
    
    "life-gsc-title": "Global Services Center (OIA)",
    "life-gsc-desc": "The central office supervising visa issues, academic counseling, settlement support, and international exchange programs.",
    "life-gsc-sub3": "Office: Dongwon Global Leadership Hall 2F (International Affairs)",
    "life-btn-gsc": "OIA Homepage",
    
    "life-notice-title": "School Announcements",
    "life-notice-desc": "Shortcut links for registration rules, class schedule updates, graduation details, and notices.",
    "life-notice-sub1": "General Board: Critical updates on scholarships, academic alterations, and activities",
    "life-notice-sub2": "KUPID Portal: Grades posting check and university email address inbox",
    "life-btn-notice": "KUPID Portal Link",
    
    "life-scholarship-title": "Scholarships & Calendar",
    "life-scholarship-desc": "Check international tuition scholarship criteria, registration dates, add/drop periods, and leaves of absence schedules.",
    "life-schol-sub1": "Student Scholarships: Global Leader, Anam Global, KU Global Friends",
    "life-schol-sub2": "Academic Schedule: Complete timelines published at sugang.korea.ac.kr",
    "life-btn-schol": "Academic Calendar Link",

    // Korean Helper
    "korean-title": "Academic Korean Survival Phrases",
    "tab-email": "Professor Emails",
    "tab-academic": "Academic Expressions",
    "tab-pres-start": "Presentation Opening",
    "tab-pres-mid": "Presentation Transitions",
    "tab-pres-end": "Presentation Closing",
    
    "composer-title": "Professor Email Composer",
    "composer-prof-label": "Professor Name",
    "composer-course-label": "Course Title",
    "composer-scenario-label": "Inquiry Purpose",
    "scenario-grade": "Grade Inquiry & Adjustment",
    "scenario-extension": "Assignment Deadline Extension Request",
    "scenario-absence": "Official Absence / Medical Leave Request",
    "scenario-meeting": "Requesting a Meeting Time",
    "composer-details-label": "Specific Details (Enter in Korean/English)",
    "btn-generate": "Generate Email",
    "btn-copy": "Copy Email Text",
    
    // My Page
    "my-name": "Name",
    "my-student-id": "Student ID",
    "my-dept": "Department",
    "my-motto": "Academic Motto",
    "btn-edit-profile": "Edit My Info",
    "my-stat-classes": "Enrolled Classes",
    "my-stat-assignments": "Ongoing Assignments",
    "my-stat-exams": "Upcoming Exams",
    "label-profile-name": "Name",
    "label-profile-student-id": "Student ID",
    "label-profile-dept": "Department",
    "label-profile-motto": "Motto / Semester Goal",

    // Dialog messages
    "confirm-delete-class": "Are you sure you want to delete this class from your timetable?",
    "confirm-delete-task": "Are you sure you want to delete this assignment?",
    "confirm-delete-exam": "Are you sure you want to delete this exam schedule?",
    "msg-saved": "Successfully Saved!",
    "msg-copied": "Copied to Clipboard!",
    "msg-email-ready": "Your email template has been generated. View it below and click Copy!",
    "msg-fill-all": "Please fill in all required fields."
  },
  
  zh: {
    // General
    "app-title": "KU-ISSP",
    "app-subtitle": "高丽大学留学生支持",
    "footer-made-for": "留学生校园生活适应支持",
    "welcome-prefix": "你好，",
    "welcome-suffix": "！",
    "banner-title": "欢迎来到高丽大学校园生活！",
    "banner-subtitle": "系统管理您的课表、作业和考试，随时查阅学校生活实用信息和学术韩语邮件模板。",
    
    // Sidebar
    "menu-dashboard": "仪表板",
    "menu-schedule": "课表日程",
    "menu-tasks": "作业/考试",
    "menu-life": "大学生活",
    "menu-korean": "韩语学习",
    "menu-mypage": "个人中心",

    // Stats
    "stat-classes": "已登记课程",
    "stat-assignments": "进行中作业",
    "stat-exams": "临近考试",

    // Dashboard
    "dash-today-classes": "今日课程",
    "dash-urgent-tasks": "进行中的作业",
    "dash-upcoming-exams": "考试倒计时 (D-Day)",
    "btn-go-timetable": "转到课表",
    "btn-go-tasks": "管理作业",
    "btn-go-exams": "管理考试",
    "no-classes-today": "今天没有安排课程。🎉",
    "no-active-tasks": "当前没有正在进行的作业。👍",
    "no-upcoming-exams": "没有临近的考试日程。",

    // Schedule View
    "schedule-title": "每周课程表",
    "btn-add-class": "添加课程",
    "schedule-list-heading": "已登记课程详情",
    "day-mon": "星期一",
    "day-tue": "星期二",
    "day-wed": "星期三",
    "day-thu": "星期四",
    "day-fri": "星期五",
    "label-class-name": "课程名称",
    "label-classroom": "教室",
    "label-day": "星期",
    "label-color": "主题颜色",
    "label-start-time": "开始时间",
    "label-end-time": "结束时间",
    
    // Tasks & Exams View
    "tasks-assignment-title": "作业管理",
    "btn-add-task": "添加作业",
    "filter-all": "全部",
    "filter-pending": "进行中",
    "filter-completed": "已完成",
    "label-task-name": "作业名称",
    "label-task-course": "修读科目",
    "label-deadline": "截止时间",
    
    "tasks-exam-title": "考试管理",
    "btn-add-exam": "添加考试",
    "label-exam-name": "考试分类（如期中/期末考试）",
    "label-exam-course": "修读科目",
    "label-exam-date": "考试时间",
    
    // Modals
    "modal-class-add-title": "添加课程",
    "modal-class-edit-title": "编辑课程",
    "modal-task-add-title": "添加作业",
    "modal-task-edit-title": "编辑作业",
    "modal-exam-add-title": "添加考试",
    "modal-exam-edit-title": "编辑考试",
    "modal-profile-title": "修改个人信息",
    "btn-cancel": "取消",
    "btn-save": "保存",

    // Life support view
    "life-title": "高丽大学校园生活指南",
    "life-subtitle": "为在首尔校区（安岩）就读的国际留学生提供必备的设施和学籍支持信息。",
    "life-map-title": "校园地图",
    "life-map-desc": "高丽大学首尔校区分为人文社会校区、自然科学（理工）校区及绿地校区。轻松找到你要去的大楼。",
    "life-map-sub1": "人文社会校区：地铁6号线安岩站1、2号出口，高丽大站1号出口",
    "life-map-sub2": "自然科学（理工）：安岩站3、4号出口（靠近 Hana Square ）",
    "life-btn-map": "官方校园地图",
    
    "life-lib-title": "中央图书馆使用指南",
    "life-lib-desc": "图书借阅规则、阅览室座位预约、讨论室预约方式及主要图书馆大楼位置。",
    "life-lib-sub1": "普通阅览室：24小时开放（部分除外）",
    "life-lib-sub2": "座位预约：必须下载并安装图书馆官方移动应用进行预约",
    "life-lib-sub3": "主要图书馆：中央图书馆（新馆）、百年纪念三星馆（CDL）、科学图书馆",
    "life-btn-lib": "图书馆官网",
    
    "life-cafe-title": "学生食堂信息",
    "life-cafe-desc": "校园内价格实惠且营养丰富的各大主要学生食堂介绍。",
    "life-cafe-sub1": "学生会馆食堂：学生会馆2楼（规模最大）",
    "life-cafe-sub2": "爱之轩食堂：校友会馆附近（教职工及学生均可使用）",
    "life-cafe-sub3": "理工科食堂：位于爱期能学生会馆内",
    "life-btn-cafe": "便利设施指南",
    
    "life-gsc-title": "国际处 (Global Services Center)",
    "life-gsc-desc": "主要负责外国留学生的签证、学业咨询、校园生活适应及交流项目的部门。",
    "life-gsc-sub3": "位置：东元全球领导力馆（Dongwon Hall）2楼国际处",
    "life-btn-gsc": "国际处官网",
    
    "life-notice-title": "学校重要公告",
    "life-notice-desc": "快速访问门户网站以查询学期日程变更、选课指南、毕业要求等重要事项。",
    "life-notice-sub1": "一般公告：必须定期确认奖学金、校园活动及学籍变更通知",
    "life-notice-sub2": "门户网站(KUPID)：查询成绩和接收学校官方电子邮件通知",
    "life-btn-notice": "KUPID 门户快捷入口",
    
    "life-scholarship-title": "奖学金与学期日程",
    "life-scholarship-desc": "查看留学生学费减免奖学金评定标准、开学时间、选课更改截止日期及休复学时间安排。",
    "life-schol-sub1": "留学生特设奖学金：Global Leader, Anam Global 奖学金等",
    "life-schol-sub2": "校历安排：可在 sugang.korea.ac.kr 查询完整的学期时间表",
    "life-btn-schol": "官方校历直达页面",

    // Korean Helper
    "korean-title": "大学生活生存韩语指南",
    "tab-email": "给教授写邮件范例",
    "tab-academic": "学术韩语常用句",
    "tab-pres-start": "发表：开场白",
    "tab-pres-mid": "发表：内容衔接",
    "tab-pres-end": "发表：结语/问答",
    
    "composer-title": "教授邮件自动生成器",
    "composer-prof-label": "教授姓名",
    "composer-course-label": "所修科目名称",
    "composer-scenario-label": "写信目的",
    "scenario-grade": "咨询成绩并申请修改",
    "scenario-extension": "申请作业延期交",
    "scenario-absence": "公假/病假缺勤申请",
    "scenario-meeting": "预约面谈时间",
    "composer-details-label": "详细理由或想说的话（可输入韩文或英文/中文说明）",
    "btn-generate": "完成邮件",
    "btn-copy": "复制邮件内容",
    
    // My Page
    "my-name": "姓名",
    "my-student-id": "学号",
    "my-dept": "学院专业",
    "my-motto": "本学期座右铭",
    "btn-edit-profile": "修改个人信息",
    "my-stat-classes": "已选修科目数",
    "my-stat-assignments": "进行中作业数",
    "my-stat-exams": "待考科目数",
    "label-profile-name": "姓名",
    "label-profile-student-id": "学号",
    "label-profile-dept": "专业",
    "label-profile-motto": "座右铭 / 目标",

    // Dialog messages
    "confirm-delete-class": "确认要从课表中删除这门课吗？",
    "confirm-delete-task": "确认要删除这项作业吗？",
    "confirm-delete-exam": "确认要删除这项考试日程吗？",
    "msg-saved": "保存成功！",
    "msg-copied": "已成功复制到剪贴板！",
    "msg-email-ready": "邮件已生成。请在下方文本框中确认并复制！",
    "msg-fill-all": "请填写所有必填字段。"
  }
};

// ==========================================
// 2. Phrase Book Database (Academic & Presentations)
// ==========================================
const phraseBook = {
  "tab-email": [
    {
      korean: "교수님, 안녕하십니까? 저는 [과목명] 수강생 [이름]입니다.",
      pronunciation: "Dear Professor, how are you? I am [Name], a student in your [Course] class.",
      meaning: "教授您好，我是修读您 [科目] 课程的学生 [姓名]。"
    },
    {
      korean: "다름이 아니라, 이번 학기 성적에 대해 문의드리고자 이메일을 드립니다.",
      pronunciation: "I am writing to inquire about my final grade for this semester.",
      meaning: "我想向您咨询一下我这学期的成绩，因而写了这封邮件。"
    },
    {
      korean: "건강상 문제(또는 부득이한 사정)로 인해 오늘 수업에 참석하기 어려워 메일 드립니다.",
      pronunciation: "I am emailing you because I won't be able to attend today's class due to health reasons (or unavoidable circumstances).",
      meaning: "因健康问题（或不可抗力原因）今天无法出席课程，特此给您发邮件说明。"
    },
    {
      korean: "이번 과제의 마감 기한을 혹시 연장해 주실 수 있는지 정중히 여쭙고 싶습니다.",
      pronunciation: "I would like to politely ask if it might be possible to extend the deadline for this assignment.",
      meaning: "请问是否可以稍微推迟一下这次作业的截止日期，在此谨向您咨询。"
    },
    {
      korean: "학업 상담을 위해 교수님 연구실로 혹시 찾아봬도 괜찮을지 면담 일정을 조율하고자 합니다.",
      pronunciation: "I would like to coordinate a meeting time to visit your office for academic advising.",
      meaning: "为了咨询学业相关内容，我想跟您预约一下面谈时间，看是否方便前往您的办公室。"
    }
  ],
  "tab-academic": [
    {
      korean: "이번 학기 과제 제출 양식과 분량이 어떻게 되나요?",
      pronunciation: "Ibeon hakgi gwaje jechul yangsing-gwa bunryang-i eotteoke doenayo?",
      meaning: "What is the template format and page volume requirement for this semester's assignment? / 这次作业的格式和字数（篇幅）要求是什么？"
    },
    {
      korean: "교수님, 혹시 중간고사 시험 범위가 정확히 어디까지인가요?",
      pronunciation: "Gyosunim, hoksi junggangosa siheom beomwi-ga jeonghwakhi eodikaji-ingayo?",
      meaning: "Professor, could you tell us the exact scope of the midterm exam? / 教授，请问期中考试的范围具体到哪里？"
    },
    {
      korean: "조별 과제를 수행할 때, 조 편성은 어떻게 이루어지나요?",
      pronunciation: "Jobyeol gwaje-reul suhaenghal ttae, jo pyeonseong-eun eotteoke irueojinayo?",
      meaning: "How are groups assigned for the team assignment? / 小组合作作业的分组是怎么进行的？"
    },
    {
      korean: "혹시 오늘 배포해주신 강의 유인물을 추가로 한 부 더 받을 수 있을까요?",
      pronunciation: "Hoksi oneul baepohaejusin gangui yuinmul-eul chugaro han bu deo badeul su isseulkkayo?",
      meaning: "Could I get one more copy of the class handout distributed today? / 还可以再拿一份今天发放的课堂讲义吗？"
    },
    {
      korean: "수업 내용 중에 이해가 잘 되지 않는 부분이 있어 질문드리고 싶습니다.",
      pronunciation: "Suup naeyong jung-e ihaega jal doeji anneun bubun-i isseo jilmundrigo sipseumnida.",
      meaning: "I have a question about a part of today's lecture that I didn't fully understand. / 课堂内容中有些地方我不太理解，想向您请教。"
    }
  ],
  "tab-pres-start": [
    {
      korean: "안녕하십니까, 오늘 [주제]에 대한 발표를 진행하게 된 [이름]입니다.",
      pronunciation: "Hello, I am [Name], and I will be conducting the presentation on [Topic] today.",
      meaning: "大家好，我是今天就 [主题] 进行发表的 [姓名]。"
    },
    {
      korean: "지금부터 [조 이름] 조의 발표를 시작하도록 하겠습니다.",
      pronunciation: "We will now begin the presentation of Team [Team Name].",
      meaning: "现在开始我们 [小组名称] 组的发表。"
    },
    {
      korean: "본격적인 발표를 시작하기에 앞서 목차부터 소개해 드리겠습니다.",
      pronunciation: "Before starting the main presentation, I will first introduce the table of contents.",
      meaning: "在正式开始发表之前，我先向大家介绍一下目录。"
    }
  ],
  "tab-pres-mid": [
    {
      korean: "다음 슬라이드로 넘어가서 자세히 설명해 드리겠습니다.",
      pronunciation: "Moving on to the next slide, I will explain in detail.",
      meaning: "转到下一张幻灯片，我将为大家进行详细说明。"
    },
    {
      korean: "이 부분에 대해서는 구체적인 통계 예시를 들면서 설명해보겠습니다.",
      pronunciation: "Regarding this part, I will explain by providing concrete statistical examples.",
      meaning: "关于这部分，我将结合具体的统计数据进行阐述。"
    },
    {
      korean: "이어서 다음 핵심 주제인 [주제] 파트를 살펴보도록 하겠습니다.",
      pronunciation: "Next, let's look at the next key subject, [Topic].",
      meaning: "接下来，我们看一下下一个核心主题 [主题] 部分。"
    }
  ],
  "tab-pres-end": [
    {
      korean: "이것으로 저희가 준비한 조별 발표를 모두 마치겠습니다.",
      pronunciation: "This concludes all the group presentation slides we prepared.",
      meaning: "以上就是我们准备的小组发表的所有内容。"
    },
    {
      korean: "지금까지 경청해 주셔서 진심으로 감사드립니다.",
      pronunciation: "Thank you very much for listening to our presentation attentively.",
      meaning: "非常感谢大家的倾听。"
    },
    {
      korean: "발표 내용 중에 혹시 질문이 있으신 분은 편하게 질문해 주시기 바랍니다.",
      pronunciation: "If anyone has any questions regarding our presentation, please feel free to ask.",
      meaning: "如果大家对发表内容有什么疑问，请随时提问。"
    }
  ]
};

// ==========================================
// 3. Email Composer Form Templates
// ==========================================
const emailTemplates = {
  grade: {
    subject: "[수강 과목명] 성적 관련 문의 - [학번] [학생 이름]",
    body: `교수님, 안녕하십니까?
이번 학기 [수강 과목명] 수업을 수강한 영어영문학과 [학생 이름](학번: [학번])입니다.

교수님의 훌륭하고 유익한 강의 덕분에 학기 동안 영문학 학업에 큰 흥미를 느끼고 많이 배울 수 있었습니다. 감사드립니다.

다름이 아니라, 성적 공시 후 제가 확인한 성적과 관련하여 조심스럽게 문의를 드리고자 연락을 드리게 되었습니다. 

[상세 사유 또는 하고 싶은 말]

제가 어떤 점에서 부족했는지 점검하고 발전하기 위해 여쭈어보고자 합니다. 바쁘신 와중에도 긴 메일 확인해 주셔서 감사드리며, 혹시 면담 기회나 사유 확인이 가능할지 조심스럽게 메일 드립니다.

교수님, 건강하고 활기찬 방학 보내시길 바랍니다. 감사합니다.

영어영문학과 [학생 이름] 올림`
  },
  extension: {
    subject: "[수강 과목명] 과제 제출 기한 연장 요청 - [학번] [학생 이름]",
    body: `교수님, 안녕하십니까?
이번 학기 [수강 과목명] 수업을 듣고 있는 영어영문학과 [학생 이름](학번: [학번])입니다.

교수님의 세심한 지도로 수업 내용과 연구 방향을 정리해 나가는 데 큰 도움을 얻고 있습니다. 항상 감사합니다.

다름이 아니라, 이번에 마감 기한이 잡힌 과제의 제출 시간 연장이 가능할지 여쭙고자 메일을 올립니다.

[상세 사유 또는 하고 싶은 말]

과제를 열심히 수행하여 완성도 높은 결과물로 배움을 증명하고 싶어 부득이하게 제출 기한을 조금만 늦출 수 있을지 여쭈어봅니다.

갑작스러운 메일로 염치없는 조정을 요청드려 진심으로 사과드리며, 너른 혜량 부탁드립니다.

건강 조심하십시오. 감사합니다.

영어영문학과 [학생 이름] 올림`
  },
  absence: {
    subject: "[수강 과목명] 결석 사유서 및 공결 출석 신청 - [학번] [학생 이름]",
    body: `교수님, 안녕하십니까?
[수강 과목명] 수업을 수강하는 영어영문학과 [학생 이름](학번: [학번])입니다.

다름이 아니라, 부득이한 사정으로 인해 부득이 다가오는 수업에 결석할 예정이어서 미리 메일로 보고드리고 양해를 구합니다.

결석 사유: [상세 사유 또는 하고 싶은 말]

배움의 흐름에 지장이 생기지 않도록 당일 나간 수업 진도와 자료는 친구들과 공유하여 철저히 자습해 가도록 하겠습니다.

질병 또는 공식 일정으로 인한 결석이기에, 증빙서류(진단서/확인증)를 지참하여 다음 차시 수업에 제출하면 출석 인정(공결)이 가능한지도 정중히 여쭙고 싶습니다.

수업에 참석하지 못해 죄송하다는 말씀 올립니다. 늘 유익한 강의에 감사드립니다.

영어영문학과 [학생 이름] 올림`
  },
  meeting: {
    subject: "[수강 과목명] 교수님 학업 상담 및 면담 요청 - [학번] [학생 이름]",
    body: `교수님, 안녕하십니까?
[수강 과목명] 강의를 수강 중인 영어영문학과 [학생 이름](학번: [학번])입니다.

다름이 아니라 학업 질의 및 이번 학기 연구 주제 선정 등에 대해 교수님의 혜안을 얻고자 상담을 면담을 여쭙고자 이메일을 드렸습니다.

상담 내용: [상세 사유 또는 하고 싶은 말]

교수님께서 이번 주 혹은 다음 주 중에 짧게 면담을 진행해 주실 수 있는 시간이 있으실지 문의드립니다. 혹시 편하신 날짜와 요일, 연구실 방문 시간대가 있으시다면 답장 주시면 감사히 조율하여 맞추어 방문하도록 하겠습니다.

바쁘신 연구 및 강의 학기 중에 번거로운 요청을 드려 송구합니다. 긴 메일 읽어주셔서 대단히 감사드립니다.

영어영문학과 [학생 이름] 올림`
  }
};

// ==========================================
// 4. Default Seed Data (For Beautiful Mockup)
// ==========================================
const defaultProfile = {
  name: "손옥영",
  studentId: "2025130931",
  department: "영어영문학과",
  motto: "한국 대학 생활 완벽하게 적응하고 A+ 받기! 🎓"
};

const defaultClasses = [
  {
    id: "class-1",
    name: "영어학개론",
    room: "서관 301호",
    day: "1", // Mon
    start: "10:30",
    end: "12:00",
    theme: "theme-crimson"
  },
  {
    id: "class-2",
    name: "전공기초발표",
    room: "교양관 204호",
    day: "3", // Wed
    start: "13:00",
    end: "14:30",
    theme: "theme-amber"
  },
  {
    id: "class-3",
    name: "한국어학당 고급연습",
    room: "국제관 102호",
    day: "4", // Thu
    start: "15:00",
    end: "16:30",
    theme: "theme-teal"
  },
  {
    id: "class-4",
    name: "영작문 연습",
    room: "사범대학 신관 212호",
    day: "1", // Mon
    start: "13:30",
    end: "15:00",
    theme: "theme-blue"
  },
  {
    id: "class-5",
    name: "영작문 연습",
    room: "사범대학 신관 212호",
    day: "3", // Wed
    start: "15:00",
    end: "16:30",
    theme: "theme-blue"
  }
];

// Helper to calculate future date relative to today
function getRelativeDate(daysFromNow, hour = 18, minute = 0) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  d.setHours(hour, minute, 0, 0);
  
  // Format to YYYY-MM-DDTHH:MM for inputs
  const pad = (num) => String(num).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const defaultAssignments = [
  {
    id: "task-1",
    name: "통사론 분석 에세이 제출",
    course: "영어학개론",
    deadline: getRelativeDate(3, 23, 59),
    completed: false
  },
  {
    id: "task-2",
    name: "자유주제 스피치 발표 PPT 준비",
    course: "전공기초발표",
    deadline: getRelativeDate(6, 18, 0),
    completed: false
  },
  {
    id: "task-3",
    name: "한국 전통문화 요약 과제 작성",
    course: "한국어학당 고급연습",
    deadline: getRelativeDate(-2, 13, 0),
    completed: true
  }
];

const defaultExams = [
  {
    id: "exam-1",
    name: "중간 퀴즈 평가",
    course: "한국어학당 고급연습",
    date: getRelativeDate(5, 15, 0)
  },
  {
    id: "exam-2",
    name: "기말 지필고사",
    course: "영어학개론",
    date: getRelativeDate(18, 9, 30)
  }
];

// ==========================================
// 5. Main Application Logic
// ==========================================
class KU_ISSP_App {
  constructor() {
    this.currentLang = localStorage.getItem("ku_lang") || "ko";
    this.isDarkMode = localStorage.getItem("ku_dark_mode") === "true";
    
    // Load local storage states, seed defaults if empty
    this.profile = this.loadData("ku_profile", defaultProfile);
    this.classes = this.loadData("ku_classes", defaultClasses);
    this.assignments = this.loadData("ku_assignments", defaultAssignments);
    this.exams = this.loadData("ku_exams", defaultExams);
    
    this.activeSection = "dashboard";
    this.selectedClassTheme = "theme-crimson";
  }

  // Load helper
  loadData(key, defaults) {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(defaults));
      return defaults;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      return defaults;
    }
  }

  // Save helper
  saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // Initialization
  init() {
    this.setupEventListeners();
    this.applyTheme();
    this.applyLanguage();
    this.updateCurrentDate();
    
    // Switch to active tab
    this.switchTab(this.activeSection);
    
    // Refresh Views
    this.renderAll();
  }

  setupEventListeners() {
    // Hamburger menu toggle for mobile
    const menuToggle = document.getElementById("menu-toggle");
    const sidebarMenu = document.getElementById("sidebar-menu");
    if (menuToggle && sidebarMenu) {
      menuToggle.addEventListener("click", () => {
        sidebarMenu.classList.toggle("show");
      });
    }

    // Sidebar navigation clicks
    document.querySelectorAll(".sidebar-menu .menu-item").forEach(item => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const target = item.getAttribute("data-target");
        this.switchTab(target);
        
        // Hide mobile menu on selection
        if (window.innerWidth <= 768) {
          sidebarMenu.classList.remove("show");
        }
      });
    });

    // Language selector dropdown
    const langBtn = document.getElementById("lang-btn");
    const langDropdown = document.getElementById("lang-dropdown");
    if (langBtn && langDropdown) {
      langBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle("show");
      });

      document.addEventListener("click", () => {
        langDropdown.classList.remove("show");
      });

      document.querySelectorAll(".lang-option").forEach(opt => {
        opt.addEventListener("click", () => {
          const lang = opt.getAttribute("data-lang");
          this.setLanguage(lang);
        });
      });
    }

    // Theme toggle
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        this.isDarkMode = !this.isDarkMode;
        localStorage.setItem("ku_dark_mode", this.isDarkMode);
        this.applyTheme();
      });
    }

    // Form Submissions
    // 1. Class Add/Edit
    const formClass = document.getElementById("form-class");
    if (formClass) {
      formClass.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSaveClass();
      });
    }

    // 2. Task Add/Edit
    const formTask = document.getElementById("form-task");
    if (formTask) {
      formTask.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSaveTask();
      });
    }

    // 3. Exam Add/Edit
    const formExam = document.getElementById("form-exam");
    if (formExam) {
      formExam.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSaveExam();
      });
    }

    // 4. Profile Edit
    const formProfile = document.getElementById("form-profile");
    if (formProfile) {
      formProfile.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSaveProfile();
      });
    }

    // Modals Trigger Buttons
    this.bindModalTrigger("btn-add-class", "modal-class", () => {
      document.getElementById("class-modal-title").innerText = translations[this.currentLang]["modal-class-add-title"];
      document.getElementById("form-class").reset();
      document.getElementById("class-id-input").value = "";
      this.selectedClassTheme = "theme-crimson";
      this.updateColorPickerSelected();
    });

    this.bindModalTrigger("btn-add-task", "modal-task", () => {
      document.getElementById("task-modal-title").innerText = translations[this.currentLang]["modal-task-add-title"];
      document.getElementById("form-task").reset();
      document.getElementById("task-id-input").value = "";
      document.getElementById("task-deadline-input").value = getRelativeDate(2, 23, 59); // Default suggestion
    });

    this.bindModalTrigger("btn-add-exam", "modal-exam", () => {
      document.getElementById("exam-modal-title").innerText = translations[this.currentLang]["modal-exam-add-title"];
      document.getElementById("form-exam").reset();
      document.getElementById("exam-id-input").value = "";
      document.getElementById("exam-date-input").value = getRelativeDate(14, 9, 0); // Default suggestion
    });

    this.bindModalTrigger("btn-edit-profile", "modal-profile", () => {
      document.getElementById("profile-name-input").value = this.profile.name;
      document.getElementById("profile-student-id-input").value = this.profile.studentId;
      document.getElementById("profile-department-input").value = this.profile.department;
      document.getElementById("profile-motto-input").value = this.profile.motto || "";
    });

    // Timetable Color Dots picker listener
    const colorDots = document.querySelectorAll("#color-picker-container .color-option");
    colorDots.forEach(dot => {
      dot.addEventListener("click", () => {
        colorDots.forEach(d => d.classList.remove("selected"));
        dot.classList.add("selected");
        this.selectedClassTheme = dot.getAttribute("data-theme");
      });
    });

    // Task & Exam Filters listener
    document.querySelectorAll(".task-filters .task-filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".task-filters .task-filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.renderAssignmentsManager();
      });
    });

    // Phrasebook tabs
    document.querySelectorAll("#learning-tabs .learning-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#learning-tabs .learning-tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const tab = btn.getAttribute("data-tab");
        this.renderPhraseBook(tab);
      });
    });

    // Email generator controls
    const btnGenEmail = document.getElementById("btn-generate-email");
    if (btnGenEmail) {
      btnGenEmail.addEventListener("click", () => this.generateEmailContent());
    }

    const btnCopyEmail = document.getElementById("btn-copy-email");
    if (btnCopyEmail) {
      btnCopyEmail.addEventListener("click", () => {
        const text = document.getElementById("email-output-box").innerText;
        if (text && text.trim() !== "") {
          this.copyTextToClipboard(text);
        } else {
          this.showToast(translations[this.currentLang]["msg-fill-all"]);
        }
      });
    }

    // Pre-populate email composer default options based on selection
    const selectScenario = document.getElementById("comp-scenario");
    if (selectScenario) {
      selectScenario.addEventListener("change", () => {
        const scenario = selectScenario.value;
        const detailsField = document.getElementById("comp-details");
        if (detailsField) {
          if (scenario === "grade") {
            detailsField.value = "기말고사 채점 기준과 중간 시험 배점에 관련하여 이의를 제기하거나 감점 요인을 듣고 복습하고자 조심스럽게 여쭙습니다.";
          } else if (scenario === "extension") {
            detailsField.value = "최근 심한 한절기 독감에 걸려 병원에 며칠 간 입원하게 되면서 자료 조사가 늦어졌습니다. 이에 제출을 2일만 미룰 수 있을지 요청 드립니다.";
          } else if (scenario === "absence") {
            detailsField.value = "갑작스러운 교통 체증 및 학과 관련 공식 인터뷰 일정 참가가 겹쳐 불가피하게 참석이 곤란하게 되었습니다.";
          } else if (scenario === "meeting") {
            detailsField.value = "연구 논문 초안 설계 및 학과 장학금 연계 인턴십 상담을 위해 짧게 여쭙고 싶습니다.";
          }
        }
      });
      // Trigger initial text
      selectScenario.dispatchEvent(new Event("change"));
    }
  }

  bindModalTrigger(btnId, modalId, preHook) {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.addEventListener("click", () => {
        if (preHook) preHook();
        this.openModal(modalId);
      });
    }
  }

  // Set Language
  setLanguage(lang) {
    this.currentLang = lang;
    localStorage.setItem("ku_lang", lang);
    this.applyLanguage();
    this.renderAll();
  }

  // Update dates
  updateCurrentDate() {
    const dateText = document.getElementById("current-date-text");
    if (dateText) {
      const now = new Date();
      const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
      dateText.innerText = now.toLocaleDateString(this.currentLang === 'zh' ? 'zh-CN' : (this.currentLang === 'en' ? 'en-US' : 'ko-KR'), options);
    }
  }

  // Change tabs / views
  switchTab(targetId) {
    this.activeSection = targetId;
    
    // Update sidebar menus
    document.querySelectorAll(".sidebar-menu .menu-item").forEach(item => {
      if (item.getAttribute("data-target") === targetId) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    // Update main sections active status
    document.querySelectorAll(".page-section").forEach(sec => {
      const id = sec.getAttribute("id");
      if (id === `section-${targetId}`) {
        sec.classList.add("active");
      } else {
        sec.classList.remove("active");
      }
    });

    // Extra trigger redraws if required
    if (targetId === "schedule") {
      this.renderScheduleTimetable();
    } else if (targetId === "korean") {
      // Load active phrase tab
      const activeTabBtn = document.querySelector("#learning-tabs .learning-tab-btn.active");
      const activeTab = activeTabBtn ? activeTabBtn.getAttribute("data-tab") : "tab-email";
      this.renderPhraseBook(activeTab);
    }
  }

  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add("show");
    }
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove("show");
    }
  }

  // Theme application
  applyTheme() {
    const icon = document.querySelector("#theme-toggle-btn i");
    if (this.isDarkMode) {
      document.body.classList.add("dark-theme");
      if (icon) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
      }
    } else {
      document.body.classList.remove("dark-theme");
      if (icon) {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
      }
    }
  }

  // Language mapping translation update
  applyLanguage() {
    const dict = translations[this.currentLang];
    
    // Label translations
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerText = dict[key];
      }
    });

    // Form placeholders where necessary
    const placeholders = {
      "comp-prof-name": this.currentLang === "ko" ? "예: 김고려 교수님" : (this.currentLang === "en" ? "e.g. Prof. Kim" : "例如：金高丽教授"),
      "comp-course-name": this.currentLang === "ko" ? "예: 영어학개론" : (this.currentLang === "en" ? "e.g. Intro to Linguistics" : "例如：英语学概论"),
      "class-name-input": this.currentLang === "ko" ? "예: 영어학개론" : (this.currentLang === "en" ? "e.g. Intro to Linguistics" : "例如：英语学概论"),
      "class-room-input": this.currentLang === "ko" ? "예: 서관 301호" : (this.currentLang === "en" ? "e.g. West Hall Rm 301" : "例如：西馆 301室"),
      "task-name-input": this.currentLang === "ko" ? "예: 에세이 제출" : (this.currentLang === "en" ? "e.g. Essay Submission" : "例如：提交论文"),
      "task-course-input": this.currentLang === "ko" ? "예: 영어학개론" : (this.currentLang === "en" ? "e.g. Intro to Linguistics" : "例如：英语学概论"),
      "exam-name-input": this.currentLang === "ko" ? "예: 중간고사" : (this.currentLang === "en" ? "e.g. Midterm Exam" : "例如：期中考试"),
      "exam-course-input": this.currentLang === "ko" ? "예: 영어학개론" : (this.currentLang === "en" ? "e.g. Intro to Linguistics" : "例如：英语学概论")
    };

    for (const [id, val] of Object.entries(placeholders)) {
      const field = document.getElementById(id);
      if (field) {
        field.setAttribute("placeholder", val);
      }
    }

    // Set active class language text
    const label = document.getElementById("current-lang-label");
    if (label) {
      label.innerText = this.currentLang === "ko" ? "한국어" : (this.currentLang === "en" ? "English" : "中文 (简体)");
    }

    // Language flags active state
    document.querySelectorAll(".lang-option").forEach(opt => {
      if (opt.getAttribute("data-lang") === this.currentLang) {
        opt.classList.add("active");
      } else {
        opt.classList.remove("active");
      }
    });

    // Refresh dates
    this.updateCurrentDate();
  }

  // ==========================================
  // Renderings functions
  // ==========================================
  
  renderAll() {
    this.renderProfile();
    this.renderStats();
    this.renderDashboard();
    this.renderScheduleTimetable();
    this.renderAssignmentsManager();
    this.renderExamsManager();
  }

  // Profile fields update
  renderProfile() {
    // 1. My Page Name text
    const nameText = document.getElementById("profile-display-name");
    const bannerNameText = document.getElementById("user-display-name");
    const studentIdText = document.getElementById("profile-display-student-id");
    const bannerStudentIdText = document.getElementById("banner-student-id");
    const departmentText = document.getElementById("profile-display-department");
    const bannerDepartmentText = document.getElementById("banner-department");
    const mottoText = document.getElementById("profile-display-motto");
    const avatarInitials = document.getElementById("profile-avatar-initials");

    if (nameText) nameText.innerText = this.profile.name;
    if (bannerNameText) bannerNameText.innerText = this.profile.name;
    
    if (studentIdText) studentIdText.innerText = this.profile.studentId;
    if (bannerStudentIdText) bannerStudentIdText.innerText = this.profile.studentId;
    
    if (departmentText) departmentText.innerText = this.profile.department;
    if (bannerDepartmentText) bannerDepartmentText.innerText = this.profile.department;
    
    if (mottoText) mottoText.innerText = this.profile.motto || "한국 생활 적응 완료하기!";
    
    if (avatarInitials && this.profile.name) {
      avatarInitials.innerText = this.profile.name.charAt(0);
    }
  }

  // Counters display update
  renderStats() {
    const classCount = this.classes.length;
    const assignmentCount = this.assignments.filter(a => !a.completed).length;
    const examCount = this.exams.length;

    // Stat widgets
    document.getElementById("stat-class-count").innerText = classCount;
    document.getElementById("stat-assignment-count").innerText = assignmentCount;
    document.getElementById("stat-exam-count").innerText = examCount;

    // My page stats
    document.getElementById("mypage-classes-count").innerText = classCount;
    document.getElementById("mypage-assignments-count").innerText = assignmentCount;
    document.getElementById("mypage-exams-count").innerText = examCount;
  }

  // Dashboard specific widgets
  renderDashboard() {
    const dict = translations[this.currentLang];
    
    // 1. Today's Classes
    const todayList = document.getElementById("dash-today-classes-list");
    if (todayList) {
      // Find today's day of week (0: Sun, 1: Mon, ..., 5: Fri, 6: Sat)
      const now = new Date();
      let todayNum = now.getDay(); // 1 to 5 for Mon to Fri
      
      // Filter classes scheduled for today
      // Check day conversion (timetable uses string "1" for Mon, "5" for Fri)
      const todaysClasses = this.classes.filter(c => c.day === String(todayNum));
      
      // Sort today's classes by start time
      todaysClasses.sort((a, b) => a.start.localeCompare(b.start));

      if (todaysClasses.length === 0) {
        todayList.innerHTML = `
          <div class="empty-state">
            <i class="fa-solid fa-mug-hot"></i>
            <p>${dict["no-classes-today"]}</p>
          </div>
        `;
      } else {
        todayList.innerHTML = todaysClasses.map(c => `
          <div class="dashboard-item ${c.theme || 'primary-border'}">
            <div class="dashboard-item-main">
              <span class="dashboard-item-title">${c.name}</span>
              <span class="dashboard-item-sub"><i class="fa-solid fa-location-dot"></i> ${c.room}</span>
            </div>
            <span class="dashboard-item-badge ${c.theme || 'theme-crimson'}">${c.start} - ${c.end}</span>
          </div>
        `).join("");
      }
    }

    // 2. Urgent Assignments (Not completed, sorted by nearest deadline)
    const taskList = document.getElementById("dash-assignments-list");
    if (taskList) {
      const activeTasks = this.assignments.filter(t => !t.completed);
      
      // Sort tasks by due date
      activeTasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

      if (activeTasks.length === 0) {
        taskList.innerHTML = `
          <div class="empty-state">
            <i class="fa-solid fa-circle-check"></i>
            <p>${dict["no-active-tasks"]}</p>
          </div>
        `;
      } else {
        taskList.innerHTML = activeTasks.slice(0, 5).map(t => {
          const deadlineDate = new Date(t.deadline);
          const timeFormatted = deadlineDate.toLocaleDateString(this.currentLang === 'zh' ? 'zh-CN' : (this.currentLang === 'en' ? 'en-US' : 'ko-KR'), {
            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
          });
          
          // D-Day computation
          const ddayText = this.calculateDDay(t.deadline);
          let badgeClass = "danger-border";
          if (ddayText.includes("+")) badgeClass = "danger-border";
          else if (ddayText === "D-Day" || ddayText === "D-1") badgeClass = "danger-border";
          else badgeClass = "gold-border";

          return `
            <div class="dashboard-item ${badgeClass}">
              <div class="dashboard-item-main">
                <span class="dashboard-item-title">${t.name}</span>
                <span class="dashboard-item-sub">${t.course} | ${timeFormatted}</span>
              </div>
              <span class="dashboard-item-badge ${badgeClass.replace('-border', '-bg')}" style="color: inherit; font-size: 0.75rem;">
                ${ddayText}
              </span>
            </div>
          `;
        }).join("");
      }
    }

    // 3. Upcoming Exams Countdown (Sorted by nearest exam date)
    const examList = document.getElementById("dash-exams-list");
    if (examList) {
      const sortedExams = [...this.exams].sort((a, b) => new Date(a.date) - new Date(b.date));

      if (sortedExams.length === 0) {
        examList.innerHTML = `
          <div class="empty-state">
            <i class="fa-solid fa-calendar-xmark"></i>
            <p>${dict["no-upcoming-exams"]}</p>
          </div>
        `;
      } else {
        examList.innerHTML = sortedExams.slice(0, 5).map(e => {
          const examDate = new Date(e.date);
          const dateFormatted = examDate.toLocaleDateString(this.currentLang === 'zh' ? 'zh-CN' : (this.currentLang === 'en' ? 'en-US' : 'ko-KR'), {
            month: 'short', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit'
          });

          // D-Day computation
          const ddayText = this.calculateDDay(e.date);
          let badgeStyle = "background-color: var(--ku-crimson-light); color: var(--ku-crimson);";
          if (ddayText === "D-Day") {
            badgeStyle = "background-color: var(--ku-crimson); color: white;";
          } else if (ddayText.includes("+")) {
            badgeStyle = "background-color: var(--border-color); color: var(--text-muted);";
          }

          return `
            <div class="dashboard-item" style="border-left: 4px solid var(--ku-crimson);">
              <div class="dashboard-item-main">
                <span class="dashboard-item-title">${e.name}</span>
                <span class="dashboard-item-sub">${e.course} | ${dateFormatted}</span>
              </div>
              <span class="dashboard-item-badge" style="${badgeStyle} font-size: 0.75rem;">
                ${ddayText}
              </span>
            </div>
          `;
        }).join("");
      }
    }
  }

  // Calculate D-day
  calculateDDay(targetDateStr) {
    const target = new Date(targetDateStr);
    target.setHours(0, 0, 0, 0); // Strip hours for date-only comparison
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "D-Day";
    if (diffDays < 0) return `D+${Math.abs(diffDays)}`;
    return `D-${diffDays}`;
  }

  // Renders Timetable grid
  renderScheduleTimetable() {
    const grid = document.getElementById("timetable-grid");
    if (!grid) return;
    
    // Clear old classes blocks and dynamic times cells
    // Keep only header cells (first 6 cells)
    const headersCount = 6;
    while (grid.children.length > headersCount) {
      grid.removeChild(grid.lastChild);
    }

    // Render Time Column labels and empty cells
    const days = [1, 2, 3, 4, 5]; // Mon to Fri
    const startHour = 9;
    const endHour = 20;

    // 1. Generate grid framework
    // 22 rows of 30 mins: 9:00 to 20:00 (each hour = 2 blocks of 30 mins)
    for (let hour = startHour; hour < endHour; hour++) {
      const startRow = 2 + (hour - startHour) * 2;
      
      // Time label cell
      const timeCell = document.createElement("div");
      timeCell.className = "timetable-time-cell";
      timeCell.innerText = `${String(hour).padStart(2, '0')}:00`;
      timeCell.style.gridRow = `${startRow} / span 2`;
      timeCell.style.gridColumn = "1";
      grid.appendChild(timeCell);

      // 5 columns of empty cells for visual borders (spanning 2 rows per hour to align borders)
      for (let day = 1; day <= 5; day++) {
        const emptyCell = document.createElement("div");
        emptyCell.className = "timetable-grid-cell";
        emptyCell.style.gridRow = `${startRow} / span 2`;
        emptyCell.style.gridColumn = `${day + 1}`;
        grid.appendChild(emptyCell);
      }
    }

    // 2. Plot Class Blocks
    this.classes.forEach(c => {
      // Calculate row coordinates
      // startRow = 2 + (startMinutes - 540)/30
      // endRow = 2 + (endMinutes - 540)/30
      const startParts = c.start.split(":");
      const startMinTotal = parseInt(startParts[0]) * 60 + parseInt(startParts[1]);
      
      const endParts = c.end.split(":");
      const endMinTotal = parseInt(endParts[0]) * 60 + parseInt(endParts[1]);

      const baseMin = startHour * 60; // 9:00 AM = 540 mins
      
      // Calculate grid rows (1-indexed start at row 2)
      // 30 min step
      const startRowIdx = 2 + (startMinTotal - baseMin) / 30;
      const endRowIdx = 2 + (endMinTotal - baseMin) / 30;
      
      const dayColIdx = parseInt(c.day) + 1; // Mon is day 1 -> col 2

      // Check bounds to ensure it fits in UI
      if (startRowIdx >= 2 && endRowIdx <= 24 && dayColIdx >= 2 && dayColIdx <= 6) {
        const block = document.createElement("div");
        block.className = `class-block ${c.theme || 'theme-crimson'}`;
        block.style.gridColumn = `${dayColIdx}`;
        block.style.gridRow = `${startRowIdx} / ${endRowIdx}`;
        
        block.innerHTML = `
          <div class="class-block-name">${c.name}</div>
          <div class="class-block-room"><i class="fa-solid fa-location-dot"></i> ${c.room}</div>
          <div class="class-block-time">${c.start}-${c.end}</div>
        `;

        // Click to edit
        block.addEventListener("click", (e) => {
          e.stopPropagation();
          this.openEditClassModal(c);
        });

        grid.appendChild(block);
      }
    });

    // 3. Render Registered Classes List Cards (below the grid)
    const listContainer = document.getElementById("registered-classes-list");
    if (listContainer) {
      if (this.classes.length === 0) {
        listContainer.innerHTML = `<p style="grid-column: 1/-1; color: var(--text-muted); font-size: 0.9rem;" data-i18n="no-classes-today">등록된 수업이 없습니다.</p>`;
        this.applyLanguage(); // Translate newly added texts
      } else {
        const dayNames = {
          "1": translations[this.currentLang]["day-mon"],
          "2": translations[this.currentLang]["day-tue"],
          "3": translations[this.currentLang]["day-wed"],
          "4": translations[this.currentLang]["day-thu"],
          "5": translations[this.currentLang]["day-fri"]
        };

        listContainer.innerHTML = this.classes.map(c => `
          <div class="class-item-card">
            <div class="class-item-info">
              <span class="class-item-name">${c.name}</span>
              <div class="class-item-meta">
                <span><i class="fa-solid fa-location-dot"></i> ${c.room}</span>
                <span>•</span>
                <span>${dayNames[c.day] || c.day} ${c.start} - ${c.end}</span>
              </div>
            </div>
            <div class="class-item-actions">
              <button class="btn btn-secondary btn-sm" onclick="app.openEditClassModalById('${c.id}')"><i class="fa-solid fa-pen"></i></button>
              <button class="btn btn-danger btn-sm" onclick="app.handleDeleteClass('${c.id}')"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>
        `).join("");
      }
    }
  }

  // Helper for colordot sync
  updateColorPickerSelected() {
    document.querySelectorAll("#color-picker-container .color-option").forEach(dot => {
      if (dot.getAttribute("data-theme") === this.selectedClassTheme) {
        dot.classList.add("selected");
      } else {
        dot.classList.remove("selected");
      }
    });
  }

  // Modal open to edit Class details
  openEditClassModal(course) {
    document.getElementById("class-modal-title").innerText = translations[this.currentLang]["modal-class-edit-title"];
    document.getElementById("class-id-input").value = course.id;
    document.getElementById("class-name-input").value = course.name;
    document.getElementById("class-room-input").value = course.room;
    document.getElementById("class-day-input").value = course.day;
    document.getElementById("class-start-input").value = course.start;
    document.getElementById("class-end-input").value = course.end;
    
    this.selectedClassTheme = course.theme || "theme-crimson";
    this.updateColorPickerSelected();

    this.openModal("modal-class");
  }

  openEditClassModalById(id) {
    const course = this.classes.find(c => c.id === id);
    if (course) {
      this.openEditClassModal(course);
    }
  }

  // Create or Update class schedule item
  handleSaveClass() {
    const id = document.getElementById("class-id-input").value;
    const name = document.getElementById("class-name-input").value;
    const room = document.getElementById("class-room-input").value;
    const day = document.getElementById("class-day-input").value;
    const start = document.getElementById("class-start-input").value;
    const end = document.getElementById("class-end-input").value;

    if (!name || !room || !day || !start || !end) {
      alert(translations[this.currentLang]["msg-fill-all"]);
      return;
    }

    if (id) {
      // Edit mode
      const idx = this.classes.findIndex(c => c.id === id);
      if (idx !== -1) {
        this.classes[idx] = { id, name, room, day, start, end, theme: this.selectedClassTheme };
      }
    } else {
      // Add mode
      const newClass = {
        id: "class-" + Date.now(),
        name, room, day, start, end,
        theme: this.selectedClassTheme
      };
      this.classes.push(newClass);
    }

    this.saveData("ku_classes", this.classes);
    this.closeModal("modal-class");
    this.renderAll();
    this.showToast(translations[this.currentLang]["msg-saved"]);
  }

  handleDeleteClass(id) {
    if (confirm(translations[this.currentLang]["confirm-delete-class"])) {
      this.classes = this.classes.filter(c => c.id !== id);
      this.saveData("ku_classes", this.classes);
      this.renderAll();
      this.showToast(translations[this.currentLang]["msg-saved"]);
    }
  }

  // Assignments Manager List
  renderAssignmentsManager() {
    const container = document.getElementById("assignment-manager-list");
    if (!container) return;

    // Get active filter
    const activeFilterBtn = document.querySelector(".task-filters .task-filter-btn.active");
    const filter = activeFilterBtn ? activeFilterBtn.getAttribute("data-filter") : "all";

    // Filter list
    let filtered = this.assignments;
    if (filter === "pending") {
      filtered = this.assignments.filter(t => !t.completed);
    } else if (filter === "completed") {
      filtered = this.assignments.filter(t => t.completed);
    }

    // Sort by deadline
    filtered.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-list-check"></i>
          <p>${translations[this.currentLang]["no-active-tasks"]}</p>
        </div>
      `;
    } else {
      container.innerHTML = filtered.map(t => {
        const deadlineDate = new Date(t.deadline);
        const timeFormatted = deadlineDate.toLocaleDateString(this.currentLang === 'zh' ? 'zh-CN' : (this.currentLang === 'en' ? 'en-US' : 'ko-KR'), {
          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });
        
        const ddayText = this.calculateDDay(t.deadline);
        let badgeClass = "badge-danger";
        if (t.completed) badgeClass = "badge-success";

        return `
          <div class="task-item ${t.completed ? 'completed' : ''}">
            <div class="task-item-left">
              <label class="task-checkbox-container">
                <input type="checkbox" ${t.completed ? 'checked' : ''} onclick="app.toggleTaskCompletion('${t.id}')">
                <span class="task-checkmark"></span>
              </label>
              <div class="task-details">
                <span class="task-title">${t.name}</span>
                <div class="task-meta">
                  <span><i class="fa-solid fa-building-columns"></i> ${t.course}</span>
                  <span>•</span>
                  <span><i class="fa-solid fa-clock"></i> ${timeFormatted} (${ddayText})</span>
                </div>
              </div>
            </div>
            <div class="class-item-actions">
              <button class="btn btn-secondary btn-sm" onclick="app.openEditTaskModalById('${t.id}')"><i class="fa-solid fa-pen"></i></button>
              <button class="btn btn-danger btn-sm" onclick="app.handleDeleteTask('${t.id}')"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  toggleTaskCompletion(id) {
    const idx = this.assignments.findIndex(t => t.id === id);
    if (idx !== -1) {
      this.assignments[idx].completed = !this.assignments[idx].completed;
      this.saveData("ku_assignments", this.assignments);
      this.renderAll();
      this.showToast(translations[this.currentLang]["msg-saved"]);
    }
  }

  openEditTaskModalById(id) {
    const task = this.assignments.find(t => t.id === id);
    if (task) {
      document.getElementById("task-modal-title").innerText = translations[this.currentLang]["modal-task-edit-title"];
      document.getElementById("task-id-input").value = task.id;
      document.getElementById("task-name-input").value = task.name;
      document.getElementById("task-course-input").value = task.course;
      
      // format due date to YYYY-MM-DDTHH:MM
      const d = new Date(task.deadline);
      const pad = (n) => String(n).padStart(2, '0');
      document.getElementById("task-deadline-input").value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
      
      this.openModal("modal-task");
    }
  }

  handleSaveTask() {
    const id = document.getElementById("task-id-input").value;
    const name = document.getElementById("task-name-input").value;
    const course = document.getElementById("task-course-input").value;
    const deadline = document.getElementById("task-deadline-input").value;

    if (!name || !course || !deadline) {
      alert(translations[this.currentLang]["msg-fill-all"]);
      return;
    }

    if (id) {
      const idx = this.assignments.findIndex(t => t.id === id);
      if (idx !== -1) {
        this.assignments[idx] = { 
          ...this.assignments[idx],
          name, course, deadline 
        };
      }
    } else {
      const newTask = {
        id: "task-" + Date.now(),
        name, course, deadline,
        completed: false
      };
      this.assignments.push(newTask);
    }

    this.saveData("ku_assignments", this.assignments);
    this.closeModal("modal-task");
    this.renderAll();
    this.showToast(translations[this.currentLang]["msg-saved"]);
  }

  handleDeleteTask(id) {
    if (confirm(translations[this.currentLang]["confirm-delete-task"])) {
      this.assignments = this.assignments.filter(t => t.id !== id);
      this.saveData("ku_assignments", this.assignments);
      this.renderAll();
      this.showToast(translations[this.currentLang]["msg-saved"]);
    }
  }

  // Exams List
  renderExamsManager() {
    const container = document.getElementById("exam-manager-list");
    if (!container) return;

    // Sort by exam date
    const sorted = [...this.exams].sort((a, b) => new Date(a.date) - new Date(b.date));

    if (sorted.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-pen-fancy"></i>
          <p>${translations[this.currentLang]["no-upcoming-exams"]}</p>
        </div>
      `;
    } else {
      container.innerHTML = sorted.map(e => {
        const examDate = new Date(e.date);
        const dateFormatted = examDate.toLocaleDateString(this.currentLang === 'zh' ? 'zh-CN' : (this.currentLang === 'en' ? 'en-US' : 'ko-KR'), {
          month: 'short', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit'
        });
        
        const ddayText = this.calculateDDay(e.date);
        let ddayClass = "";
        if (ddayText === "D-Day") ddayClass = "dday";
        else if (ddayText.includes("+")) ddayClass = "past";

        return `
          <div class="exam-item">
            <div class="exam-info">
              <div class="exam-title-row">
                <span class="exam-title">${e.name}</span>
                <span class="exam-course">${e.course}</span>
              </div>
              <span class="exam-date"><i class="fa-solid fa-clock"></i> ${dateFormatted}</span>
            </div>
            <div class="exam-right">
              <span class="exam-dday ${ddayClass}">${ddayText}</span>
              <div class="class-item-actions">
                <button class="btn btn-secondary btn-sm" onclick="app.openEditExamModalById('${e.id}')"><i class="fa-solid fa-pen"></i></button>
                <button class="btn btn-danger btn-sm" onclick="app.handleDeleteExam('${e.id}')"><i class="fa-solid fa-trash"></i></button>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  openEditExamModalById(id) {
    const exam = this.exams.find(e => e.id === id);
    if (exam) {
      document.getElementById("exam-modal-title").innerText = translations[this.currentLang]["modal-exam-edit-title"];
      document.getElementById("exam-id-input").value = exam.id;
      document.getElementById("exam-name-input").value = exam.name;
      document.getElementById("exam-course-input").value = exam.course;
      
      const d = new Date(exam.date);
      const pad = (n) => String(n).padStart(2, '0');
      document.getElementById("exam-date-input").value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
      
      this.openModal("modal-exam");
    }
  }

  handleSaveExam() {
    const id = document.getElementById("exam-id-input").value;
    const name = document.getElementById("exam-name-input").value;
    const course = document.getElementById("exam-course-input").value;
    const date = document.getElementById("exam-date-input").value;

    if (!name || !course || !date) {
      alert(translations[this.currentLang]["msg-fill-all"]);
      return;
    }

    if (id) {
      const idx = this.exams.findIndex(e => e.id === id);
      if (idx !== -1) {
        this.exams[idx] = { id, name, course, date };
      }
    } else {
      const newExam = {
        id: "exam-" + Date.now(),
        name, course, date
      };
      this.exams.push(newExam);
    }

    this.saveData("ku_exams", this.exams);
    this.closeModal("modal-exam");
    this.renderAll();
    this.showToast(translations[this.currentLang]["msg-saved"]);
  }

  handleDeleteExam(id) {
    if (confirm(translations[this.currentLang]["confirm-delete-exam"])) {
      this.exams = this.exams.filter(e => e.id !== id);
      this.saveData("ku_exams", this.exams);
      this.renderAll();
      this.showToast(translations[this.currentLang]["msg-saved"]);
    }
  }

  // Profile saving
  handleSaveProfile() {
    const name = document.getElementById("profile-name-input").value;
    const studentId = document.getElementById("profile-student-id-input").value;
    const department = document.getElementById("profile-department-input").value;
    const motto = document.getElementById("profile-motto-input").value;

    if (!name || !studentId || !department) {
      alert(translations[this.currentLang]["msg-fill-all"]);
      return;
    }

    this.profile = { name, studentId, department, motto };
    this.saveData("ku_profile", this.profile);
    this.closeModal("modal-profile");
    this.renderAll();
    this.showToast(translations[this.currentLang]["msg-saved"]);
  }

  // Phrase book items listing
  renderPhraseBook(tab) {
    const container = document.getElementById("korean-phrases-container");
    if (!container) return;

    const phrases = phraseBook[tab] || [];

    if (phrases.length === 0) {
      container.innerHTML = `<p style="color:var(--text-muted); font-size:0.9rem;">No phrases configured.</p>`;
    } else {
      container.innerHTML = phrases.map(p => {
        // Build readable translations
        const mainMeaning = this.currentLang === "en" ? p.pronunciation : p.meaning;
        const romanization = tab !== "tab-email" ? `
          <span class="phrase-pronunciation">${p.pronunciation}</span>
        ` : "";

        return `
          <div class="phrase-item-card">
            <div class="phrase-content">
              <span class="phrase-korean">${p.korean}</span>
              ${romanization}
              <span class="phrase-meaning">${mainMeaning}</span>
            </div>
            <button class="copy-btn" onclick="app.copyTextToClipboard('${p.korean.replace(/'/g, "\\'")}')" title="Copy to clipboard">
              <i class="fa-regular fa-copy"></i>
            </button>
          </div>
        `;
      }).join("");
    }
  }

  // Academic Email Generator
  generateEmailContent() {
    const profName = document.getElementById("comp-prof-name").value;
    const courseName = document.getElementById("comp-course-name").value;
    const scenario = document.getElementById("comp-scenario").value;
    const details = document.getElementById("comp-details").value;

    if (!profName || !courseName || !details) {
      this.showToast(translations[this.currentLang]["msg-fill-all"]);
      return;
    }

    const templateObj = emailTemplates[scenario];
    if (!templateObj) return;

    // Build the strings with student's profile values
    let compiledSubject = templateObj.subject
      .replace(/\[수강 과목명\]/g, courseName)
      .replace(/\[학번\]/g, this.profile.studentId)
      .replace(/\[학생 이름\]/g, this.profile.name);

    let compiledBody = templateObj.body
      .replace(/교수님/g, `${profName} 교수님`)
      .replace(/\[수강 과목명\]/g, courseName)
      .replace(/\[학생 이름\]/g, this.profile.name)
      .replace(/\[학번\]/g, this.profile.studentId)
      .replace(/\[상세 사유 또는 하고 싶은 말\]/g, details);

    const fullMailText = `${compiledSubject}\n\n${compiledBody}`;
    
    const outputBox = document.getElementById("email-output-box");
    if (outputBox) {
      outputBox.innerText = fullMailText;
      outputBox.style.display = "block";
      this.showToast(translations[this.currentLang]["msg-email-ready"]);
    }
  }

  // Toast feedback overlay
  showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class="fa-solid fa-circle-info" style="color: var(--ku-gold);"></i> <span>${message}</span>`;
    
    container.appendChild(toast);
    
    // Auto-remove toast after animations complete
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 3000);
  }

  // Clipboard Copier API helper
  copyTextToClipboard(text) {
    navigator.clipboard.writeText(text)
      .then(() => {
        this.showToast(translations[this.currentLang]["msg-copied"]);
      })
      .catch(err => {
        // Fallback for older browsers
        const el = document.createElement('textarea');
        el.value = text;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        this.showToast(translations[this.currentLang]["msg-copied"]);
      });
  }
}

// Instantiate and start app on page load
const app = new KU_ISSP_App();
window.app = app;
window.addEventListener("DOMContentLoaded", () => {
  app.init();
});
