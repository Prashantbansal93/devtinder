# devtinder APIS
authrouter
-post / signup
-POST / login
-POST/ logout

profileRouter
-GET / profile/view
-PATCH / profile / edit
-patch / profile / password


connectrequestRouter
-post / request/send /interated/:userID
-post / request/send /ignored/:userID
-post / request/send /accepted/:userID
-post / request/send /rejected/:userID


-GET/user/connections
-GET/user/requests/recieved
-GET/user/feed - Gets you the profiles of other users on platform

status : ignore , interested , accepted , rejected



//-> we will use express.router to handle all these requests