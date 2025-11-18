// Analyze this code and explain the issue:
for (let i = 0; i < 5; i++) {
    setTimeout(() => console.log(i), 1000);
}


// Write a simple Express.js route to create a new user.

app.HTTP.POST('/user', authMid, (request, next) => {

    const { name, email } = request.data;

    createUser({
        name,
        email,
    })
});


// Write a middleware that logs the method and URL of each incoming request.
function authMid(request, next) {

    const { method, route } = request;

    Log(`method: ${method}, route: ${route}`);

    next();
}