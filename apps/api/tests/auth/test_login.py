from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app, base_url="https://testserver")

def test_correct_credentials():
    response = client.post(
        "/api/auth/register",
        json={
            "email": "login-success@example.com",
            "password": "123",
            "display_name": "login-success"
        }
    )

    assert response.status_code == 201

    response = client.post(
        "/api/auth/login",
        json={
            "email": "login-success@example.com",
            "password": "123"
        }
    )

    assert response.status_code == 200

    assert response.json() == {"message": "Login successful"}

    access_token = response.cookies.get("access_token")
    assert isinstance(access_token, str)
    assert access_token

    set_cookie = response.headers["set-cookie"].lower()
    assert "httponly" in set_cookie
    assert "samesite=lax" in set_cookie
    assert "path=/" in set_cookie
    assert "max-age=" in set_cookie

def test_incorrect_credentials():
    response = client.post(
        "/api/auth/register",
        json={
            "email": "login-wrong-password@example.com",
            "password": "123",
            "display_name": "wrong-password"
        }
    )

    assert response.status_code == 201

    response = client.post(
        "/api/auth/login",
        json={
            "email": "nonexistentemail@example.com",
            "password": "123"
        }
    )

    assert response.status_code == 401
    assert "access_token" not in response.cookies

    response = client.post(
        "/api/auth/login",
        json={
            "email": "login-wrong-password@example.com",
            "password": "incorrect"
        }
    )

    assert response.status_code == 401
    assert "access_token" not in response.cookies
