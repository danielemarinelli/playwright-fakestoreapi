import { test, expect, request } from '@playwright/test';
import fs from 'fs';


test('Get Users from DB @GET @MASTER', async ({ request }) => {
    console.log("##############GET REQUEST###################")
    //payload to send with POST request from JSON file
    const jsonFile = "./testData/infoUserWithID1.json";
    const jsonBodyUserID1:any = JSON.parse(fs.readFileSync(jsonFile,'utf-8'));

    const response = await request.get("/users");
    //console.log(await response.body())
    //extract the body response to validate the fields
    const responseBody = await response.json();
    console.log(responseBody)

    //validate StatusCode 200 OK
    expect(response.status()).toBe(200)
    expect(response.ok()).toBeTruthy();
    /*
    RESPONSE BODY IS an array of json objects:
    [
    {
        "..xyz..": 1276
        "..abc..": "string"
    }
    ]
    */

    //check body is not empty (at least one data in the body)
    expect(responseBody.length).toBeGreaterThan(0);
    console.log(responseBody.length);
    
    
    // Find the user with id=1 and get their email
    const userWithId1 = responseBody.find(responseBody => responseBody.id === 1);
    const emailOfUser1 = userWithId1 ? userWithId1.email : null;
    console.log('Email of user with id=1: ', emailOfUser1)

     // Find user with id=1
    const user1 = responseBody.find(item => item.id === 1);
    expect(user1).toBeTruthy();
    
  
    // Extract and verify the email
    const email = user1.email;
    expect(email).toBe('john@gmail.com');

    // Validate specific properties
  expect(user1).toHaveProperty('id');
  expect(user1).toHaveProperty('email');
  expect(user1).toHaveProperty('username');
  expect(user1).toHaveProperty('password');
  expect(user1).toHaveProperty('phone');
  
  // Validate nested properties
  expect(user1).toHaveProperty('name.firstname');
  expect(user1).toHaveProperty('name.lastname');
  
  // Validate address properties
  expect(user1).toHaveProperty('address.city');
  expect(user1).toHaveProperty('address.street');
  expect(user1).toHaveProperty('address.number');
  expect(user1).toHaveProperty('address.zipcode');
  expect(user1).toHaveProperty('address.geolocation.lat');
  expect(user1).toHaveProperty('address.geolocation.long');

  // Validate the fields of user with id=1 on the JSON response (from file in testData folder) 
  
    expect(user1).toMatchObject({
        "username": jsonBodyUserID1.username,
        "password": jsonBodyUserID1.password,
        "email": jsonBodyUserID1.email,
        "phone": jsonBodyUserID1.phone,
        "id": jsonBodyUserID1.id
    }); 

    const userID1_Ojbect = user1;
    //validate nested json ojbect (address)
    expect(user1.address).toMatchObject({
        "city": jsonBodyUserID1.address.city,
        "street": jsonBodyUserID1.address.street,
        "number": jsonBodyUserID1.address.number,
        "zipcode": jsonBodyUserID1.address.zipcode
    });

    //validate nested json ojbect (address.geolocation)
    expect(user1.address.geolocation).toMatchObject({
        "lat": jsonBodyUserID1.address.geolocation.lat,
        "long": jsonBodyUserID1.address.geolocation.long
    });

    //validate nested json ojbect (address)
    expect(user1.name).toMatchObject({
        "firstname": jsonBodyUserID1.name.firstname,
        "lastname": jsonBodyUserID1.name.lastname
    });

    console.log("######### ALL value fields of USER with id=1 are as expected ###########")

});

