#!/usr/bin/env python3
"""
Flask server for Flappy Bird - 4 Controls
Serves the game files and provides a simple score API
"""

from flask import Flask, render_template, request, jsonify, send_from_directory
from flask_cors import CORS
import json
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Simple in-memory storage for high scores (in production, use a database)
high_scores = []

@app.route('/')
def index():
    """Serve the main game page"""
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    """Serve static files (CSS, JS, etc.)"""
    return send_from_directory('.', filename)

@app.route('/api/score', methods=['GET', 'POST'])
def handle_score():
    """
    Handle score operations
    GET: Retrieve top high scores
    POST: Submit a new score
    """
    if request.method == 'GET':
        # Return top 10 scores
        top_scores = sorted(high_scores, key=lambda x: x['score'], reverse=True)[:10]
        return jsonify({
            'success': True,
            'scores': top_scores
        })
    
    elif request.method == 'POST':
        try:
            data = request.get_json()
            
            if not data or 'score' not in data:
                return jsonify({
                    'success': False,
                    'error': 'Score is required'
                }), 400
            
            score = int(data['score'])
            player_name = data.get('player_name', 'Anonymous')
            
            if score < 0:
                return jsonify({
                    'success': False,
                    'error': 'Invalid score'
                }), 400
            
            # Add new score
            new_score = {
                'player_name': player_name,
                'score': score,
                'timestamp': datetime.now().isoformat(),
                'id': len(high_scores) + 1
            }
            
            high_scores.append(new_score)
            
            return jsonify({
                'success': True,
                'message': 'Score saved successfully',
                'score': new_score
            })
            
        except (ValueError, TypeError) as e:
            return jsonify({
                'success': False,
                'error': 'Invalid data format'
            }), 400
        except Exception as e:
            return jsonify({
                'success': False,
                'error': 'Server error'
            }), 500

@app.route('/api/health')
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'message': 'Flappy Bird server is running',
        'timestamp': datetime.now().isoformat()
    })

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify({
        'error': 'Not found',
        'message': 'The requested resource was not found'
    }), 404

@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return jsonify({
        'error': 'Internal server error',
        'message': 'Something went wrong on the server'
    }), 500

def load_scores():
    """Load scores from file if it exists"""
    global high_scores
    try:
        if os.path.exists('scores.json'):
            with open('scores.json', 'r') as f:
                high_scores = json.load(f)
        else:
            high_scores = []
    except Exception as e:
        print(f"Error loading scores: {e}")
        high_scores = []

def save_scores():
    """Save scores to file"""
    try:
        with open('scores.json', 'w') as f:
            json.dump(high_scores, f, indent=2)
    except Exception as e:
        print(f"Error saving scores: {e}")

if __name__ == '__main__':
    # Load existing scores
    load_scores()
    
    # Print startup information
    print("=" * 50)
    print("Flappy Bird - 4 Controls Server")
    print("=" * 50)
    print("Server starting...")
    print("Game will be available at: http://localhost:5000")
    print("API endpoints:")
    print("  GET  /api/score     - Get high scores")
    print("  POST /api/score     - Submit new score")
    print("  GET  /api/health    - Health check")
    print("=" * 50)
    
    # Run the server
    app.run(
        host='0.0.0.0',
        port=5000,
        debug=True,
        threaded=True
    )
