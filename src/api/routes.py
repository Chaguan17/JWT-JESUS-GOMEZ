"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity


api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)

@api.route('/signup', methods=['POST'])
def handle_signup():
    data = request.get_json()

    if not data or "email" not in data or "password" not in data:
        return jsonify({"msg": "Faltan datos"}), 400
    
    user_query = User.query.filter_by(email=data["email"]).first()
    if user_query:
        return jsonify({"msg": "El usuario ya existe"}), 400

    new_user = User(email=data["email"], password=data["password"])
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"msg": "Usuario creado exitosamente"}), 201

    #LOGIN
@api.route('/token', methods=['POST'])
def handle_login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    user = User.query.filter_by(email=email, password=password).first()
    if user is None:
        return jsonify({"msg": "Email o contraseña incorrectos"}), 401

    access_token = create_access_token(identity=str(user.id))
    return jsonify({"access_token": access_token, "user": user.serialize()}), 200

@api.route('/private', methods=['GET'])
@jwt_required()
def handle_private():
    # El token es válido si llega aquí
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)

    return jsonify({
        "msg": f"Hola {user.email}, tienes acceso a la zona privada",
        "user": user.serialize()
    }), 200
