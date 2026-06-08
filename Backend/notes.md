6) WHAT IS AN "API"?
It is used to access data from someone else's computer that is called a server in a very sophisticated and well-defined manner.

1. What You Got Right: The Definition
An API (Application Programming Interface) is exactly what you described: a well-defined set of rules that allows one piece of software to talk to another.

In the context of backend development, a Web API is the specific doorway a server provides so that the outside world (a frontend app, a mobile app, or another server) can request data or trigger actions.

Instead of a human clicking buttons on a screen, a computer program sends a structured text message to a server URL, and the server replies with raw data (usually in JSON format).

2. The Misconception: The cURL Myth
"You write your API call in any language, at the end it will get translated into CURL code."

This is entirely false. Your code does not translate into cURL.

cURL is just a command-line program (written in the C programming language) used to send network requests. The reason you see cURL everywhere in documentation is simply because it is a universal, easy way to demonstrate an API call without assuming the reader uses Python, JavaScript, or Java.

What actually happens:
Whether you use cURL in your terminal, fetch() in JavaScript, or requests in Python, none of them translate into each other. Instead, all of them do the exact same underlying task: they construct a raw HTTP Request.

3. How an API Call Actually Works (Under the Hood)
When your language makes an API call, it uses the computer's operating system to open a network connection (a TCP socket) to the server. It then sends a standardized text message over the internet.

Here is what an API call actually translates to before it leaves your computer. This is a raw HTTP Request:

GET /users/profile HTTP/1.1
Host: api.example.com
Authorization: Bearer my_secret_token
Accept: application/json

    1. The Method (GET): Tells the server you want to read data (other methods include POST to create data, or DELETE to remove it).

    2. The Endpoint (/users/profile): The specific part of the application you are trying to access.

    3. The Headers (Authorization, Accept): Metadata, such as your passwords or what format you want the data returned in.

The server reads that raw text message, processes your request, and sends back a raw HTTP Response:

HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 123,
  "name": "John Doe",
  "status": "active"
}

Summary
An API is the set of rules that defines what URLs you can send requests to, what data you must include in your request, and what data you will get back. You don't rely on cURL to make this happen; your programming language simply builds an HTTP message and sends it across the internet.





8) WHAT DOES IT MEAN FOR A SERVER TO BE "STATELESS" AND HOW DOES THIS RELATE TO "REST API's"?
"STATELESS" -> that means server doesn't remember anything about the client or the request after it is processed. Once it is done, it is done. 

Similarly all the REST API servers you are creating using node.js, Golang, python, they are getting called to stateless servers. They do not maintain state. They do not remember what you called. They will take a request, do the logical thing and return a response. And done. Forget.

Your data is stored in the database but not in the server(stateless one's).





9) HOW WOULD YOU STORE STORE USER PASSWORDS SECURELY IN A DATABASE?





10) WHAT IS THE PURPOSE OF A CONFIGURATION FILE IN A BACKEND APPLICATION?
The Short Answer
The primary purpose of a configuration file is to separate your application's settings from its source code.

It allows you to change how a backend application behaves without having to rewrite, edit, or recompile the actual programming logic.

Detailed Breakdown: Why You Need Them
When you build a backend application, you write logic (the code). For example, your code might say: "Connect to a database, and fetch the user profile."

However, the specific details required to execute that logic will change depending on where the code is running.

    -> When you are building the app on your computer (Development), you want it to connect to a local, fake database so you don't ruin real user data.

    -> When you launch the app to the public (Production), you want that exact same code to connect to your live, real database.

If you type the database URL directly into your source code (called "hardcoding"), you would have to manually edit the code every time you move from Development to Production.

Instead, you use a configuration file. You write your code to say: "Read the configuration file, find the database URL, and connect to whatever it says." This way, the code never changes; only the config file changes.


Config Files vs. .env Files: The Differences
Both serve the purpose of configuring your app, but they handle different types of data based on security and structure.

1. Standard Config Files (config.json, settings.yaml, config.js)
    -> What it stores: Non-sensitive, structural application settings. Examples include the maximum allowed file upload size, the default language, external public URLs, or whether a specific feature is toggled on or off.

    -> Version Control: These files are usually tracked and uploaded to GitHub (or your version control system) so other developers on your team can use the same base settings.

    -> Format: They can support complex data structures like arrays and nested objects.

