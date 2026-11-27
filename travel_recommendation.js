const btnSearch = document.getElementById('btnSearch');
const btnClear = document.getElementById('btnClear');

function renderCard(item) {
	return `
		<div class="recommendation-card">
			<h2>${item.name}</h2>
			<img src="./${item.imageUrl}" alt="${item.name}">
			<p>${item.description}</p>
		</div>
	`;
}

function searchDestination() {
	const input = document.getElementById('destinationInput').value.trim().toLowerCase();
	const resultDiv = document.getElementById('result');
	resultDiv.innerHTML = '';

	if (!input) {
		resultDiv.innerHTML = '<p>Please enter a destination or keyword.</p>';
		return;
	}

	fetch('./travel_recommendation_api.json')
		.then(response => {
			if (!response.ok) {
				throw new Error(`HTTP error! Status: ${response.status}`);
			}
			return response.json();
		})
		.then(data => {
			const matches = [];

			// 1. Check category keywords ("beach"/"beaches", "temple"/"temples", "country"/"countries")
			if (input === 'beach' || input === 'beaches') {
				matches.push(...data.beaches);
			} else if (input === 'temple' || input === 'temples') {
				matches.push(...data.temples);
			} else if (input === 'country' || input === 'countries') {
				data.countries.forEach(country => {
					matches.push(...country.cities);
				});
			}

			// 2. Check countries (returns matching country's cities) and individual cities
			data.countries.forEach(country => {
				if (country.name.toLowerCase().includes(input)) {
					country.cities.forEach(city => {
						if (!matches.includes(city)) {
							matches.push(city);
						}
					});
				} else {
					country.cities.forEach(city => {
						if (city.name.toLowerCase().includes(input) && !matches.includes(city)) {
							matches.push(city);
						}
					});
				}
			});

			// 3. Check temples and beaches by name
			data.temples.forEach(temple => {
				if (temple.name.toLowerCase().includes(input) && !matches.includes(temple)) {
					matches.push(temple);
				}
			});

			data.beaches.forEach(beach => {
				if (beach.name.toLowerCase().includes(input) && !matches.includes(beach)) {
					matches.push(beach);
				}
			});

			if (matches.length > 0) {
				resultDiv.innerHTML = matches.map(renderCard).join('');
			} else {
				resultDiv.innerHTML = '<p>Destination not found.</p>';
			}
		})
		.catch(error => {
			console.error('Error:', error);
			resultDiv.innerHTML = '<p>An error occurred while fetching data.</p>';
		});
}

function resetCondition() {
	document.getElementById('destinationInput').value = '';
	document.getElementById('result').innerHTML = '';
}

btnSearch.addEventListener('click', searchDestination);
btnClear.addEventListener('click', resetCondition);