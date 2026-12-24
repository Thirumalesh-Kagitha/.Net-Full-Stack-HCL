using System;
using System.Collections.Generic;
using System.Linq;

namespace BankingManagement
{
    public class Transaction
    {
        public int TransactionId { get; set; }
        public string TransactionType { get; set; }
        public decimal TransactionAmount { get; set; }
        public DateTime TransactionDateTime { get; set; }
        public decimal RemainingBalance { get; set; }

        public Transaction(int id, string type, decimal amount, decimal remainingBalance)
        {
            TransactionId = id;
            TransactionType = type;
            TransactionAmount = amount;
            TransactionDateTime = DateTime.Now;
            RemainingBalance = remainingBalance;
        }

        public void Display()
        {
            Console.WriteLine(
                $"ID: {TransactionId} | Type: {TransactionType} | Amount: Rs. {TransactionAmount:N2} | " +
                $"Date: {TransactionDateTime:dd-MM-yyyy HH:mm:ss} | Remaining Balance: Rs. {RemainingBalance:N2}");
        }
    }

    public class BankAccount
    {
        // Instance variables: each account object has its own values.
        public long accountNumber;
        public string accountHolderName = "";
        public decimal balance;
        public string accountType = "";
        public int age;
        public char gender;
        public bool isActive;
        private string accountPin = "";

        // Static variables: shared by every BankAccount object.
        public static string bankName = "ABC Bank";
        public static int totalAccounts = 0;
        public static int totalTransactions = 0;

        public const decimal MINIMUM_BALANCE = 500m;
        public const decimal MAXIMUM_WITHDRAWAL = 25000m;
        public readonly DateTime accountCreatedDate;

        private readonly List<Transaction> transactions = new();

        public BankAccount()
        {
            accountCreatedDate = DateTime.Now;
        }

        public void CreateAccount()
        {
            Console.WriteLine("\n========== CREATE BANK ACCOUNT ==========");

            accountNumber = Program.ReadLong("Enter 10-digit account number: ");
            while (!ValidateAccountNumber(accountNumber))
            {
                Console.WriteLine("Invalid or duplicate account number. Please enter a unique 10-digit number.");
                accountNumber = Program.ReadLong("Enter account number: ");
            }

            Console.Write("Enter account holder name: ");
            accountHolderName = (Console.ReadLine() ?? "").Trim();
            while (string.IsNullOrWhiteSpace(accountHolderName))
            {
                Console.Write("Name cannot be empty. Enter name: ");
                accountHolderName = (Console.ReadLine() ?? "").Trim();
            }

            age = Program.ReadInt("Enter age: ");
            Console.Write("Enter gender (M/F/O): ");
            string genderInput = (Console.ReadLine() ?? "").Trim();
            gender = genderInput.Length > 0 ? char.ToUpper(genderInput[0]) : 'O';

            Console.WriteLine("\nSelect account type:");
            Console.WriteLine("1. Savings Account");
            Console.WriteLine("2. Current Account");
            Console.WriteLine("3. Salary Account");
            int typeChoice = Program.ReadInt("Enter choice: ");

            switch (typeChoice)
            {
                case 1:
                    accountType = "Savings";
                    break;
                case 2:
                    accountType = "Current";
                    break;
                case 3:
                    accountType = "Salary";
                    break;
                default:
                    Console.WriteLine("Invalid choice. Savings Account selected by default.");
                    accountType = "Savings";
                    break;
            }

            balance = Program.ReadDecimal("Enter opening balance (minimum Rs. 500): ");
            while (balance < MINIMUM_BALANCE)
            {
                Console.WriteLine("Opening balance must be at least Rs. 500.");
                balance = Program.ReadDecimal("Enter opening balance: ");
            }

            Console.Write("Create a 4-digit account PIN: ");
            accountPin = Console.ReadLine() ?? "";
            while (accountPin.Length != 4 || !accountPin.All(char.IsDigit))
            {
                Console.Write("PIN must contain exactly 4 digits. Enter PIN: ");
                accountPin = Console.ReadLine() ?? "";
            }

            isActive = true;
            totalAccounts++;
            Console.WriteLine("\nAccount created successfully!");
            DisplayAccountDetails();
        }

