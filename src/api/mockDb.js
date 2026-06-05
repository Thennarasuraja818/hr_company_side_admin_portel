// LocalStorage keys
const KEYS = {
  JOBS: 'ocean_hr_jobs',
  APPLICANTS: 'ocean_hr_applicants',
  EMPLOYEES: 'ocean_hr_employees',
  TEAM: 'ocean_hr_team',
  PROFILE: 'ocean_hr_profile',
  BILLING: 'ocean_hr_billing',
  BILLING_HISTORY: 'ocean_hr_billing_history'
};

const COMPANY_CODE = 'COMP-4829';

// Default mock data to populate if empty
const DEFAULT_JOBS = [
  {
    id: 'job-1',
    title: 'Senior Frontend Developer',
    location: 'Chennai, India',
    salary: '₹12,00,000 - ₹18,00,000',
    type: 'Full-time',
    description: 'We are looking for a Senior Frontend Developer experienced in React and Tailwind CSS to build our product interfaces.',
    requirements: '5+ years experience with JS/React\nExperience with responsive UI design\nStrong CSS skills',
    status: 'Active',
    postedDate: '2026-05-15',
    applicantsCount: 18,
    aiClearedCount: 8,
    aiInterview: {
      enabled: true,
      rounds: [
        { roundName: 'Technical (React)', minScore: 75 },
        { roundName: 'Communication', minScore: 70 }
      ]
    }
  },
  {
    id: 'job-2',
    title: 'HR Manager',
    location: 'Bangalore, India (Hybrid)',
    salary: '₹8,00,000 - ₹12,00,000',
    type: 'Full-time',
    description: 'Looking for a seasoned HR Manager to handle recruitment, onboarding, and company operations.',
    requirements: '3+ years HR experience\nExcellent communication\nKnowledge of labor law and payroll tools',
    status: 'Active',
    postedDate: '2026-05-20',
    applicantsCount: 14,
    aiClearedCount: 5,
    aiInterview: {
      enabled: true,
      rounds: [
        { roundName: 'Scenario Response', minScore: 80 }
      ]
    }
  },
  {
    id: 'job-3',
    title: 'UI/UX Designer',
    location: 'Remote',
    salary: '₹6,00,000 - ₹10,00,000',
    type: 'Contract',
    description: 'Design interactive wireframes and premium mockup layouts for our web and mobile portals.',
    requirements: 'Strong Figma portfolio\nExperience with user research\nCreative problem solving skills',
    status: 'Draft',
    postedDate: '2026-06-01',
    applicantsCount: 0,
    aiClearedCount: 0,
    aiInterview: {
      enabled: false,
      rounds: []
    }
  },
  {
    id: 'job-4',
    title: 'Node.js Developer Intern',
    location: 'Chennai, India',
    salary: '₹15,000 - ₹25,000 /month',
    type: 'Internship',
    description: 'Great opportunity for students/freshers to learn and build backend APIs in Node.js and Express.',
    requirements: 'Basic understanding of Javascript/Node\nDatabase knowledge (SQL/NoSQL)\nProblem-solving mindset',
    status: 'Paused',
    postedDate: '2026-04-10',
    applicantsCount: 16,
    aiClearedCount: 4,
    aiInterview: {
      enabled: true,
      rounds: [
        { roundName: 'Programming Basics', minScore: 60 }
      ]
    }
  }
];

