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
    
    # Load JSON data
    with open(ROOT_DIR / 'menu_data.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    # Clear existing menu items
    result = await db.menu_items.delete_many({})
    print(f"Deleted {result.deleted_count} existing menu items")
    
    items_to_insert = []
    
    # Process Café Plus
    cafe_plus = data.get('Café Plus', {})
    for category_name, category_data in cafe_plus.items():
        if isinstance(category_data, dict):
            for subcategory_name, items in category_data.items():
                if isinstance(items, list):
                    for item in items:
                        menu_item = {
                            'id': str(uuid.uuid4()),
                            'outlet': 'cafe-plus',
                            'menu_type': 'food-menu',
                            'category': item.get('slugs', {}).get('category', category_name.lower().replace(' ', '-')),
                            'subcategory': item.get('slugs', {}).get('subcategory', subcategory_name.lower().replace(' ', '-')),
                            'name': item.get('name', ''),
                            'description': item.get('description', ''),
                            'prices_in_inr': item.get('prices_in_inr', [0]),
                            'currency': item.get('currency', 'INR'),
                            'veg': item.get('veg', ''),
                            'image_url': '',
                            'tags': item.get('tags', []),
                            'created_at': datetime.now(timezone.utc).isoformat(),
                            'updated_at': datetime.now(timezone.utc).isoformat()
                        }
                        items_to_insert.append(menu_item)
    
    # Process Plus One
    plus_one = data.get('Plus One', {})
    for category_name, category_data in plus_one.items():
        if isinstance(category_data, dict):
            for subcategory_name, items in category_data.items():
                if isinstance(items, list):
                    for item in items:
                        menu_item = {
                            'id': str(uuid.uuid4()),
                            'outlet': 'plus-one',
                            'menu_type': 'bar-menu',
                            'category': item.get('slugs', {}).get('category', category_name.lower().replace(' ', '-')),
                            'subcategory': item.get('slugs', {}).get('subcategory', subcategory_name.lower().replace(' ', '-')),
                            'name': item.get('name', ''),
                            'description': item.get('description', ''),
                            'prices_in_inr': item.get('prices_in_inr', [0]),
                            'currency': item.get('currency', 'INR'),
                            'veg': item.get('veg', ''),
                            'image_url': '',
                            'tags': item.get('tags', []),
                            'created_at': datetime.now(timezone.utc).isoformat(),
                            'updated_at': datetime.now(timezone.utc).isoformat()
                        }
                        items_to_insert.append(menu_item)
    
    # Insert all items
    if items_to_insert:
        result = await db.menu_items.insert_many(items_to_insert)
        print(f"✓ Inserted {len(result.inserted_ids)} menu items")
        
        # Count by outlet
        cafe_plus_count = await db.menu_items.count_documents({'outlet': 'cafe-plus'})
        plus_one_count = await db.menu_items.count_documents({'outlet': 'plus-one'})
        
        print(f"  - Café Plus: {cafe_plus_count} items")
        print(f"  - Plus One: {plus_one_count} items")
    else:
        print("No items to insert")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_menu_data())
