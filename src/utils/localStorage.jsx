// localStorage.clear();

const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "employee1@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Landing Page",
        taskDescription: "Create responsive landing page UI",
        taskDate: "2026-02-28",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Navbar Bug",
        taskDescription: "Resolve alignment issue in navbar",
        taskDate: "2026-02-20",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Integration",
        taskDescription: "Integrate payment gateway API",
        taskDate: "2026-02-22",
        category: "Backend"
      }
    ]
  },
  {
    id: 2,
    firstName: "Vihaan",
    email: "employee2@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Database Optimization",
        taskDescription: "Improve query performance",
        taskDate: "2026-02-27",
        category: "Database"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Login API",
        taskDescription: "Develop secure login endpoint",
        taskDate: "2026-02-18",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Unit Testing",
        taskDescription: "Write unit tests for auth module",
        taskDate: "2026-02-19",
        category: "Testing"
      }
    ]
  },
  {
    id: 3,
    firstName: "Kabir",
    email: "employee3@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Update Dashboard UI",
        taskDescription: "Redesign dashboard cards layout",
        taskDate: "2026-02-28",
        category: "Frontend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Bug Fix - Footer",
        taskDescription: "Fix overlapping footer issue",
        taskDate: "2026-02-15",
        category: "UI Fix"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Performance Audit",
        taskDescription: "Analyze website performance",
        taskDate: "2026-02-21",
        category: "Optimization"
      }
    ]
  },
  {
    id: 4,
    firstName: "Ishaan",
    email: "employee4@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "SEO Improvements",
        taskDescription: "Optimize meta tags and keywords",
        taskDate: "2026-02-26",
        category: "Marketing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Content Upload",
        taskDescription: "Upload blog posts to CMS",
        taskDate: "2026-02-17",
        category: "Content"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Email Template Design",
        taskDescription: "Design responsive email template",
        taskDate: "2026-02-23",
        category: "Design"
      }
    ]
  },
  {
    id: 5,
    firstName: "Rohan",
    email: "employee5@example.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 2,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Security Audit",
        taskDescription: "Check for vulnerabilities",
        taskDate: "2026-02-25",
        category: "Security"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Deploy Website",
        taskDescription: "Deploy latest build to server",
        taskDate: "2026-02-14",
        category: "Deployment"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Backup Database",
        taskDescription: "Create weekly database backup",
        taskDate: "2026-02-16",
        category: "Maintenance"
      }
    ]
  }
];

const admin = [
  {
    id: 101,
    email: "admin@me.com",
    password: "123"
  }
];

export const setLocalStorage = () => {
    if (!localStorage.getItem('employees')) {
        localStorage.setItem('employees', JSON.stringify(employees));
    }
    if (!localStorage.getItem('admin')) {
        localStorage.setItem('admin', JSON.stringify(admin));
    }
}

export const getLocalStorage = () => {
    let employees = null;
    let admin = null;

    try {
        const employeesRaw = localStorage.getItem('employees');
        if (employeesRaw && employeesRaw.trim().length > 0) {
            employees = JSON.parse(employeesRaw);
        }
        
        const adminRaw = localStorage.getItem('admin');
        if (adminRaw && adminRaw.trim().length > 0) {
            admin = JSON.parse(adminRaw);
        }
    } catch (e) {
        console.error("Error parsing localStorage data:", e);
    }

    return {employees, admin}
}