        public bool Authenticate()
        {
            int attempts = 0;

            while (attempts < 3)
            {
                Console.Write("Enter your 4-digit PIN: ");
                string enteredPin = Console.ReadLine() ?? "";

                if (enteredPin == accountPin)
                {
                    Console.WriteLine("Authentication successful.");
                    break; // Stop PIN verification after successful authentication.
                }

                attempts++;
                Console.WriteLine($"Incorrect PIN. Attempts remaining: {3 - attempts}");
            }

            if (attempts == 3)
            {
                Console.WriteLine("Account Temporarily Locked");
                return false;
            }

            return true;
        }

        public void Deposit(decimal amount)
        {
            if (!isActive)
            {
                Console.WriteLine("Warning: This account is inactive.");
            }
            else if (amount > 0)
            {
                decimal previousBalance = balance;
                balance += amount;
                AddTransaction("Deposit", amount);

                Console.WriteLine("\n========== TRANSACTION DETAILS ==========");
                Console.WriteLine("Transaction Type : Deposit");
                Console.WriteLine($"Deposit Amount   : Rs. {amount:N2}");
                Console.WriteLine($"Previous Balance : Rs. {previousBalance:N2}");
                Console.WriteLine($"Updated Balance  : Rs. {balance:N2}");
                Console.WriteLine("Transaction Completed Successfully!");
            }
            else
            {
                Console.WriteLine("Error: Deposit amount must be greater than zero.");
            }
        }

        public void Withdraw(decimal amount)
        {
            // Nested if-else validation.
            if (!isActive)
            {
                Console.WriteLine("Warning: This account is inactive.");
            }
            else
            {
                if (amount > 0)
                {
                    if (amount <= MAXIMUM_WITHDRAWAL)
                    {
                        if (balance >= amount)
                        {
                            if (balance - amount >= MINIMUM_BALANCE)
                            {
                                balance -= amount;
                                AddTransaction("Withdrawal", amount);
                                Console.WriteLine($"Withdrawal successful. Updated balance: Rs. {balance:N2}");
                            }
                            else
                            {
                                Console.WriteLine("Withdrawal denied. A minimum balance of Rs. 500 must remain.");
                            }
                        }
                        else
                        {
                            Console.WriteLine("Insufficient balance.");
                        }
                    }
                    else
                    {
                        Console.WriteLine($"Maximum withdrawal per transaction is Rs. {MAXIMUM_WITHDRAWAL:N2}.");
                    }
                }
                else
                {
                    Console.WriteLine("Withdrawal amount must be greater than zero.");
                }
            }
        }

        public decimal CheckBalance()
        {
            if (!isActive)
                Console.WriteLine("Warning: This account is inactive.");

            Console.WriteLine($"Available balance: Rs. {balance:N2}");
            Console.WriteLine($"Customer category: {GetCustomerCategory()}");
            return balance;
        }

        public void DisplayAccountDetails()
        {
            Console.WriteLine("\n==================================== BANK ACCOUNT DETAILS");
            Console.WriteLine($"Bank Name       : {bankName}");
            Console.WriteLine($"Account Number  : {accountNumber}");
            Console.WriteLine($"Account Holder  : {accountHolderName}");
            Console.WriteLine($"Account Type    : {accountType} Account");
            Console.WriteLine($"Age / Gender    : {age} / {gender}");
            Console.WriteLine($"Balance         : Rs. {balance:N2}");
            Console.WriteLine($"Account Status  : {(isActive ? "Active" : "Inactive")}");
            Console.WriteLine($"Customer Type   : {GetCustomerCategory()}");
            Console.WriteLine($"Created Date    : {accountCreatedDate:dd-MM-yyyy}");
        }

        public void DisplayTransactions()
        {
            Console.WriteLine("\n========== TRANSACTION HISTORY ==========");
            if (transactions.Count == 0)
            {
                Console.WriteLine("No successful transactions found.");
                return;
            }

            foreach (Transaction transaction in transactions)
                transaction.Display();
        }

