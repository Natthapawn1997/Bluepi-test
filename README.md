# BluePi Test Automation

This project is an automated testing suite built using **Playwright** for application testing.

## Prerequisites

Before getting started, please ensure you have the following installed on your machine:

*   **Node.js** (Latest LTS version recommended) - [Download Node.js](https://nodejs.org/)
*   **npm** (Included with Node.js)

## Installation

1.  **Clone** this repository to your local machine.
2.  Open your Terminal or Command Prompt in the project directory.
3.  Run the command to install dependencies:

    ```bash
    npm install
    ```

4.  Install the necessary Browsers for Playwright:

    ```bash
    npx playwright install
    ```

## Running Tests

### Run all tests

This command will run all test files located in the `tests` directory.

```bash
npx playwright test
```

### Run tests with UI mode

This mode allows you to see the test execution interactively and makes debugging easier.

```bash
npx playwright test --ui
```

### Run specific test file

If you want to test only a specific file, you can specify the filename:

```bash
npx playwright test tests/example.spec.ts
```
*(Replace `tests/example.spec.ts` with the test file you wish to run)*

### Run in Headed mode

By default, Playwright runs in Headless mode (without opening a browser window). To see the browser while testing, use the `--headed` flag:

```bash
npx playwright test --headed
```

## View Report

After the tests finish running, Playwright generates an HTML Report automatically (if configured). You can view it using the command:

```bash
npx playwright show-report
```

## Project Structure

*   `tests/`: Contains all Test scenarios.
*   `playwright.config.ts`: The main configuration file for Playwright.
*   `package.json`: Manages dependencies and scripts.
*   `playwright-report/`: Directory where the test report is stored (generated after running tests).

