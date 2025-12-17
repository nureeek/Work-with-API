document.getElementById('getUserButton').addEventListener('click', fetchUserData);

async function fetchUserData() {
    try {
        const response = await fetch('/api/user');
        const data = await response.json();

        if (data.message) {
            alert(data.message);
            return;
        }

        document.getElementById('user-info').innerHTML = '';
        document.getElementById('country-info').innerHTML = '';
        document.getElementById('exchange-rates').innerHTML = '';
        document.getElementById('news-container').innerHTML = '';

        displayUser(data.user);
        displayCountry(data.country);
        displayExchangeRates(data.exchange);
        displayNews(data.news);

    } catch (error) {
        alert('Failed to load data. Check the server console');
    }
}

function displayUser(user) {
    const container = document.getElementById('user-info');
    container.innerHTML = `
        <div class="user-card">
            <img src="${user.profilePicture}" alt="Profile" class="profile-image">
            <h3>${user.firstName} ${user.lastName}</h3>
            <p><strong>Gender:</strong> ${user.gender}</p>
            <p><strong>Age:</strong> ${user.age}</p>
            <p><strong>Birthday:</strong> ${user.dateOfBirth}</p>
            <p><strong>Country:</strong> ${user.country}</p>
            <p><strong>City:</strong> ${user.city}</p>
            <p><strong>Adress:</strong> ${user.fullAddress}</p>
        </div>
    `;
}

function displayCountry(country) {
    const container = document.getElementById('country-info');
    
    if (country.error) {
        container.innerHTML = `<p class="error">${country.error}</p>`;
        return;
    }

    container.innerHTML = `
        <h4>Info about country</h4>
        <img src="${country.flagUrl}" alt="Flag" class="country-flag">
        <p><strong>Country:</strong> ${country.countryName}</p>
        <p><strong>Capital:</strong> ${country.capital}</p>
        <p><strong>Language:</strong> ${country.languages.join(', ')}</p>
        <p><strong>Valuta:</strong> ${country.currency}</p>
    `;
}

function displayExchangeRates(exchange) {
    const container = document.getElementById('exchange-rates');

    if (exchange.error) {
        container.innerHTML = `<p class="error">${exchange.error}</p>`;
        return;
    }

    container.innerHTML = `
        <h4>exchange rate (${exchange.baseCurrency})</h4>
        <p>1 ${exchange.baseCurrency} = <strong>${exchange.vsUSD} USD</strong></p>
        <p>1 ${exchange.baseCurrency} = <strong>${exchange.vsKZT} KZT</strong></p>
    `;
}

function displayNews(news) {
    const container = document.getElementById('news-container');
    
    if (news.length === 0 || news[0].error) {
        container.innerHTML = `<p class="error">No news available.</p>`;
        return;
    }

    news.forEach(article => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card';
        newsCard.innerHTML = `
            ${article.image && article.image !== 'default_image.png' ? `<img src="${article.image}" alt="News image">` : ''}
            <h5><a href="${article.url}" target="_blank">${article.title}</a></h5>
            <p>${article.description || 'no description.'}</p>
            <a href="${article.url}" target="_blank" class="read-more">Read more &rarr;</a>
        `;
        container.appendChild(newsCard);
    });
}