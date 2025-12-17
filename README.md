# Work-with-API
Author: Adilov Nurkeldi 
## Overview
This project demonstrates integration of multiple APIs to retrieve, process, and display data about random users and their countries. The project is built with **Node.js**, and vanilla **JavaScript** for the frontend. The application showcases clean, responsive, and user-friendly UI while following best practices in coding and project organization.

---

## Features
1. **Random User Generator API**
   - Fetches random user data from [RandomUser API](https://randomuser.me/api/).
   - Displays the following user information:
     - First name
     - Last name
     - Gender
     - Profile picture
     - Age
     - Date of birth
     - City
     - Country
     - Full address (street name and number)
   - Displayed on frontend in a clear card layout with labeled data fields.

2. **Country Information**
   - Originally, [CountryLayer API](https://manage.countrylayer.com/signup/free) was considered.
   - **Replaced with [REST Countries API](https://restcountries.com/) due to free-tier limitations.**
   - Retrieves the following data about the user's country:
     - Country name
     - Capital city
     - Official language(s)
     - Currency
     - National flag
   - Server-side integration ensures data is cleaned and only relevant information is sent to the frontend.

3. **Exchange Rate API**
   - Uses [ExchangeRate API](https://www.exchangerate-api.com/) to fetch conversion rates for the user’s local currency.
   - Compares local currency to:
     - United States Dollar (USD)
     - Kazakhstani Tenge (KZT)
   - Exchange rate information is displayed near country information on the frontend.

4. **News API**
   - Uses [News API](https://newsapi.org/) to fetch 5 recent news headlines related to the user's country.
   - Displays:
     - Headline title
     - Image (if available)
     - Short description
     - Source URL (link to full article)
   - All news data is fetched server-side and displayed on the frontend in card format.

---

## Project Structure
project-root/
│
├─ public/
│ ├─ index.html # Frontend HTML
│ ├─ style.css # CSS styles
│ └─ script.js # Frontend JS logic
│
├─ server.js # Node.js backend server
├─ .env # API keys
├─ package.json # Project dependencies
└─ README.md

---

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <project-folder>
  2 Install dependencies 
  npm install

  3.Create a .env file in the project root:
   EXCHANGE_RATE_API_KEY=your_exchange_rate_api_key
   NEWS_API_KEY=your_news_api_key

   4.Start the server
   node server.js

5.Open the frontend

Go to http://localhost:3000 in your browser

Click Get random person to load user, country, exchange rates, and news

Notes

All API requests are made server-side for security and performance.

API keys are not exposed to the frontend.

REST Countries API is used instead of CountryLayer API to ensure free and reliable access to country data.

