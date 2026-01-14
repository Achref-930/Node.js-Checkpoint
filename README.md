# Node.js Checkpoint Project

This project contains a series of Node.js scripts demonstrating fundamental concepts, including file system operations, creating an HTTP server, using NPM packages, and sending emails.

## Prerequisites

Before running any scripts, ensure you have Node.js installed.

Install the required dependencies by running:

```bash
npm install
```

This will install:
- `generate-password`
- `nodemailer`

## Scripts

### 1. Hello World
A simple script that prints a greeting to the console.
**Run:**
```bash
node hello-world.js
```

### 2. HTTP Server
Creates a local server listening on port 3000.
**Run:**
```bash
node server.js
```
Then visit [http://localhost:3000](http://localhost:3000) in your browser.

### 3. File System Operations
Reads reading data from `welcome.txt` and logs it.
**Run:**
```bash
node read-file.js
```

### 4. Password Generator
Generates a random 10-character password using the `generate-password` package.
**Run:**
```bash
node password-generator.js
```

### 5. Email Sender
Demonstrates sending an email using `nodemailer` and Gmail.
**Configuration:**
Open `email-sender.js` and replace the placeholder credentials with your own:
- User: Your Gmail address
- Pass: Your Google App Password (not your login password)

**Run:**
```bash
node email-sender.js
```

## Author
[Your Name]
