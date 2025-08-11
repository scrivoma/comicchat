import asyncio
import websockets
import json

# A set to store all connected WebSocket clients
connected_clients = set()

async def chat_server(websocket, path):
    """
    This function handles WebSocket connections.
    It registers a new client, receives messages, and broadcasts them.
    """
    # Register the new client
    connected_clients.add(websocket)
    print(f"New client connected: {websocket.remote_address}")

    try:
        # Listen for incoming messages from the client
        async for message in websocket:
            print(f"Received message from {websocket.remote_address}: {message}")

            # Broadcast the message to all connected clients
            for client in connected_clients:
                await client.send(message)
    except websockets.exceptions.ConnectionClosed:
        print(f"Client disconnected: {websocket.remote_address}")
    finally:
        # Unregister the client
        connected_clients.remove(websocket)

async def main():
    async with websockets.serve(chat_server, "localhost", 8765):
        print("WebSocket server started at ws://localhost:8765")
        await asyncio.Future()  # run forever

if __name__ == "__main__":
    asyncio.run(main())
