const express = require('express');
const axios = require('axios');
const path = require('path');
const dotenv = require('dotenv');
dotenv.config();


const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/user', async (req, res) => {
    try {
        const userResponse = await axios.get('https://randomuser.me/api/');
        const userData = userResponse.data.results[0];

        const { name, gender, dob, location, picture } = userData;
        const countryName = location.country;
        
        const personalData = {
            firstName: name.first,
            lastName: name.last,
            gender: gender,
            profilePicture: picture.large,
            age: dob.age,
            dateOfBirth: new Date(dob.date).toLocaleDateString('ru-RU'),
            city: location.city,
            country: countryName,
            fullAddress: `${location.street.name}, ${location.street.number}`
        };

        let countryInfo = {};
        let currencyCode = 'USD'; 

       try {
const countryUrl = `https://restcountries.com/v3.1/name/${countryName}`;
const ctyResponse = await axios.get(countryUrl);
const ctyData = ctyResponse.data[0];

currencyCode = Object.keys(ctyData.currencies)[0];

countryInfo = {
  countryName: ctyData.name.common,
  capital: ctyData.capital?.[0],
  languages: Object.values(ctyData.languages || {}),
  currency: currencyCode,
  flagUrl: ctyData.flags.png
};

} catch (error) {
    console.error(`[COUNTRY API ERROR]:`, error.message);
    countryInfo = { countryName: countryName, error: 'Country data not available' };
}
        
        let exchangeRates = {};

        try {
            const exchangeApiKey = process.env.EXCHANGE_RATE_API_KEY;
            
            if (!exchangeApiKey) {
                throw new Error("API Key (EXCHANGE_RATE_API_KEY) is missing or undefined.");
            }
            
            const exchangeUrl = `https://v6.exchangerate-api.com/v6/${exchangeApiKey}/latest/${currencyCode}`;
            const exResponse = await axios.get(exchangeUrl);

            const rates = exResponse.data.conversion_rates;

            exchangeRates = {
                baseCurrency: currencyCode,
                vsUSD: rates['USD'] ? rates['USD'].toFixed(2) : 'N/A',
                vsKZT: rates['KZT'] ? rates['KZT'].toFixed(2) : 'N/A'
            };
        } catch (error) {
            console.error(`[DEBUG: EXCHANGE RATE API] Error for ${currencyCode}:`, error.message);
            if (error.response) {
                console.error("[DEBUG: EXCHANGE RATE API] Response Data:", error.response.data);
            }
            exchangeRates = { baseCurrency: currencyCode, error: 'Currency rates not available' };
        }

        let newsHeadlines = [];

     try {
    const newsApiKey = process.env.NEWS_API_KEY;
    if (!newsApiKey) throw new Error("News API key missing");

    const newsUrl = `https://newsapi.org/v2/everything?q=${encodeURIComponent(countryName)}&language=en&pageSize=5&apiKey=${newsApiKey}`;
    
    const newsResponse = await axios.get(newsUrl);
    
    newsHeadlines = newsResponse.data.articles.slice(0, 5).map(article => ({
        title: article.title,
        image: article.urlToImage || 'https://via.placeholder.com/150',
        description: article.description,
        url: article.url
    }));
} catch (error) {
    console.error(`[NEWS API ERROR]:`, error.response ? error.response.data : error.message);
    newsHeadlines = [{ error: 'News temporarily unavailable' }];
}

        res.json({
            user: personalData,
            country: countryInfo,
            exchange: exchangeRates,
            news: newsHeadlines
        });

    } catch (error) {
        console.error("[DEBUG: SERVER FATAL ERROR]", error);
        res.status(500).json({ message: 'Server error while retrieving data' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});