        public decimal CalculateInterest()
        {
            decimal rate = accountType switch
            {
                "Savings" => 4.0m,
                "Current" => 0.0m,
                "Salary" => 3.5m,
                _ => 0.0m
            };

            decimal interest = CalculateAnnualInterest(balance, rate);
            Console.WriteLine($"Account Type: {accountType}");
            Console.WriteLine($"Annual Interest Rate: {rate}%");
            Console.WriteLine($"Annual Interest: Rs. {interest:N2}");
            Console.WriteLine($"Balance after one year: Rs. {balance + interest:N2}");

            Console.WriteLine("\nProjected balance for the next 5 years:");
            decimal projectedBalance = balance;
            for (int year = 1; year <= 5; year++)
            {
                projectedBalance += projectedBalance * rate / 100m;
                Console.WriteLine($"Year {year}: Rs. {projectedBalance:N2}");
            }

            return interest;
        }

        public string GetCustomerCategory()
        {
            if (balance >= 100000m)
                return "Platinum";
            else if (balance >= 50000m)
                return "Gold";
            else if (balance >= 10000m)
                return "Silver";
            else
                return "Regular";
        }

        public void TransferAmount(BankAccount receiver, decimal amount)
        {
            if (!isActive || !receiver.isActive)
            {
                Console.WriteLine("Transfer failed. Both accounts must be active.");
                return;
            }

            if (ReferenceEquals(this, receiver))
            {
                Console.WriteLine("You cannot transfer money to the same account.");
                return;
            }

            if (amount <= 0)
            {
                Console.WriteLine("Transfer amount must be greater than zero.");
                return;
            }

            if (balance - amount < MINIMUM_BALANCE)
            {
                Console.WriteLine("Transfer failed. Insufficient balance or minimum balance rule violated.");
                return;
            }

            balance -= amount;
            receiver.balance += amount;
            AddTransaction($"Transfer to {receiver.accountNumber}", amount);
            receiver.AddTransaction($"Transfer from {accountNumber}", amount);

            Console.WriteLine("Fund transfer completed successfully!");
            Console.WriteLine($"Sender balance: Rs. {balance:N2}");
            Console.WriteLine($"Receiver balance: Rs. {receiver.balance:N2}");
        }

        private void AddTransaction(string type, decimal amount)
        {
            transactions.Add(new Transaction(totalTransactions + 1, type, amount, balance));
            totalTransactions++;
        }

        // Pass by value: changing a parameter does not change the caller's variable.
        public static decimal CalculateAnnualInterest(decimal amount, decimal rate)
        {
            return amount * rate / 100m;
        }

        // ref parameter: updates the caller's original variable.
        public static void UpdateBalance(ref decimal currentBalance, decimal transactionAmount)
        {
            currentBalance += transactionAmount;
        }

        // out parameters.
        public static void CalculateLoanDetails(
            decimal loanAmount, decimal annualRate, int years,
            out decimal totalInterest, out decimal totalRepayment, out decimal monthlyInstallment)
        {
            totalInterest = (loanAmount * annualRate * years) / 100m;
            totalRepayment = loanAmount + totalInterest;
            monthlyInstallment = years > 0 ? totalRepayment / (years * 12m) : 0m;
        }

        public static void DisplayBankName()
        {
            Console.WriteLine($"Welcome to {bankName}");
        }

        public static void DisplayBankStatistics()
        {
            Console.WriteLine("\n========== BANK STATISTICS ==========");
            Console.WriteLine($"Bank Name          : {bankName}");
            Console.WriteLine($"Total Accounts     : {totalAccounts}");
            Console.WriteLine($"Total Transactions : {totalTransactions}");
        }

        public static bool ValidateAccountNumber(long number)
        {
            return number >= 1000000000L &&
                   number <= 9999999999L &&
                   !Program.Accounts.Any(a => a.accountNumber == number);
        }