2. .env Files (Environment Variables)
    -> What it stores: Secrets and highly specific environment data. Examples include database passwords, payment gateway API keys (like Stripe), and secret encryption tokens.

    -> Version Control: These files must NEVER be uploaded to GitHub or shared publicly. If you upload an .env file, hackers can steal your database passwords or run up charges on your API accounts.

    -> Format: They are flat, simple text files written in a strict KEY=VALUE format.

A Complete, Practical Example
Here is a realistic look at how a backend application (using JavaScript/Node.js) uses both an .env file and a standard config file together.

1. The .env File (Your Secrets - Stays on your local machine only)
# Database credentials
DB_PASSWORD=super_secret_password_123
STRIPE_API_KEY=sk_test_123456789

2. The config.json File (Your App Settings - Shared with the team)
{
  "server": {
    "port": 8080,
    "timeout": 5000
  },
  "features": {
    "enableBetaUI": true,
    "maxUploadSizeMB": 15
  }
}

3. The Backend Code (server.js)
Here is how your actual code brings them both together to run the application:

// 1. Import the settings from the configuration file
const config = require('./config.json');

// 2. Start the server using the port defined in the config file
app.listen(config.server.port, () => {
    console.log(`Server is running on port ${config.server.port}`);
});

// 3. Connect to a database using the SECRET password from the .env file
database.connect({
    username: "admin",
    password: process.env.DB_PASSWORD // Pulls 'super_secret_password_123' without exposing it in the code
});

// 4. Check a feature flag from the config file
if (config.features.enableBetaUI === true) {
    console.log("Beta UI is activated for users.");
}





11) HOW WOULD YOU HANDLE A SITUATION WHERE A CLIENT SENDS INVALID DATA TO YOUR API?
Handling invalid data is one of the most critical responsibilities of a backend application. The golden rule of backend development is: Never trust the client. Clients (whether they are web browsers, mobile apps, or other servers) will inevitably send missing, incorrectly formatted, or malicious data.

Here is the industry-standard way to handle a situation where a client sends invalid data to your API, broken down step-by-step.

1. Intercept with a Validation Layer
You do not want invalid data reaching your core business logic or your database. If you try to save a text string into a database column meant for numbers, your database will throw an error and your app might crash.

To prevent this, you place a Validation Layer at the very front of your API route.

    -> Developers use strict schema validation libraries (like Zod, Joi, or Yup in JavaScript/TypeScript, or Pydantic in Python).

    -> These libraries check the incoming request against a strict blueprint. For example: "The request must contain an 'email' that is a valid email format, and a 'password' that is at least 8 characters long."

2. Return the Correct HTTP Status Code
If the validation layer detects bad data, it immediately stops the request and sends a response back to the client.

You must use the correct HTTP Status Code to tell the client's computer exactly what went wrong:

    -> 400 Bad Request: This is the standard code for "You sent me data that is malformed or missing required fields."

    -> 422 Unprocessable Entity: Often used when the data format is technically correct (it is valid JSON), but the values inside don't make logical sense (like setting an age to -5).

What NOT to do: * Never return a 500 Internal Server Error. A 500 means your code broke. If the client sent bad data, it is a client error (the 400 block), not a server error.

    -> Never return a 200 OK with an error message inside the payload. This confuses frontend applications that rely on status codes to know if a request succeeded.

3. Provide a Structured, Actionable Error Payload
Along with the 400 Bad Request status code, your API must return a raw JSON response that tells the client developer exactly how to fix their mistake.

A good error message does not expose sensitive database structures, but it does point directly to the broken fields.

A Complete, Practical Example
Let's say your API has an endpoint to register a new user: POST /api/users.

1. The Client makes a bad request:
They forget the password and send an invalid email format.
POST /api/users HTTP/1.1
Content-Type: application/json

{
  "name": "John",
  "email": "john.example.com", 
  "age": 25
}

2. Your API's Validation Layer catches it:
The code sees that "email" is missing the @ symbol, and "password" is missing entirely. It immediately halts the request.

3. Your API sends the proper Error Response:
The server replies with a 400 Bad Request status and a structured JSON body clearly listing the issues.
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": "Validation Failed",
  "message": "The data provided is invalid or incomplete.",
  "issues": [
    {
      "field": "email",
      "message": "Must be a valid email address."
    },
    {
      "field": "password",
      "message": "This field is required."
    }
  ]
}





