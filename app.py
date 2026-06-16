from flask import Flask, request, jsonify
from flask_cors import CORS
import uuid
from datetime import datetime

app = Flask(__name__)
CORS(app)

# In-memory storage for contacts
contacts = {}

@app.route('/api/contacts', methods=['POST'])
def create_contact():
    """Create a new contact"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['nombre', 'apellido', 'correo', 'razon', 'mensaje']
        if not all(field in data for field in required_fields):
            return jsonify({'error': 'Faltan campos requeridos'}), 400
        
        # Validate message length
        if len(data['mensaje']) > 500:
            return jsonify({'error': 'El mensaje no debe exceder 500 caracteres'}), 400
        
        # Generate unique ID
        contact_id = str(uuid.uuid4())
        
        # Create contact object
        contact = {
            'id': contact_id,
            'nombre': data['nombre'],
            'apellido': data['apellido'],
            'correo': data['correo'],
            'razon': data['razon'],
            'mensaje': data['mensaje'],
            'fecha': datetime.now().isoformat()
        }
        
        # Store in memory
        contacts[contact_id] = contact
        
        # Print to screen
        print(f"\n=== NUEVO CONTACTO REGISTRADO ===")
        print(f"ID: {contact_id}")
        print(f"Nombre: {data['nombre']} {data['apellido']}")
        print(f"Correo: {data['correo']}")
        print(f"Razón: {data['razon']}")
        print(f"Mensaje: {data['mensaje']}")
        print(f"Fecha: {contact['fecha']}")
        print("=" * 35 + "\n")
        
        return jsonify(contact), 201
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/contacts', methods=['GET'])
def get_all_contacts():
    """Get all contacts (Postman only)"""
    return jsonify(list(contacts.values())), 200

@app.route('/api/contacts/<contact_id>', methods=['GET'])
def get_contact(contact_id):
    """Get a specific contact by ID (Postman only)"""
    contact = contacts.get(contact_id)
    
    if not contact:
        return jsonify({'error': 'Contacto no encontrado'}), 404
    
    return jsonify(contact), 200

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'ok'}), 200

if __name__ == '__main__':
    app.run(debug=True, host='localhost', port=5000)
