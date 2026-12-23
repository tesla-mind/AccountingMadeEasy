export type JournalEntry = {
  category: "Sales" | "Expenses" | "Assets" | "Loans";
  transaction: string;
  debit: string;
  credit: string;
  reason: string;
};

export type Lesson = { title: string; description: string };
export type FaqItem = { question: string; answer: string };
export type Resource = {
  id: number;
  title: string;
  category: "Cheat Sheets" | "Templates" | "Guides" | "Checklists";
  format: string;
  description: string;
  preview: string;
};

export const journalEntries: JournalEntry[] = [
  { category: "Sales", transaction: "Sold bread for ₦25,000 cash", debit: "Cash (₦25,000)", credit: "Sales Income (₦25,000)", reason: "Cash went up and income went up." },
  { category: "Sales", transaction: "Sold cakes on credit to a café (₦40,000)", debit: "Accounts Receivable (₦40,000)", credit: "Sales Income (₦40,000)", reason: "Customer promises to pay later." },
  { category: "Expenses", transaction: "Paid shop rent of ₦50,000", debit: "Rent Expense (₦50,000)", credit: "Cash (₦50,000)", reason: "Rent cost went up; cash went down." },
  { category: "Expenses", transaction: "Bought flour & sugar for ₦18,000", debit: "Inventory / Supplies (₦18,000)", credit: "Cash (₦18,000)", reason: "Spent cash to stock ingredients." },
  { category: "Assets", transaction: "Bought a new oven for ₦320,000", debit: "Equipment (₦320,000)", credit: "Cash (₦320,000)", reason: "Traded cash for a long-term asset." },
  { category: "Loans", transaction: "Received a bank loan of ₦150,000", debit: "Cash (₦150,000)", credit: "Bank Loan (₦150,000)", reason: "Cash went up, and debt went up." },
  { category: "Loans", transaction: "Repaid ₦30,000 of the bank loan", debit: "Bank Loan (₦30,000)", credit: "Cash (₦30,000)", reason: "Debt shrunk and cash went down." },
];

export const accountingLessons: Lesson[] = [
  { title: "What is Accounting?", description: "Accounting is simply keeping a neat diary of money. Every time cash comes in (sales) or goes out (rent, flour), you write it down so you know whether you are winning or losing money." },
  { title: "Assets vs Liabilities", description: "Assets put money in your pocket (cash, oven, delivery bike). Liabilities are promises to pay money later (bank loan, unpaid supplier bill)." },
  { title: "Debit & Credit Made Easy", description: "Think of DEAD CLIC: Debits increase Expenses, Assets, and Drawings. Credits increase Liabilities, Income, and Capital." },
  { title: "The Balance Sheet", description: "A snapshot of one single day showing everything you own (Assets), everything you owe (Liabilities), and what’s left for the owner (Equity)." },
  { title: "Income Statement (Profit & Loss)", description: "One simple formula: Total Sales − Total Expenses = Profit (or Loss). It covers a period of time, like one month or one year." },
  { title: "Cash Flow Basics", description: "Profit is NOT the same as cash! If you sell bread on credit today, you earned a sale, but your cash box is still empty until the customer pays." },
  { title: "Intro to IFRS", description: "International Financial Reporting Standards (IFRS) make sure a company’s report in Abuja can be understood easily by an investor in London." },
  { title: "Financial Management Basics", description: "Always keep a small cash buffer for emergencies, track your monthly budget, and only borrow money for things that help you earn more income." },
];

export const auditingLessons: Lesson[] = [
  { title: "Internal vs External Audit", description: "Internal auditors work inside the company to help improve habits. External auditors are independent outsiders who confirm the year-end report is fair." },
  { title: "What is Materiality?", description: "A ₦50 missing receipt in a ₦100 million company won’t change anyone’s decision—it’s not “material.” A ₦10 million error definitely is!" },
  { title: "Audit Evidence (Proof)", description: "Auditors don’t just take someone’s word for it—they ask for bank statements, supplier invoices, and signed delivery notes." },
  { title: "The 4 Audit Opinions", description: "Clean (Unmodified): All good! Qualified: Mostly good, one small issue. Adverse: Big errors found. Disclaimer: Not enough records to decide." },
];

