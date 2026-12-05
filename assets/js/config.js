/*
  SamzCo storefront configuration.
  Edit ONLY this file to change products, prices and links.
  Every "Buy" button opens the product's live Etsy listing (SamzCoDesigns).
  Checkout, payment and the download are handled by Etsy. This site never takes payment.

  EMAIL SIGN-UP
  `emailFormAction` is the URL of a real form service. While it is empty (or no free file
  exists) the sign-up box is hidden, so visitors never see a form that does nothing.
*/
window.SAMZCO_CONFIG = {
  brand: "SamzCo",
  shopUrl: "https://www.etsy.com/shop/SamzCoDesigns",
  supportEmail: "gm.samzco@gmail.com",
  emailFormAction: "",
  freeGiftName: "",
  aiDisclosure: "Created by SamzCo with AI assistance; reviewed and checked by our team.",
  products: [
  {
    "id": "budget",
    "num": 1,
    "type": "Excel",
    "price": 8.99,
    "image": "assets/img/budget.jpg",
    "name": "2027 Ultimate Budget Dashboard",
    "blurb": "Plan and track a full year of income and expenses. Enter your figures by month and the dashboard totals them, with 3 charts, a savings goals tracker and a top-spending summary.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "Dashboard, Monthly Budget, Expense Categories and Savings Goals sheets",
      "3 charts: income, spending and category breakdown",
      "Start Here sheet explaining how to use it"
    ],
    "checkout": "https://www.etsy.com/listing/4632201758"
  },
  {
    "id": "p5030",
    "num": 2,
    "type": "Excel",
    "price": 6.99,
    "image": "assets/img/p5030.jpg",
    "name": "50/30/20 Paycheck and Debt Tracker",
    "blurb": "Split every paycheck into needs, wants and savings, see where the money really went, and track your debt payoff in one workbook.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "Paycheck Planner, Summary and Debt Snowball sheets (payoff months and interest)",
      "Charts of your target vs actual split",
      "Start Here sheet explaining how to use it"
    ],
    "checkout": "https://www.etsy.com/listing/4632208556"
  },
  {
    "id": "books",
    "num": 3,
    "type": "Excel",
    "price": 9.99,
    "image": "assets/img/books.jpg",
    "name": "Small Business Bookkeeping Ledger",
    "blurb": "Record income and expenses, follow invoices and see a profit and loss summary. A tracking tool for small businesses and freelancers, not tax or accounting advice.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "Transactions, Profit and Loss, Invoices and Lists sheets",
      "Income vs expenses chart",
      "Start Here sheet explaining how to use it"
    ],
    "checkout": "https://www.etsy.com/listing/4632265938"
  },
  {
    "id": "jobs",
    "num": 7,
    "type": "Excel",
    "price": 9.99,
    "image": "assets/img/jobs.jpg",
    "name": "Job Search Tracker",
    "blurb": "Log applications, interview stages and follow-ups, prepare answers, keep networking contacts and compare job offers, with a dashboard that counts it all for you.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "Dashboard, Applications, Interview Prep, Networking and Offer Compare sheets",
      "Pipeline chart",
      "Start Here sheet explaining how to use it"
    ],
    "checkout": "https://www.etsy.com/listing/4632279989"
  },
  {
    "id": "freelancer",
    "num": 8,
    "type": "Excel",
    "price": 11.99,
    "image": "assets/img/freelancer.jpg",
    "name": "Freelancer Invoice and Client Tracker",
    "blurb": "Keep clients in one place, build a simple invoice with automatic totals, track payments and follow a 16-step onboarding checklist. A dashboard shows what is outstanding and overdue. No expense tracking.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "Dashboard, Client CRM, Invoice Builder, Payment Tracker and Onboarding Checklist sheets",
      "Printable one-page invoice with editable discount and tax",
      "Start Here sheet explaining how to use it"
    ],
    "checkout": "https://www.etsy.com/listing/4632287008"
  },
  {
    "id": "rental",
    "num": 11,
    "type": "Excel",
    "price": 12.99,
    "image": "assets/img/p11.jpg",
    "name": "Rental Property Tracker",
    "blurb": "A landlord's workbook for rent and expenses: tenants, lease dates, a rent log that flags paid, partial and unpaid, and net income for each property.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "Properties, Rent Log and Expenses sheets",
      "Summary with net income per property and a chart"
    ],
    "checkout": "https://www.etsy.com/listing/4632418988"
  },
  {
    "id": "wedding",
    "num": 12,
    "type": "Excel",
    "price": 14.99,
    "image": "assets/img/p12.jpg",
    "name": "Wedding Budget Planner",
    "blurb": "Budget 20 wedding categories, track vendor deposits and balances, and manage a 150-guest list with RSVP, meal choice and table.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "Budget, Vendors and Guest List sheets",
      "Summary with headcount and a chart"
    ],
    "checkout": "https://www.etsy.com/listing/4632420128"
  },
  {
    "id": "gpa",
    "num": 13,
    "type": "Excel",
    "price": 8.99,
    "image": "assets/img/p13.jpg",
    "name": "Student GPA Calculator and Assignment Tracker",
    "blurb": "Track courses, weighted assignments and overdue work, and see your GPA on a standard 4.0 scale that you can edit to match your school.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "Courses, Assignments and GPA Summary sheets",
      "Chart of your grade by course"
    ],
    "checkout": "https://www.etsy.com/listing/4632414939"
  },
  {
    "id": "inventory",
    "num": 14,
    "type": "Excel",
    "price": 13.99,
    "image": "assets/img/p14.jpg",
    "name": "Small Business Inventory Tracker",
    "blurb": "Follow stock, cost and price for every item, log what comes in and goes out, and get a REORDER flag when stock runs low.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "Items, Movements and Summary sheets (stock value and margin)",
      "Chart of stock value by item"
    ],
    "checkout": "https://www.etsy.com/listing/4632415625"
  },
  {
    "id": "social",
    "num": 15,
    "type": "Excel",
    "price": 11.99,
    "image": "assets/img/p15.jpg",
    "name": "Social Media Content Calendar",
    "blurb": "Plan 90 posts by date, platform and content type, keep an idea bank, and see planned vs posted at a glance.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "90-row Calendar and a 30-space Idea Bank",
      "Summary by platform with a chart"
    ],
    "checkout": "https://www.etsy.com/listing/4632416265"
  },
  {
    "id": "networth",
    "num": 16,
    "type": "Excel",
    "price": 9.99,
    "image": "assets/img/p16.jpg",
    "name": "Net Worth Tracker",
    "blurb": "List your assets and liabilities, take a monthly snapshot, and watch your net worth trend on a chart. Works with any currency.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "Assets, Liabilities and Monthly Snapshots sheets",
      "Summary with net worth, debt and monthly change"
    ],
    "checkout": "https://www.etsy.com/listing/4632416825"
  },
  {
    "id": "reno",
    "num": 17,
    "type": "Excel",
    "price": 12.99,
    "image": "assets/img/p17.jpg",
    "name": "Home Renovation Budget Tracker",
    "blurb": "Plan a renovation room by room with estimates, actual costs and amounts paid, with over/under flags and a 10% contingency line.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "Task list by room with status tracking",
      "Summary with budget left and a chart of estimate vs actual"
    ],
    "checkout": "https://www.etsy.com/listing/4632832519"
  },
  {
    "id": "subs",
    "num": 18,
    "type": "Excel",
    "price": 7.99,
    "image": "assets/img/p18.jpg",
    "name": "Subscription and Bill Tracker",
    "blurb": "List every bill and subscription once. The workbook works out the monthly and yearly cost, groups them by category and lets you mark cancelled ones inactive.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "Bills sheet with frequency, due day and Active toggle",
      "Summary by category with a chart"
    ],
    "checkout": "https://www.etsy.com/listing/4632902109"
  },
  {
    "id": "etsycalc",
    "num": 19,
    "type": "Excel",
    "price": 14.99,
    "image": "assets/img/p19.jpg",
    "name": "Etsy Seller Profit Calculator",
    "blurb": "Work out your net profit and margin on each sale, and the price you need to hit a target profit. You type your own fees, so nothing is hard-coded.",
    "includes": [
      "Blank workbook and filled example workbook (2 Excel files)",
      "Fee Settings and Products sheets",
      "Monthly and yearly profit summary with a chart"
    ],
    "checkout": "https://www.etsy.com/listing/4632908858"
  },
  {
    "id": "daily",
    "num": 4,
    "type": "PDF",
    "price": 6.99,
    "image": "assets/img/adhd.jpg",
    "name": "Daily Focus and Time-Block Planner",
    "blurb": "A 7-page printable daily planner with simple, uncluttered pages for tasks, priorities and breaks. A planning tool, not medical advice or treatment.",
    "includes": [
      "7-page PDF, US Letter",
      "Print at home or at a print shop"
    ],
    "checkout": "https://www.etsy.com/listing/4632269696"
  },
  {
    "id": "goal",
    "num": 5,
    "type": "PDF",
    "price": 7.99,
    "image": "assets/img/goal.jpg",
    "name": "90-Day Goal and Habit Workbook",
    "blurb": "A 14-page printable workbook for setting goals and tracking progress and habits over 90 days.",
    "includes": [
      "14-page PDF, US Letter",
      "Print at home or at a print shop"
    ],
    "checkout": "https://www.etsy.com/listing/4632271222"
  },
  {
    "id": "meal",
    "num": 6,
    "type": "PDF",
    "price": 5.99,
    "image": "assets/img/meal.jpg",
    "name": "Weekly Meal and Grocery Planner",
    "blurb": "Blank printable worksheets for planning the week's meals, using what you already have and keeping a grocery list. Contains no recipes and no diet advice.",
    "includes": [
      "6-page PDF, US Letter",
      "Weekly meal map (two weeks), pantry check, grocery list, budget check"
    ],
    "checkout": "https://www.etsy.com/listing/4632284338"
  },
  {
    "id": "wall",
    "num": 9,
    "type": "PDF",
    "price": 6.99,
    "image": "assets/img/wall.jpg",
    "name": "Minimalist Typography Wall Prints (Set of 3)",
    "blurb": "Three minimalist typography prints, Deep Work, Focus and Show Up Daily, for a desk or home office. Digital file only; no frame or paper included.",
    "includes": [
      "3 prints plus a printing-notes page, US Letter",
      "Print at home or at a print shop"
    ],
    "checkout": "https://www.etsy.com/listing/4632288546"
  },
  {
    "id": "sop",
    "num": 20,
    "type": "PDF",
    "price": 12.99,
    "image": "assets/img/p20.jpg",
    "name": "Small Business SOP Templates",
    "blurb": "Printable pages for writing down how your business runs: SOP templates, opening and closing checklists, a process map, a roles page, a training log and an index. Includes a filled example.",
    "includes": [
      "12-page PDF, US Letter",
      "Blank pages and a filled-in example"
    ],
    "checkout": "https://www.etsy.com/listing/4632909562"
  },
  {
    "id": "study",
    "num": 21,
    "type": "PDF",
    "price": 9.99,
    "image": "assets/img/p21.jpg",
    "name": "Student Study Planner and Exam Prep System",
    "blurb": "Plan the semester, build a weekly study schedule and exam countdown, track topic confidence and study sessions, and reflect after each exam.",
    "includes": [
      "10-page PDF, US Letter",
      "Blank pages and a filled-in example"
    ],
    "checkout": "https://www.etsy.com/listing/4632910242"
  },
  {
    "id": "event",
    "num": 22,
    "type": "PDF",
    "price": 8.99,
    "image": "assets/img/p22.jpg",
    "name": "Event and Party Planner",
    "blurb": "Everything for one event on paper: overview and budget, guest list and RSVPs, a countdown timeline, menu and shopping list, vendors and a day-of schedule.",
    "includes": [
      "10-page PDF, US Letter",
      "Blank pages and filled-in examples"
    ],
    "checkout": "https://www.etsy.com/listing/4632905065"
  },
  {
    "id": "wall2",
    "num": 23,
    "type": "PDF",
    "price": 7.99,
    "image": "assets/img/p23.jpg",
    "name": "Minimalist Desk Wall Art Set of 3 (Set 2)",
    "blurb": "Three original typographic prints for a desk or study wall, in Letter size so they scale to common frame sizes, with a short print and frame guide. Digital file only.",
    "includes": [
      "3 prints plus a print and frame guide (5-page PDF, US Letter)",
      "Print at home or at a print shop"
    ],
    "checkout": "https://www.etsy.com/listing/4632905847"
  },
  {
    "id": "review",
    "num": 24,
    "type": "PDF",
    "price": 9.99,
    "image": "assets/img/p24.jpg",
    "name": "Weekly Review and Reflection Journal",
    "blurb": "Twelve weekly review pages with a habit tracker, three monthly reviews and a quarterly reflection, with a how-to page and a filled example week.",
    "includes": [
      "19-page PDF, US Letter",
      "Print at home or at a print shop"
    ],
    "checkout": "https://www.etsy.com/listing/4632912390"
  },
  {
    "id": "home",
    "num": 25,
    "type": "PDF",
    "price": 12.99,
    "image": "assets/img/p25.jpg",
    "name": "Home Management Binder",
    "blurb": "Household information and emergency contacts, a cleaning routine, a seasonal maintenance schedule, an appliance and warranty log, a home inventory and a bills-due calendar.",
    "includes": [
      "12-page PDF, US Letter",
      "Blank pages and filled-in examples"
    ],
    "checkout": "https://www.etsy.com/listing/4632907071"
  }
],
  bundle: {
    id: "bundle", type: "Bundle", price: 29.99, image: "assets/img/bundle.jpg",
    name: "The Complete Planner and Spreadsheet Bundle",
    blurb: "Nine of our products in one ZIP: 5 Excel workbooks (each with a blank and a filled example copy) and 4 printable PDFs. 14 files in total.",
    includes: ["10 Excel files and 4 PDFs", "Everything listed on this page"],
    contents: ["budget", "p5030", "books", "jobs", "freelancer", "daily", "goal", "meal", "wall"],
    checkout: "https://www.etsy.com/listing/4632284515"
  }
};
