import { test, expect, request } from '@playwright/test';
import {faker} from "@faker-js/faker"

test('Create User using faker library @POST @MASTER', async ({ request }) => {
    console.log("##############POST REQUEST###################")
    //data generation randomly
    const f_id=faker.number.int({min:10, max:19});
    const f_username=faker.person.lastName();
    const f_email=faker.internet.email()
    const f_password=faker.internet.password()

    //payload to send with POST request generated with faker
    let bodyFaker ={
        "id": f_id,
        "username": f_username,
        "email": f_email,
        "password": f_password,
       
    }
    console.log(f_email)
    console.log(f_password)
    console.log(f_username)
    console.log(f_id)

    const response = await request.post("/users",{data:bodyFaker});
    //console.log(await response.body())
    //extract the body response to validate the fields
    const responseBody = await response.json();
    console.log(responseBody)

    //validate StatusCode 201 Created
    expect(response.status()).toBe(201)
    expect(response.statusText()).toBe("Created");
    //validate the attributes of the json response body --> response has only id <K,V> 
    // Note: Posted data will not really insert into the database and just return a fake id
    // example --> { id: 11 }
    expect(responseBody).toHaveProperty("id")
       

});