export const faqItems: FaqItem[] = [
  { question: "Do I need to be good at math?", answer: "Not at all! Accounting uses basic adding, subtracting, multiplying, and dividing—the same math you use when shopping at the market." },
  { question: "Is Accounting Made Simple really free?", answer: "Yes! All lessons, interactive calculators, checklists, and cheat sheets on this site are 100% free to use anytime." },
  { question: "What is IFRS in simple terms?", answer: "Think of IFRS like football rules used worldwide. It’s a shared rulebook so companies in Nigeria, the UK, and Canada prepare financial reports the same way." },
  { question: "Who are these lessons made for?", answer: "Students, entrepreneurs, freelancers, and anyone who wants to finally understand financial statements without falling asleep." },
];

export const resources: Resource[] = [
  { id: 1, title: "Debit & Credit Cheat Sheet", category: "Cheat Sheets", format: "PDF • 1 Page", description: "The DEAD CLIC rule on one printable sheet.", preview: "DEAD = Debit increases:\n• Expenses (Rent, Flour)\n• Assets (Cash, Oven)\n• Drawings\n\nCLIC = Credit increases:\n• Liabilities (Loans)\n• Income (Sales)\n• Capital" },
  { id: 2, title: "Monthly Budget Template", category: "Templates", format: "Excel / Sheet", description: "Track monthly income, bills, and savings easily.", preview: "Category        | Planned  | Actual\nSales Income    | ₦500,000 | ₦540,000\nRent & Bills    | ₦120,000 | ₦120,000\nSupplies        | ₦180,000 | ₦165,000\nNET SAVINGS     | ₦200,000 | ₦255,000" },
  { id: 3, title: "Mama Tunde's Bakery Full Case Study", category: "Guides", format: "PDF • 4 Pages", description: "Follow a real bakery from buying flour to monthly profit.", preview: "Month 1 Summary:\nFlour & Sugar: ₦80,000\nBakery Oven:   ₦320,000\nCash in Till:  ₦100,000\nBank Loan:     ₦150,000\nMonthly Profit: ₦120,000" },
  { id: 4, title: "VAT Quick Guide", category: "Guides", format: "PDF • 2 Pages", description: "Plain-English guide to charging and remitting 7.5% VAT.", preview: "Sale Price: ₦100,000\nVAT (7.5%):  ₦7,500\nTotal Paid: ₦107,500\n\nTip: Always keep the VAT slice in a separate folder!" },
  { id: 5, title: "Audit Prep Checklist", category: "Checklists", format: "PDF • 1 Page", description: "10 simple items to gather before an auditor visits.", preview: "[ ] Numbered sales receipts\n[ ] Bank statements (12 months)\n[ ] Inventory count sheet\n[ ] Supplier invoices\n[ ] Payroll summary" },
  { id: 6, title: "IFRS Key Terms Glossary", category: "Cheat Sheets", format: "PDF • 2 Pages", description: "Global accounting terms explained in one sentence each.", preview: "• IFRS 15: Count sales when delivered.\n• IFRS 16: Show long-term leases on the Balance Sheet.\n• IAS 1: Keep reports clean and comparable." },
  { id: 7, title: "Balance Sheet Template", category: "Templates", format: "Excel / Sheet", description: "Plug in your own Assets, Liabilities, and Equity.", preview: "ASSETS\nCash:       ₦100,000\nInventory:   ₦80,000\nEquipment:  ₦320,000\nTOTAL:      ₦500,000\n\nLIABILITIES + EQUITY = ₦500,000" },
  { id: 8, title: "Profit & Loss Starter Sheet", category: "Templates", format: "Excel / Sheet", description: "Simple monthly Sales minus Expenses tracker.", preview: "Sales Revenue:       ₦450,000\nCost of Ingredients: (₦180,000)\nGross Profit:        ₦270,000\nRent & Wages:        (₦150,000)\nNET PROFIT:          ₦120,000" },
  { id: 9, title: "Tax Calendar Guide", category: "Checklists", format: "PDF • 1 Page", description: "Never miss monthly VAT, PAYE, or annual filing dates.", preview: "Monthly (by 21st): File & remit VAT\nMonthly (by 10th): Remit staff PAYE\nAnnual: File Company Income Tax return" },
  { id: 10, title: "Financial Ratios Made Simple", category: "Cheat Sheets", format: "PDF • 1 Page", description: "4 quick health-check ratios for any small business.", preview: "• Profit Margin = Profit ÷ Sales\n• Current Ratio = Current Assets ÷ Current Debts\n• Working Capital = Current Assets − Current Debts" },
];
