
fetch("https://jsonplaceholder.typicode.com/todos")

    .then(response => {

        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }

        return response.json();

    })

    .then(data => {

        const completeTask = data.filter(
            task => task.completed === true
        );

        console.log(completeTask);

    })

    .catch(error => {

        console.log("Error:", error.message);

    });