        public static void DisplayMenu()
        {
            Console.WriteLine("\n====================================");
            Console.WriteLine("       BANKING MANAGEMENT SYSTEM");
            Console.WriteLine("====================================");
            Console.WriteLine("1. Create Bank Account");
            Console.WriteLine("2. Deposit Amount");
            Console.WriteLine("3. Withdraw Amount");
            Console.WriteLine("4. Check Balance");
            Console.WriteLine("5. Display Account Details");
            Console.WriteLine("6. Display Transaction History");
            Console.WriteLine("7. Calculate Interest");
            Console.WriteLine("8. Transfer Amount");
            Console.WriteLine("9. Display Bank Statistics");
            Console.WriteLine("10. Demonstrate Method Parameters");
            Console.WriteLine("11. Switch Active Account");
            Console.WriteLine("12. Process Multiple Deposits");
            Console.WriteLine("0. Exit");
        }
    }

    public class Program
    {
        public static List<BankAccount> Accounts = new();
        private static BankAccount? activeAccount;

        public static void Main(string[] args)
        {
            BankAccount.DisplayBankName();
            Console.WriteLine("Create two sample accounts to test all banking operations.");

            BankAccount firstAccount = new();
            firstAccount.CreateAccount();
            Accounts.Add(firstAccount);

            BankAccount secondAccount = new();
            secondAccount.CreateAccount();
            Accounts.Add(secondAccount);

            activeAccount = firstAccount;

            Console.Write("\nEnter one character to demonstrate Console.Read(): ");
            int characterValue = Console.Read();
            Console.WriteLine($"\nInteger value of entered character: {characterValue}");
            // Consume the rest of the input line.
            while (Console.Read() != '\n') { }

            Console.Clear();
            int choice;

            do
            {
                Console.WriteLine($"Active account: {activeAccount.accountHolderName} ({activeAccount.accountNumber})");
                BankAccount.DisplayMenu();
                choice = ReadInt("Enter your choice: ");

                switch (choice)
                {
                    case 1:
                        CreateAdditionalAccount();
                        break;
                    case 2:
                        if (RequireAuthentication())
                            activeAccount!.Deposit(ReadDecimal("Enter deposit amount: Rs. "));
                        break;
                    case 3:
                        if (RequireAuthentication())
                            activeAccount!.Withdraw(ReadDecimal("Enter withdrawal amount: Rs. "));
                        break;
                    case 4:
                        if (RequireAuthentication())
                            activeAccount!.CheckBalance();
                        break;
                    case 5:
                        if (RequireAuthentication())
                            activeAccount!.DisplayAccountDetails();
                        break;
                    case 6:
                        if (RequireAuthentication())
                            activeAccount!.DisplayTransactions();
                        break;
                    case 7:
                        if (RequireAuthentication())
                            activeAccount!.CalculateInterest();
                        break;
                    case 8:
                        if (RequireAuthentication())
                            Transfer();
                        break;
                    case 9:
                        BankAccount.DisplayBankStatistics();
                        break;
                    case 10:
                        DemonstrateMethodParameters();
                        break;
                    case 11:
                        SwitchActiveAccount();
                        break;
                    case 12:
                        if (RequireAuthentication())
                            ProcessMultipleDeposits();
                        break;
                    case 0:
                        Console.WriteLine("Thank you for using ABC Bank. Goodbye!");
                        break;
                    default:
                        Console.WriteLine("Invalid menu option. Please select a valid choice.");
                        break;
                }

                if (choice != 0)
                {
                    Console.WriteLine("\nPress any key to return to the menu...");
                    Console.ReadKey();
                    Console.Clear();
                }
            }
            while (choice != 0);

            Console.WriteLine("Press any key to close the application...");
            Console.ReadKey();
        }

        private static bool RequireAuthentication()
        {
            if (activeAccount == null)
                return false;

            if (!activeAccount.isActive)
            {
                Console.WriteLine("Warning: This account is inactive.");
                return false;
            }

            return activeAccount.Authenticate();
        }

        private static void CreateAdditionalAccount()
        {
            BankAccount newAccount = new();
            newAccount.CreateAccount();
            Accounts.Add(newAccount);
        }

