export interface Transaction {
  id: string
  type: "income" | "expense"
  category: string
  amount: number
  description: string
  date: string
}

export interface Budget {
  id: string
  category: string
  limit: number
  spent: number
  month: string
}

export interface Investment {
  id: string
  name: string
  type: "fd" | "mutual_fund" | "stocks" | "ppf" | "gold" | "crypto" | "nps" | "bonds" | "others"
  amount: number
  currentValue: number
  expectedReturn: number
  riskLevel: "low" | "medium" | "high"
  createdAt: string
}

export interface Savings {
  id: string
  goalName: string
  targetAmount: number
  currentAmount: number
  targetDate: string
  description: string
  createdAt: string
}

const TRANSACTIONS_KEY = "pfm_transactions"
const BUDGETS_KEY = "pfm_budgets"
const INVESTMENTS_KEY = "pfm_investments"
const SAVINGS_KEY = "pfm_savings"

const PREDEFINED_TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    type: "income",
    category: "Salary",
    amount: 50000,
    description: "Monthly Salary",
    date: "2024-01-01",
  },
  {
    id: "2",
    type: "expense",
    category: "Food",
    amount: 3500,
    description: "Groceries",
    date: "2024-01-02",
  },
  {
    id: "3",
    type: "expense",
    category: "Utilities",
    amount: 2000,
    description: "Electricity bill",
    date: "2024-01-03",
  },
  {
    id: "4",
    type: "income",
    category: "Freelance",
    amount: 15000,
    description: "Project payment",
    date: "2024-01-05",
  },
  {
    id: "5",
    type: "expense",
    category: "Entertainment",
    amount: 2500,
    description: "Movie tickets and dinner",
    date: "2024-01-06",
  },
  {
    id: "6",
    type: "expense",
    category: "Transport",
    amount: 1500,
    description: "Fuel",
    date: "2024-01-07",
  },
  {
    id: "7",
    type: "expense",
    category: "Shopping",
    amount: 5000,
    description: "Clothes shopping",
    date: "2024-01-08",
  },
  {
    id: "8",
    type: "income",
    category: "Bonus",
    amount: 25000,
    description: "Annual bonus",
    date: "2024-01-10",
  },
]

const PREDEFINED_BUDGETS: Budget[] = [
  {
    id: "1",
    category: "Food",
    limit: 5000,
    spent: 3500,
    month: "2024-01",
  },
  {
    id: "2",
    category: "Utilities",
    limit: 3000,
    spent: 2000,
    month: "2024-01",
  },
  {
    id: "3",
    category: "Entertainment",
    limit: 5000,
    spent: 2500,
    month: "2024-01",
  },
  {
    id: "4",
    category: "Transport",
    limit: 3000,
    spent: 1500,
    month: "2024-01",
  },
]

const PREDEFINED_INVESTMENTS: Investment[] = [
  {
    id: "inv1",
    name: "Fixed Deposit (SBI)",
    type: "fd",
    amount: 100000,
    currentValue: 100000,
    expectedReturn: 7500, // 7.5% annual return (updated FD rate as per latest Nov 2024)
    riskLevel: "low",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inv2",
    name: "PPF (Public Provident Fund)",
    type: "ppf",
    amount: 150000,
    currentValue: 150000,
    expectedReturn: 10650, // 7.1% annual return (official PPF rate for 2024)
    riskLevel: "low",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inv3",
    name: "Mutual Fund (NIFTY 50)",
    type: "mutual_fund",
    amount: 200000,
    currentValue: 230000,
    expectedReturn: 34000, // 17.67% average annual return (2024 performance)
    riskLevel: "medium",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inv4",
    name: "Government Bonds",
    type: "bonds",
    amount: 120000,
    currentValue: 120000,
    expectedReturn: 7200, // 6% annual return (GOI security bonds)
    riskLevel: "low",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inv5",
    name: "National Pension System (NPS)",
    type: "nps",
    amount: 100000,
    currentValue: 110000, // 10% estimated growth
    expectedReturn: 11000, // 10-12% historical average
    riskLevel: "medium",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inv6",
    name: "Gold (10 grams @ ₹7,371/gram)",
    type: "gold",
    amount: 73710, // 10 grams at current price ₹7,371 per gram (Nov 22, 2024)
    currentValue: 73710,
    expectedReturn: 2948, // 4% annual appreciation
    riskLevel: "medium",
    createdAt: new Date().toISOString(),
  },
  {
    id: "inv7",
    name: "Bitcoin (0.01 BTC)",
    type: "crypto",
    amount: 42800, // Approximate at $430 USD per 0.01 BTC (Nov 2024)
    currentValue: 42800,
    expectedReturn: 10700, // 25% historical growth rate
    riskLevel: "high",
    createdAt: new Date().toISOString(),
  },
]

