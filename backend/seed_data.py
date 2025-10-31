import asyncio
import json
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
db_name = os.environ['DB_NAME']

async def seed_menu_data():
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    # Clear existing data
    await db.menu_items.delete_many({})
    
    # Load JSON data (you'll need to update this path)
    json_data = {
        "Café Plus": {
            "outlet": "cafe-plus",
            "menu_type": "food-menu"
        },
        "Plus One": {
            "outlet": "plus-one",
            "menu_type": "bar-menu"
        }
    }
    
    # This is a sample - you would load the actual JSON file here
    # For now, we'll just print that the collection is ready
    print(f"Database {db_name} is ready for menu items")
    print("Please run the actual seed script with the JSON file to populate data")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_menu_data())