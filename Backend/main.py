from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from Backend.models import Products
import Backend.db_models as db_models
from Backend.database import session, engine
from sqlalchemy.orm import Session

app = FastAPI()

origins = [
    "http://localhost:5173",     # Your React Vite local development site
    "http://127.0.0.1:5173",   # Alternative local address for Vite
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],  # Allows all HTTP methods (GET, POST, PUT, DELETE, etc.)
    allow_headers=["*"],  # Allows all headers (Content-Type, Authorization, etc.)
)


db_models.Base.metadata.create_all(bind=engine)

@app.get("/")
def Home_Page():
    return ("Welcome to the Third Dimension")

products = [
    Products(id = 1, name = "Samsung", description= "Android", price= "25000", quantity= "10"),
    Products(id = 2, name = "Iphone 12", description= "iOS", price= "55000", quantity= "7"),
    Products(id = 3, name = "MSI Spark", description= "Windows", price= "65000", quantity= "4"),
    Products(id = 4, name = "Macbook Pro", description= "iOS", price= "85000", quantity= "6")
]

def get_db():
    db = session()
    yield db
    db.close()

def init_db():
    db = session()

    count = db.query(db_models.Products).count

    if count == 0:
        for product in products:
            db.add(db_models.Products(**product.model_dump()))

        db.commit()

init_db()

@app.get("/products")
def display_all_products(db: Session = Depends(get_db)):
    products_list = db.query(db_models.Products).all()
    return products_list

@app.get("/products/{id}")
def get_product_by_id(id:int, db: Session = Depends(get_db)):
    required_product = db.query(db_models.Products).filter(db_models.Products.id == id).first()
    if required_product:
            return (required_product)        
    
    return ("The product is not found")

@app.post("/products")
def add_product(product: Products, db: Session = Depends(get_db)):
    db.add(db_models.Products(**product.model_dump()))
    db.commit()
    return ("Product added successfully")

@app.put("/products")
def alter_product(id: int, product: Products, db: Session = Depends(get_db)):
    product_to_alter = db.query(db_models.Products).filter(db_models.Products.id == id).first()
    if product_to_alter:
        product_to_alter.name = product.name
        product_to_alter.description = product.description
        product_to_alter.price = product.price
        product_to_alter.quantity = product.quantity
        db.commit()
        return("The product details has been modified successfully")
    else:
        return("The product does not exist")
    
@app.delete("/products")
def delete_product(id: int, db: Session = Depends(get_db)):
    product_to_remove = db.query(db_models.Products).filter(db_models.Products.id == id).first()
    if product_to_remove:
        db.delete(product_to_remove)
        db.commit()
        return ("Product deleted successfully")
    else:
        return("The product does not exist")
    
    