const DEFAULT_APPLICANTS = [
  {
    id: 'app-1',
    name: 'Suresh Kumar',
    email: 'suresh.k@gmail.com',
    phone: '+91 98765 43210',
    appliedJobId: 'job-1',
    appliedJobTitle: 'Senior Frontend Developer',
    aiStatus: 'AI Rounds Cleared',
    aiScore: 87.5,
    appliedDate: '2026-05-18',
    currentStatus: 'Shortlisted',
    resumeFilename: 'suresh_kumar_resume.pdf',
    internalNotes: 'Excellent React knowledge, good coding architecture. Highly recommended.',
    aiInterviewResults: [
      { roundName: 'Technical (React)', score: 85, remarks: 'Excellent grasp of React Hooks, context API and optimization techniques.' },
      { roundName: 'Communication', score: 90, remarks: 'Very clear spoken English, articulated architectural decisions well.' }
    ]
  },
  {
    id: 'app-2',
    name: 'Priyanka Sen',
    email: 'priyanka.s@yahoo.com',
    phone: '+91 87654 32109',
    appliedJobId: 'job-1',
    appliedJobTitle: 'Senior Frontend Developer',
    aiStatus: 'AI Interview Pending',
    aiScore: 0,
    appliedDate: '2026-06-02',
    currentStatus: 'New',
    resumeFilename: 'priyanka_sen_cv.pdf',
    internalNotes: '',
    aiInterviewResults: []
  },
  {
    id: 'app-3',
    name: 'Rohan Sharma',
    email: 'rohan.sharma@outlook.com',
    phone: '+91 76543 21098',
    appliedJobId: 'job-2',
    appliedJobTitle: 'HR Manager',
    aiStatus: 'AI Rounds Cleared',
    aiScore: 82.0,
    appliedDate: '2026-05-22',
    currentStatus: 'Hired',
    resumeFilename: 'rohan_sharma_hr_profile.pdf',
    internalNotes: 'Selected after final round. Preparing offer letter.',
    aiInterviewResults: [
      { roundName: 'Scenario Response', score: 82, remarks: 'Handled conflict management scenarios exceptionally well.' }
    ]
  },
  {
    id: 'app-4',
    name: 'Anjali Nair',
    email: 'anjali.nair@nairconsultancy.com',
    phone: '+91 95432 10987',
    appliedJobId: 'job-2',
    appliedJobTitle: 'HR Manager',
    aiStatus: 'AI Rounds Cleared',
    aiScore: 58.0,
    appliedDate: '2026-05-25',
    currentStatus: 'Rejected',
    resumeFilename: 'anjali_nair_resume.pdf',
    internalNotes: 'Failed min score requirement in AI rounds (Min 80 required).',
    aiInterviewResults: [
      { roundName: 'Scenario Response', score: 58, remarks: 'Struggled to articulate payroll compliance solutions.' }
    ]
  },
  {
    id: 'app-5',
    name: 'Arun Kumar',
    email: 'arun.k@gmail.com',
    phone: '+91 94321 09876',
    appliedJobId: 'job-1',
    appliedJobTitle: 'Senior Frontend Developer',
    aiStatus: 'AI Rounds Cleared',
    aiScore: 84.0,
    appliedDate: '2026-05-20',
    currentStatus: 'Interview Scheduled',
    resumeFilename: 'arun_kumar_resume.pdf',
    internalNotes: 'AI score is good. Interview scheduled.',
    aiInterviewResults: [
      { roundName: 'Technical (React)', score: 84, remarks: 'Strong fundamentals in Javascript and modern React libraries.' }
    ],
    interview: {
      date: '2026-06-10',
      time: '11:00 AM',
      mode: 'Phone',
      recruiter: 'Abitha Joseph'
    }
  },
  {
    id: 'app-6',
    name: 'Priya Dharshini',
    email: 'priya.d@gmail.com',
    phone: '+91 93210 98765',
    appliedJobId: 'job-1',
    appliedJobTitle: 'Senior Frontend Developer',
    aiStatus: 'AI Rounds Cleared',
    aiScore: 89.0,
    appliedDate: '2026-05-21',
    currentStatus: 'Interview Scheduled',
    resumeFilename: 'priya_dharshini_resume.pdf',
    internalNotes: 'Very strong candidate. Scheduled a Video interview.',
    aiInterviewResults: [
      { roundName: 'Technical (React)', score: 89, remarks: 'Excellent performance in all areas of React and state management.' }
    ],
    interview: {
      date: '2026-06-11',
      time: '03:00 PM',
      mode: 'Video',
      recruiter: 'Senthil Nathan'
    }
  }
];

const DEFAULT_EMPLOYEES = [
  {
    id: 'emp-1',
    name: 'Karthik Raja',
    email: 'karthik.r@iriscoders.com',
    phone: '+91 91234 56789',
    username: 'karthik_iris',
    status: 'Active',
    createdDate: '2026-05-01',
    lastLogin: '2026-06-03 10:15 AM',
    companyCode: COMPANY_CODE
  },
  {
    id: 'emp-2',
    name: 'Meena Subramanian',
    email: 'meena.s@iriscoders.com',
    phone: '+91 82345 67890',
    username: 'meena_iris',
    status: 'Active',
    createdDate: '2026-05-10',
    lastLogin: '2026-06-04 09:30 AM',
    companyCode: COMPANY_CODE
  },
  {
    id: 'emp-3',
    name: 'Deepak Varma',
    email: 'deepak.v@iriscoders.com',
    phone: '+91 73456 78901',
    username: 'deepak_varma',
    status: 'Inactive',
    createdDate: '2026-05-12',
    lastLogin: '2026-05-28 04:45 PM',
    companyCode: COMPANY_CODE
  }
];