const PREDEFINED_SAVINGS: Savings[] = []

export const storageUtils = {
  getTransactions: (): Transaction[] => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(TRANSACTIONS_KEY)
    if (!data) {
      localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(PREDEFINED_TRANSACTIONS))
      return PREDEFINED_TRANSACTIONS
    }
    return JSON.parse(data)
  },

  addTransaction: (transaction: Omit<Transaction, "id">) => {
    const transactions = storageUtils.getTransactions()
    const newTransaction = {
      ...transaction,
      id: Date.now().toString(),
    }
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify([...transactions, newTransaction]))
    return newTransaction
  },

  deleteTransaction: (id: string) => {
    const transactions = storageUtils.getTransactions()
    const filtered = transactions.filter((t) => t.id !== id)
    localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(filtered))
  },

  getBudgets: (): Budget[] => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(BUDGETS_KEY)
    if (!data) {
      localStorage.setItem(BUDGETS_KEY, JSON.stringify(PREDEFINED_BUDGETS))
      return PREDEFINED_BUDGETS
    }
    return JSON.parse(data)
  },

  addBudget: (budget: Omit<Budget, "id">) => {
    const budgets = storageUtils.getBudgets()
    const newBudget = {
      ...budget,
      id: Date.now().toString(),
    }
    localStorage.setItem(BUDGETS_KEY, JSON.stringify([...budgets, newBudget]))
    return newBudget
  },

  deleteBudget: (id: string) => {
    const budgets = storageUtils.getBudgets()
    const filtered = budgets.filter((b) => b.id !== id)
    localStorage.setItem(BUDGETS_KEY, JSON.stringify(filtered))
  },

  getInvestments: (): Investment[] => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(INVESTMENTS_KEY)
    if (!data) {
      localStorage.setItem(INVESTMENTS_KEY, JSON.stringify(PREDEFINED_INVESTMENTS))
      return PREDEFINED_INVESTMENTS
    }
    return JSON.parse(data)
  },

  addInvestment: (investment: Omit<Investment, "id" | "createdAt">) => {
    const investments = storageUtils.getInvestments()
    const newInvestment = {
      ...investment,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    localStorage.setItem(INVESTMENTS_KEY, JSON.stringify([...investments, newInvestment]))
    return newInvestment
  },

  deleteInvestment: (id: string) => {
    const investments = storageUtils.getInvestments()
    const filtered = investments.filter((i) => i.id !== id)
    localStorage.setItem(INVESTMENTS_KEY, JSON.stringify(filtered))
  },

  getSavings: (): Savings[] => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(SAVINGS_KEY)
    return data ? JSON.parse(data) : []
  },

  addSavings: (savings: Omit<Savings, "id" | "createdAt">) => {
    const allSavings = storageUtils.getSavings()
    const newSavings = {
      ...savings,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    localStorage.setItem(SAVINGS_KEY, JSON.stringify([...allSavings, newSavings]))
    return newSavings
  },

  deleteSavings: (id: string) => {
    const allSavings = storageUtils.getSavings()
    const filtered = allSavings.filter((s) => s.id !== id)
    localStorage.setItem(SAVINGS_KEY, JSON.stringify(filtered))
  },

  updateSavings: (id: string, updates: Partial<Savings>) => {
    const allSavings = storageUtils.getSavings()
    const updated = allSavings.map((s) => (s.id === id ? { ...s, ...updates } : s))
    localStorage.setItem(SAVINGS_KEY, JSON.stringify(updated))
  },
}
