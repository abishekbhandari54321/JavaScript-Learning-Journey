/*
async function getTodo() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

        const data = await response.json();

        console.log(data.title);
    } 
    
    catch (error) {
        console.log("Error:", error);
    }
}

getTodo();




async function getMissing() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/99999");

        console.log(response.ok, response.status);

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();

        console.log(data);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

getMissing();

*/


//  7. POST Request — Create Data:

async function createPost() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: "My first post",
                    body: "Hello API",
                    userId: 1
                })
            }
        );

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();

        console.log(response.status);
        console.log(data);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

createPost();