const DEFAULT_TEAM = [
  {
    id: 'team-1',
    name: 'Senthil Nathan',
    email: 'senthil@iriscoders.com',
    role: 'Admin',
    status: 'Active'
  },
  {
    id: 'team-2',
    name: 'Abitha Joseph',
    email: 'abitha@iriscoders.com',
    role: 'Recruiter',
    status: 'Active'
  }
];

const DEFAULT_PROFILE = {
  logo: '/src/assets/logo.png',
  name: 'Iris Coders',
  industry: 'Software Development & IT Consultancy',
  website: 'https://iriscoders.com',
  location: 'Chennai, Tamil Nadu, India',
  description: 'Iris Coders is a premier software engineering firm delivering custom desktop, web, and mobile software applications with high precision.',
  companyCode: COMPANY_CODE
};

const DEFAULT_BILLING = {
  planName: 'Premium Employer',
  status: 'Active',
  price: '₹1,999/month',
  billingDate: 'July 08, 2026',
  jobsUsed: 12,
  jobsMax: 20,
  employeesUsed: 45,
  employeesMax: 100,
  aiUsed: 38,
  aiMax: 50
};

const DEFAULT_BILLING_HISTORY = [
  { id: 'inv-1', date: 'May 08, 2026', planName: 'Premium Employer', amount: '₹1,999', status: 'Paid', paymentMethod: 'Card (**** 4242)' },
  { id: 'inv-2', date: 'Apr 08, 2026', planName: 'Premium Employer', amount: '₹1,999', status: 'Paid', paymentMethod: 'Card (**** 4242)' },
  { id: 'inv-3', date: 'Mar 08, 2026', planName: 'Premium Employer', amount: '₹1,999', status: 'Paid', paymentMethod: 'Card (**** 4242)' }
];

const ALL_PLANS = [
  {
    name: 'Basic',
    price: '₹999',
    period: '/mo',
    features: ['Up to 5 Jobs', 'Up to 20 Employee Accounts', '10 AI Interviews /mo', 'Standard Recruiter Tools'],
    limits: { jobsMax: 5, employeesMax: 20, aiMax: 10 }
  },
  {
    name: 'Premium',
    price: '₹1,999',
    period: '/mo',
    features: ['Up to 20 Jobs', 'Up to 100 Employee Accounts', '50 AI Interviews /mo', 'Advanced AI Rounds Configurations', 'Priority Live Chat Support'],
    limits: { jobsMax: 20, employeesMax: 100, aiMax: 50 }
  },
  {
    name: 'Enterprise',
    price: '₹4,999',
    period: '/mo',
    features: ['Unlimited Jobs', 'Unlimited Employee Accounts', 'Unlimited AI Interviews', 'Full Custom AI Interview Configurations', 'Dedicated Account Manager'],
    limits: { jobsMax: 9999, employeesMax: 9999, aiMax: 9999 }
  }
];

// Helper to initialize local storage
const initDb = () => {
  // Brand name migration check
  const existingProfile = localStorage.getItem(KEYS.PROFILE);
  if (existingProfile) {
    try {
      const parsed = JSON.parse(existingProfile);
      if (parsed.name === 'Ocean HR Solutions') {
        localStorage.removeItem(KEYS.PROFILE);
        localStorage.removeItem(KEYS.TEAM);
        localStorage.removeItem(KEYS.EMPLOYEES);
      }
    } catch (e) {
      console.error(e);
    }
  }

  // Reload applicants if app-5 is missing (migration to add scheduled interview data)
  const existingApplicants = localStorage.getItem(KEYS.APPLICANTS);
  if (existingApplicants) {
    try {
      const parsed = JSON.parse(existingApplicants);
      if (!parsed.some(a => a.id === 'app-5')) {
        localStorage.removeItem(KEYS.APPLICANTS);
      }
    } catch (e) {
      console.error(e);
    }
  }

  if (!localStorage.getItem(KEYS.JOBS)) localStorage.setItem(KEYS.JOBS, JSON.stringify(DEFAULT_JOBS));
  if (!localStorage.getItem(KEYS.APPLICANTS)) localStorage.setItem(KEYS.APPLICANTS, JSON.stringify(DEFAULT_APPLICANTS));
  if (!localStorage.getItem(KEYS.EMPLOYEES)) localStorage.setItem(KEYS.EMPLOYEES, JSON.stringify(DEFAULT_EMPLOYEES));
  if (!localStorage.getItem(KEYS.TEAM)) localStorage.setItem(KEYS.TEAM, JSON.stringify(DEFAULT_TEAM));
  if (!localStorage.getItem(KEYS.PROFILE)) localStorage.setItem(KEYS.PROFILE, JSON.stringify(DEFAULT_PROFILE));
  if (!localStorage.getItem(KEYS.BILLING)) localStorage.setItem(KEYS.BILLING, JSON.stringify(DEFAULT_BILLING));
  if (!localStorage.getItem(KEYS.BILLING_HISTORY)) localStorage.setItem(KEYS.BILLING_HISTORY, JSON.stringify(DEFAULT_BILLING_HISTORY));
};

