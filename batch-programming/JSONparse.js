const response = 
{
  "status": "success",
  "page": 1,
  "totalResults": 5,
  "users": [
    {
      "id": 101,
      "name": "Ayesha Rahman",
      "email": "ayesha.r@example.com",
      "isActive": true,
      "age": 27,
      "address": {
        "city": "Dhaka",
        "country": "Bangladesh"
      },
      "orders": [
        { "orderId": "ORD-001", "amount": 45.99, "status": "delivered" },
        { "orderId": "ORD-002", "amount": 12.50, "status": "pending" }
      ]
    },
    {
      "id": 102,
      "name": "Karim Hossain",
      "email": "karim.h@example.com",
      "isActive": false,
      "age": 34,
      "address": {
        "city": "Chittagong",
        "country": "Bangladesh"
      },
      "orders": []
    },
    {
      "id": 103,
      "name": "Nusrat Jahan",
      "email": null,
      "isActive": true,
      "age": 22,
      "address": null,
      "orders": [
        { "orderId": "ORD-003", "amount": 99.00, "status": "delivered" }
      ]
    }
  ]
}

function getUser(responsee,city){
  let currentCity = ""
  const user = response.users;
  for(let i = 0; i < user.length; i++){
    try{
      currentCity = user[i].address.city;
      if(currentCity === "Chittagong"){
        console.log(`Name: ${user[i].name}`)
        console.log(`Mail: ${user[i].email}`)

      }
    } catch(error){
      console.log(error.message)

    }
      // console.log(`current city is ${currentCity}`)
  }
}

getUser(response, "Dhaka")