// in update if we try      to update a field which is not present in the databse , then it will ignore the update and will not add the information in it


// cookie story - 10


- express gives u very good way to attach cookie
- res.cookie("token name" , "token value " );
- we will create a profile api 
- now validate the cookie  
- now in a get/porofile,  we will send the cookie back and req the cookie which is found or which is brought by the login and then we will print the cookie , but it will show the error 

-we should get the cookie back but we didnt
-  to read that cookie we need a npm library or middleweaar just like express json
 - we have to download the cookie parser by command
 - ( npm i cookie-parser)
- we need a cookie parser ,  first cookie will parsed and then we can read it
- now add the middlewear and also import that
 - we will creta e a jwt token and for this we will use a library
 -(npm i jsonwebtoken) ,  read from docs how to crete token 

 -now when we create the cookie , we will hide some info like user id inside the cookie , and when we sne dthe cookie back , it ill give us the information in a hidden way  

 - after all this we will add the cookie parser thing and then we can read the cookie  
 - he explained a situatioin in which he deleted cookie of get profile , nd then tried toread cookie and wa uncable toread , so then he again done the login thing  and wasthen able to  reaad the cookie cause the cookie was again there



 - u cn offload making and initiating the jwt , by creating some methods in the scema

 ( making profile edit thijng) -> 
 - first we willl create a function validateeditprofile 
  and call this function inside the main api .profilerouter.patch("profile/edit  ( req,res) => {

  }) 
  if its not valid throw error also we cretae  try and catch and the we will call the input of req.body

  -  now to run the function , we will make the function nside vlidation block in whoch we willl validate it by crating object.keys  and iteratig t on them so that it will alow only some filed which we have already mentioned

  (imp - if we do re.json instaead of res.send then it will give the whole data instead of a single response)



  (lec -12) {
    - first u will create a connection request bt in a diferent schema other than user

    -enums to restrict user for some values 
  }









