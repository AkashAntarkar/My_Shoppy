from flask import Flask, jsonify
from flask_mysqldb import MySQL

from flask_cors import CORS

app = Flask(__name__)
CORS(app)

app.config['MYSQL_HOST'] = 'localhost'
app.config['MYSQL_USER'] = 'root'
app.config['MYSQL_PASSWORD'] = 'Akash@123'
app.config['MYSQL_DB'] = 'ecommerce'

mysql = MySQL(app)


@app.route("/products")
def get_products():
    cursor = mysql.connection.cursor()
    sql = "SELECT * FROM products"
    cursor.execute(sql)
    rows = cursor.fetchall()
    products = []
    for row in rows:
        product = {
            "id": row[0],
            "image": row[1],
            "title": row[2],
            "price": row[3],
        }
        products.append(product)
    cursor.close()
    return jsonify(products)
   # return [{
   #     "id": 1,
   #     "title": "Z Flip Foldable Mobile",
   #     "price": "120",
   #     "image": "image/gg-1.jpg"
   # },
   #     {
   #     "id": 2,
   #     "title": "Air Pods Pro",
   #     "price": "60",
   #     "image": "image/hh-2.jpg"
   # },
   #     {
   #     "id": 3,
   #     "title": "250D DSLR Camera",
   #     "price": "230",
   #     "image": "image/ee-3.jpg"
   # },
   #     {
   #     "id": 4,
   #     "title": "Head Phones",
   #     "price": "100",
   #     "image": "image/aa-1.jpg"
   # },
   #     {
   #     "id": 5,
   #     "title": "Keyboard",
   #     "price": "200",
   #     "image": "image/keyboard.jpg"
   # }
   # ]
