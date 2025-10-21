import mysql.connector
conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="",
    database="mytestdatabase"
)
cursor = conn.cursor()
try:
   cursor.execute("create table niggas( id int auto_increment primary key,name varchar(50),age int)")
   print("commmand executed succesfully")
except mysql.connector.Error as err:
    print("Error:", err)
