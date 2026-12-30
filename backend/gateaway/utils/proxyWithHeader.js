import proxy from "express-http-proxy"

// This function creates a proxy middleware that forwards requests to a specified service URL while adding a custom header containing the user ID if the user is authenticated. It uses the express-http-proxy library to handle the proxying of requests.
export const proxyWithHeader = (serviceUrl) => {
    return proxy(serviceUrl, {
        proxyReqOptDecorator: (proxyReqOpts, srcReq) => {    // This function is called before the request is sent to the target service. It allows you to modify the request options, such as headers.
            if (srcReq.user) {    // Check if the user is authenticated and available in the request object.
                proxyReqOpts.headers["x-user-id"] = srcReq.user.userId    // Add a custom header "x-user-id" with the user's ID to the request headers. This userId we get from the auth.controller.js file where we set the userId in the req.user object after successful authentication. 
            }
            return proxyReqOpts
        }
    })
}