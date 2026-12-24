# Banking Management Console Application

## Prerequisites
- .NET 8 SDK or a compatible newer .NET SDK
- Visual Studio Code or Visual Studio

Node.js v22 is not needed for this C# console application. You can keep Node.js installed; it does not interfere with .NET.

## Run
Open a terminal in the `BankingManagement` folder:

```powershell
dotnet restore
dotnet build
dotnet run
```

## Included files
- `Program.cs` — BankAccount, Transaction, and Program classes
- `BankingManagement.csproj` — .NET project configuration
- `Properties/launchSettings.json` — Visual Studio launch profile
- `.gitignore` — excludes generated build files

## First run
The application asks you to create two sample accounts. Use unique 10-digit sample account numbers and create a 4-digit PIN for each. The first account is selected initially. Menu option 11 switches the active account.

## Notes
- This is an educational simulation only, not a real banking system.
- Account and transaction information is stored in memory and is lost when the application closes.
- The interest rates are practice values.
- No database or external API is used.
