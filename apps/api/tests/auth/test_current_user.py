from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app, base_url="https://testserver")

def test_get_current_user():
    response = client.post(
        "/api/auth/register",
        json={
            "email": "current@example.com",
            "password": "123",
            "display_name": "current"
        }
    )

    assert response.status_code == 201

    response = client.post(
        "/api/auth/login",
        json={
            "email": "current@example.com",
            "password": "123"
        }
    )

    assert response.status_code == 200

    response = client.get("/api/auth/me")

    assert response.status_code == 200

    body = response.json()

    assert body["email"] == "current@example.com"
    assert body["display_name"] == "current"
    assert body["is_active"] is True
    assert body["email_verified"] is False
    assert "password" not in body
    assert "password_hash" not in body

    # Once again with an invalid token cookie.
    client.cookies.clear()
    client.cookies.set("access_token", "INVALID")
    response = client.get("/api/auth/me")

    assert response.status_code == 401

    # A missing token cookie should also be rejected.
    client.cookies.clear()
    response = client.get("/api/auth/me")

    assert response.status_code == 401
