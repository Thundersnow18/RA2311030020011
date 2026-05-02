export const Log = async (stack, level, pack, message) => {
  
  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhczk0NzdAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMzA4MywiaWF0IjoxNzc3NzAyMTgzLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNTlkOWJhNjAtM2Q5MS00MDYxLWE0MjctODZjOTU0ZjI3NTA0IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYWJoaW5hdiBzIiwic3ViIjoiMDI5ZmFhNTUtOTBiNy00ZWY2LThmODYtMzU3MjYzYzE3N2MxIn0sImVtYWlsIjoiYXM5NDc3QHNybWlzdC5lZHUuaW4iLCJuYW1lIjoiYWJoaW5hdiBzIiwicm9sbE5vIjoicmEyMzExMDMwMDIwMDExIiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiMDI5ZmFhNTUtOTBiNy00ZWY2LThmODYtMzU3MjYzYzE3N2MxIiwiY2xpZW50U2VjcmV0IjoiREdkY0VjVVptQ3R1QWh6biJ9.grEeeQY2XGvMNmyMy9uMKpK51bAJEocjrcCi63pY4Ww";

  const payload = {
    stack: stack.toLowerCase(),
    level: level.toLowerCase(),
    package: pack.toLowerCase(),
    message: message
  };

  try {
    await fetch('http://20.207.122.201/evaluation-service/logs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    
  }
};