initDb();

export const mockDb = {
  // Company Code
  getCompanyCode: () => COMPANY_CODE,

  // Jobs Api
  getJobs: () => JSON.parse(localStorage.getItem(KEYS.JOBS)),
  getJob: (id) => JSON.parse(localStorage.getItem(KEYS.JOBS)).find(j => j.id === id),
  saveJob: (job) => {
    const jobs = JSON.parse(localStorage.getItem(KEYS.JOBS));
    if (job.id) {
      const idx = jobs.findIndex(j => j.id === job.id);
      if (idx !== -1) jobs[idx] = { ...jobs[idx], ...job };
    } else {
      const newJob = {
        ...job,
        id: `job-${Date.now()}`,
        postedDate: new Date().toISOString().split('T')[0],
        applicantsCount: 0,
        aiClearedCount: 0
      };
      jobs.push(newJob);
    }
    localStorage.setItem(KEYS.JOBS, JSON.stringify(jobs));
    return true;
  },
  deleteJob: (id) => {
    let jobs = JSON.parse(localStorage.getItem(KEYS.JOBS));
    jobs = jobs.filter(j => j.id !== id);
    localStorage.setItem(KEYS.JOBS, JSON.stringify(jobs));
    return true;
  },

  // Applicants Api
  getApplicants: () => {
    const applicants = JSON.parse(localStorage.getItem(KEYS.APPLICANTS));
    const jobs = JSON.parse(localStorage.getItem(KEYS.JOBS));
    // Join job titles just in case
    return applicants.map(app => {
      const job = jobs.find(j => j.id === app.appliedJobId);
      return {
        ...app,
        appliedJobTitle: job ? job.title : app.appliedJobTitle
      };
    });
  },
  getApplicant: (id) => {
    const applicants = JSON.parse(localStorage.getItem(KEYS.APPLICANTS));
    const app = applicants.find(a => a.id === id);
    if (!app) return null;
    const jobs = JSON.parse(localStorage.getItem(KEYS.JOBS));
    const job = jobs.find(j => j.id === app.appliedJobId);
    return {
      ...app,
      appliedJobTitle: job ? job.title : app.appliedJobTitle
    };
  },
  updateApplicant: (id, data) => {
    const applicants = JSON.parse(localStorage.getItem(KEYS.APPLICANTS));
    const idx = applicants.findIndex(a => a.id === id);
    if (idx !== -1) {
      applicants[idx] = { ...applicants[idx], ...data };
      localStorage.setItem(KEYS.APPLICANTS, JSON.stringify(applicants));

      // If status changed to Hired, update job hired stats, etc if necessary
      return true;
    }
    return false;
  },
  bulkUpdateApplicantsStatus: (ids, status) => {
    const applicants = JSON.parse(localStorage.getItem(KEYS.APPLICANTS));
    const updated = applicants.map(app => {
      if (ids.includes(app.id)) {
        return { ...app, currentStatus: status };
      }
      return app;
    });
    localStorage.setItem(KEYS.APPLICANTS, JSON.stringify(updated));
    return true;
  },

  // Employees Api
  getEmployees: () => JSON.parse(localStorage.getItem(KEYS.EMPLOYEES)),
  saveEmployee: (employee) => {
    const employees = JSON.parse(localStorage.getItem(KEYS.EMPLOYEES));
    if (employee.id) {
      const idx = employees.findIndex(e => e.id === employee.id);
      if (idx !== -1) employees[idx] = { ...employees[idx], ...employee };
    } else {
      const newEmp = {
        ...employee,
        id: `emp-${Date.now()}`,
        status: 'Active',
        createdDate: new Date().toISOString().split('T')[0],
        lastLogin: 'Never logged in',
        companyCode: COMPANY_CODE
      };
      employees.push(newEmp);

      // Increment employee usage in billing
      const billing = JSON.parse(localStorage.getItem(KEYS.BILLING));
      billing.employeesUsed = Math.min(billing.employeesMax, billing.employeesUsed + 1);
      localStorage.setItem(KEYS.BILLING, JSON.stringify(billing));
    }
    localStorage.setItem(KEYS.EMPLOYEES, JSON.stringify(employees));
    return true;
  },
  toggleEmployeeStatus: (id) => {
    const employees = JSON.parse(localStorage.getItem(KEYS.EMPLOYEES));
    const idx = employees.findIndex(e => e.id === id);
    if (idx !== -1) {
      employees[idx].status = employees[idx].status === 'Active' ? 'Inactive' : 'Active';
      localStorage.setItem(KEYS.EMPLOYEES, JSON.stringify(employees));
      return true;
    }
    return false;
  },
  resetEmployeePassword: (id, newPassword) => {
    const employees = JSON.parse(localStorage.getItem(KEYS.EMPLOYEES));
    const idx = employees.findIndex(e => e.id === id);
    if (idx !== -1) {
      employees[idx].password = newPassword;
      localStorage.setItem(KEYS.EMPLOYEES, JSON.stringify(employees));
      return true;
    }
    return false;
  },
  deleteEmployee: (id) => {
    let employees = JSON.parse(localStorage.getItem(KEYS.EMPLOYEES));
    employees = employees.filter(e => e.id !== id);
    localStorage.setItem(KEYS.EMPLOYEES, JSON.stringify(employees));

    // Decrement employee usage in billing
    const billing = JSON.parse(localStorage.getItem(KEYS.BILLING));
    billing.employeesUsed = Math.max(0, billing.employeesUsed - 1);
    localStorage.setItem(KEYS.BILLING, JSON.stringify(billing));

    return true;
  },

  // Team Api
  getTeam: () => JSON.parse(localStorage.getItem(KEYS.TEAM)),
  saveTeamMember: (member) => {
    const team = JSON.parse(localStorage.getItem(KEYS.TEAM));
    if (member.id) {
      const idx = team.findIndex(t => t.id === member.id);
      if (idx !== -1) team[idx] = { ...team[idx], ...member };
    } else {
      const newMember = {
        ...member,
        id: `team-${Date.now()}`,
        status: 'Active'
      };
      team.push(newMember);
    }
    localStorage.setItem(KEYS.TEAM, JSON.stringify(team));
    return true;
  },
  removeTeamMember: (id) => {
    let team = JSON.parse(localStorage.getItem(KEYS.TEAM));
    team = team.filter(t => t.id !== id);
    localStorage.setItem(KEYS.TEAM, JSON.stringify(team));
    return true;
  },

  // Company Profile Api
  getProfile: () => JSON.parse(localStorage.getItem(KEYS.PROFILE)),
  saveProfile: (profile) => {
    localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
    return true;
  },

  // Billing / Plan Api
  getBilling: () => JSON.parse(localStorage.getItem(KEYS.BILLING)),
  getBillingHistory: () => JSON.parse(localStorage.getItem(KEYS.BILLING_HISTORY)),
  getPlans: () => ALL_PLANS,
  changePlan: (planName) => {
    const plan = ALL_PLANS.find(p => p.name === planName);
    if (!plan) return false;

    // Update Billing Plan
    const billing = JSON.parse(localStorage.getItem(KEYS.BILLING));
    billing.planName = `${plan.name} Employer`;
    billing.price = `${plan.price}/month`;
    billing.jobsMax = plan.limits.jobsMax;
    billing.employeesMax = plan.limits.employeesMax;
    billing.aiMax = plan.limits.aiMax;
    billing.billingDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' });
    localStorage.setItem(KEYS.BILLING, JSON.stringify(billing));

    // Add to history
    const history = JSON.parse(localStorage.getItem(KEYS.BILLING_HISTORY));
    history.unshift({
      id: `inv-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      planName: `${plan.name} Employer`,
      amount: plan.price,
      status: 'Paid',
      paymentMethod: 'Card (**** 4242)'
    });
    localStorage.setItem(KEYS.BILLING_HISTORY, JSON.stringify(history));

    return true;
  }
};
