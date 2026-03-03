use barrel export industry practices to avoid bloating out many files to the main app.


api routes - api/version/resource you want 

like app.get("/api/v1/blogs")
 

non api routes - if you want to render a home page from your same express server , app.get("/home")


express is a middleware oriented framework. 


    comman structure for sending the json data

    {
         success: true,
        message: 'API is live',
        error: {},
        data: {},
    }  

winston, for logging the realtime crashes or monitoring the backend.