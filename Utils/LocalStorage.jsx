const employees = [
  {
    "id": 1,
    "email": "employee1@gmail.com",
    "password": "123",
    "tasks": [
      {
        "taskId": 1,
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Design Login Page",
        "taskDescription": "Create a responsive login page using React and CSS.",
        "taskDate": "2026-11-29",
        "category": "Development"
      },
      {
        "taskId": 2,
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Create Navbar",
        "taskDescription": "Design and implement a responsive navigation bar.",
        "taskDate": "2026-11-26",
        "category": "Development"
      },
      {
        "taskId": 3,
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Update Documentation",
        "taskDescription": "Update the project documentation with new features.",
        "taskDate": "2026-11-25",
        "category": "Documentation"
      }
    ]
  },
  {
    "id": 2,
    "email": "employee2@gmail.com",
    "password": "123",
    "tasks": [
      {
        "taskId": 1,
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Build Dashboard",
        "taskDescription": "Develop the main dashboard UI with reusable components.",
        "taskDate": "2026-11-30",
        "category": "Development"
      },
      {
        "taskId": 2,
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Fix CSS Issues",
        "taskDescription": "Resolve alignment and responsive design issues.",
        "taskDate": "2026-11-27",
        "category": "Bug Fixing"
      },
      {
        "taskId": 3,
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "API Integration",
        "taskDescription": "Connect frontend components with backend REST APIs.",
        "taskDate": "2026-12-01",
        "category": "Development"
      }
    ]
  },
  {
    "id": 3,
    "email": "employee3@gmail.com",
    "password": "123",
    "tasks": [
      {
        "taskId": 1,
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Create Database Schema",
        "taskDescription": "Design database collections and define required fields.",
        "taskDate": "2026-11-29",
        "category": "Database"
      },
      {
        "taskId": 2,
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Database Connection",
        "taskDescription": "Configure and test the MongoDB database connection.",
        "taskDate": "2026-11-26",
        "category": "Database"
      },
      {
        "taskId": 3,
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Optimize Queries",
        "taskDescription": "Improve database query performance and response time.",
        "taskDate": "2026-11-24",
        "category": "Optimization"
      }
    ]
  },
  {
    "id": 4,
    "email": "employee4@gmail.com",
    "password": "123",
    "tasks": [
      {
        "taskId": 1,
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Write Unit Tests",
        "taskDescription": "Write unit tests for authentication and user modules.",
        "taskDate": "2026-12-01",
        "category": "Testing"
      },
      {
        "taskId": 2,
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Test Login Functionality",
        "taskDescription": "Test login and logout functionality across browsers.",
        "taskDate": "2026-11-27",
        "category": "Testing"
      },
      {
        "taskId": 3,
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Bug Reporting",
        "taskDescription": "Identify and report issues found during application testing.",
        "taskDate": "2026-12-02",
        "category": "Bug Fixing"
      }
    ]
  },
  {
    "id": 5,
    "email": "employee5@gmail.com",
    "password": "123",
    "tasks": [
      {
        "taskId": 1,
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Create Project Report",
        "taskDescription": "Prepare a detailed report of project development progress.",
        "taskDate": "2026-11-30",
        "category": "Documentation"
      },
      {
        "taskId": 2,
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Design Profile Page",
        "taskDescription": "Create a user profile page with editable information.",
        "taskDate": "2026-11-25",
        "category": "Design"
      },
      {
        "taskId": 3,
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Deploy Application",
        "taskDescription": "Deploy the application and configure production settings.",
        "taskDate": "2026-11-26",
        "category": "Deployment"
      }
    ]
  }
]


const admin = [
  {
    "id": 1,
    "email": "admin@gmail.com",
    "password": "123"
  }
]


export const setLocalStorage = ()=>{
      localStorage.setItem('employees' , JSON.stringify(employees))
      localStorage.setItem('admin' , JSON.stringify(admin))

}

export const getLocalStorage = ()=>{
    const employees =  JSON.parse( localStorage.getItem('employees'))
    const admin= JSON.parse(localStorage.getItem('admin'))
    console.log(employees,admin);
}