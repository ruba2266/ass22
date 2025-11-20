function searchUniversity() {
    const name = document.getElementById("searchInput").value.trim();
    const resultsDiv = document.getElementById("results");

    if (name === "") {
        resultsDiv.innerHTML = "<p>Please type a university name.</p>";
        return;
    }

    const url = `http://universities.hipolabs.com/search?name=${name}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            resultsDiv.innerHTML = ""; // clear old results

            if (data.length === 0) {
                resultsDiv.innerHTML = "<p>No results found.</p>";
                return;
            }

            data.forEach(uni => {
                const card = `
                    <div class="card">
                        <h3>${uni.name}</h3>
                        <p><strong>Country:</strong> ${uni.country}</p>
                        <p><strong>Website:</strong> <a href="${uni.web_pages[0]}" target="_blank">${uni.web_pages[0]}</a></p>
                    </div>
                `;
                resultsDiv.innerHTML += card;
            });
        })
        .catch(error => {
            resultsDiv.innerHTML = "<p>Error fetching data.</p>";
            console.error(error);
        });
}