        private static void Transfer()
        {
            Console.WriteLine("\nAvailable receiver accounts:");
            foreach (BankAccount account in Accounts)
            {
                if (account.accountNumber != activeAccount!.accountNumber)
                    Console.WriteLine($"{account.accountNumber} - {account.accountHolderName}");
            }

            long receiverNumber = ReadLong("Enter receiver account number: ");
            BankAccount? receiver = Accounts.FirstOrDefault(a => a.accountNumber == receiverNumber);

            if (receiver == null)
            {
                Console.WriteLine("Receiver account not found.");
                return;
            }

            decimal amount = ReadDecimal("Enter transfer amount: Rs. ");
            activeAccount!.TransferAmount(receiver, amount);
        }

        private static void SwitchActiveAccount()
        {
            long number = ReadLong("Enter the account number to activate: ");
            BankAccount? selected = Accounts.FirstOrDefault(a => a.accountNumber == number);

            if (selected == null)
            {
                Console.WriteLine("Account not found.");
                return;
            }

            activeAccount = selected;
            Console.WriteLine($"Active account changed to {activeAccount.accountHolderName}.");
        }

        private static void ProcessMultipleDeposits()
        {
            int count = ReadInt("How many deposit amounts do you want to process? ");

            for (int i = 1; i <= count; i++)
            {
                decimal amount = ReadDecimal($"Enter deposit amount {i}: Rs. ");
                if (amount <= 0)
                {
                    Console.WriteLine("Invalid amount skipped.");
                    continue;
                }

                activeAccount!.Deposit(amount);
            }
        }

        private static void DemonstrateMethodParameters()
        {
            Console.WriteLine("\n========== METHOD PARAMETER DEMONSTRATIONS ==========");

            decimal originalBalance = 10000m;
            decimal interest = BankAccount.CalculateAnnualInterest(originalBalance, 4m);
            Console.WriteLine("\nPass by Value:");
            Console.WriteLine($"Balance: Rs. {originalBalance:N2}");
            Console.WriteLine("Interest Rate: 4%");
            Console.WriteLine($"Interest Amount: Rs. {interest:N2}");
            Console.WriteLine($"Original Balance (unchanged): Rs. {originalBalance:N2}");

            decimal refBalance = 5000m;
            Console.WriteLine("\nref Parameter:");
            Console.WriteLine($"Original Balance: Rs. {refBalance:N2}");
            BankAccount.UpdateBalance(ref refBalance, 2000m);
            Console.WriteLine("Deposit Amount: Rs. 2,000.00");
            Console.WriteLine($"Updated Balance: Rs. {refBalance:N2}");

            BankAccount.CalculateLoanDetails(100000m, 10m, 2,
                out decimal totalInterest, out decimal totalRepayment, out decimal monthlyInstallment);

            Console.WriteLine("\nout Parameter:");
            Console.WriteLine("Loan Amount: Rs. 100,000.00 | Interest Rate: 10% | Duration: 2 years");
            Console.WriteLine($"Total Interest: Rs. {totalInterest:N2}");
            Console.WriteLine($"Total Repayment: Rs. {totalRepayment:N2}");
            Console.WriteLine($"Monthly Installment: Rs. {monthlyInstallment:N2}");
        }

        // Public static input methods are called by BankAccount as Program.ReadInt(), etc.
        public static int ReadInt(string prompt)
        {
            int value;
            Console.Write(prompt);
            while (!int.TryParse(Console.ReadLine(), out value))
                Console.Write("Invalid input. Enter an integer: ");
            return value;
        }

        public static long ReadLong(string prompt)
        {
            long value;
            Console.Write(prompt);
            while (!long.TryParse(Console.ReadLine(), out value))
                Console.Write("Invalid input. Enter a valid number: ");
            return value;
        }

        public static decimal ReadDecimal(string prompt)
        {
            decimal value;
            Console.Write(prompt);
            while (!decimal.TryParse(Console.ReadLine(), out value))
                Console.Write("Invalid input. Enter a valid amount: ");
            return value;
        }
    }
}
