const btnSearch = document.getElementById('btnSearch');
const btnClear = document.getElementById('btnClear');

function searchDestination() {
	const input = document.getElementById('destinationInput').value.toLowerCase();
	const resultDiv = document.getElementById('result');
	resultDiv.innerHTML = '';

	fetch('travel_recommendation_api.json')
		.then(response => response.json())
		.then(data => {
		    const countries = data.countries.find(item => item.destinationInput.toLowerCase() === input);
		    const temples = data.temples.find(item => item.destinationInput.toLowerCase() === input);
		    const beaches = data.beaches.find(item => item.destinationInput.toLowerCase() === input);

		if (countries) {
			const cities = countries.cities.join(', ');
			const temples = countries.temples.join(', ');
			const beaches = countries.beaches;

			resultDiv.innerHTML += `<h2>${countries.name}</h2>`;
			resultDiv.innerHTML += `<p><img src="${countries.imageURL}"></p>`;
			resultDiv.innerHTML += `<p>Description: ${countries.description}></p>`;

//			resultDiv.innerHTML += `<p><strong>City:</strong> ${cities}</p>`;
//			resultDiv.innerHTML += `<p><strong>Temples:</strong> ${temples}</p>`;
//			resultDiv.innerHTML += `<p><strong>Beaches:</strong> ${beaches}</p>`;
		}

		if (temples) {

		}

		if (beaches) {

		} else {
			resultDiv.innerHTML = 'Destination not found.';
		}
	})
		.catch(error => {
			console.error('Error:', error);
			resultDiv.innerHTML = 'An error occurred while fetching data.';
		});
}

btnSearch.addEventListener('click', searchDestination);

function resetCondition() {
	document.getElementById("destinationInput").value = "";
	document.getElementById("result").value = "";
}

btnClear.addEventListener('click', resetDestination);

