# BMI Calculator

## Student Information

- **Name:** Daniil
- **Group:** SE2514

## 1. Project Description

The BMI Calculator is a web application developed using Node.js and Express.js.

The application allows users to enter their weight in kilograms and height in meters. It calculates the Body Mass Index (BMI) and displays the result.

## 2. Technologies Used

- Node.js
- Express.js
- HTML
- CSS
- JavaScript

## 3. Project Setup

First, I created a Node.js project and initialized it using:

```bash
npm init -y
```

Then, I installed Express.js:

```bash
npm install express
```

## 4. Project Structure

The project contains the following files:

```text
bmi-calculator/
├── public/
│   ├── index.html
│   └── style.css
├── screenshots/
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

- `server.js` — handles the server and BMI calculation.
- `index.html` — contains the BMI input form.
- `style.css` — styles the web application.
- `package.json` — contains project information and dependencies.

## 5. Express Server

I created an Express server that listens on port 3000.

The application uses Express middleware to process form data:

```javascript
app.use(express.urlencoded({ extended: true }));
```

## 6. Routing

The application uses two main routes:

- `GET /` — displays the BMI calculator form.
- `POST /calculate-bmi` — receives the form data and calculates BMI.

## 7. BMI Calculation

The BMI is calculated using the following formula:

```javascript
const bmi = weight / (height ** 2);
```

The result is displayed on the web page.

## 8. Input Validation

The application checks whether the entered weight and height are valid positive numbers.

Invalid values are rejected, and an error message is displayed.

## 9. User Interface and CSS

The application uses HTML and CSS to create a responsive user interface.

CSS is used to style:
- Input fields
- Buttons
- Main container
- BMI result section

## 10. Screenshots

### Step 1: Project Setup

![result.png](screenshots/result.png)

### Step 2: BMI Calculator Form
![project.png](screenshots/project.png)


### Step 3: Input Validation
![validation.png](screenshots/validation.png)


### Step 4: BMI Calculation Result!
![form.png](screenshots/form.png)

## 11. Conclusion

During this assignment, I learned how to create a Node.js application using Express.js.

