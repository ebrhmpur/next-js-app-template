/*------------------- SEED -------------------*/
/* @name create__table */
CREATE TABLE IF NOT EXISTS table_name (
    field_name data_type NOT NULL UNIQUE DEFAULT default_value / REFERENCES table_name(key_field_name)
    
    PRIMARY KEY (user_id, role_id),
)

/* @name drop__table*/
DROP TABLE IF EXISTS table_name;

/*------------------- CRUD -------------------*/

/* @name create_ */
INSERT INTO table_name ( filed_name ) VALUES (:field_value);

/* @name get__by_ */
SELECT filed_name FROM test WHERE filed_name = :field_value;

/* @name update__by_ */
UPDATE table_name SET field_name = COALESCE(:field_value, field_name) WHERE field_name = :field_value;

/* @name delete__by_ */
DELETE FROM table_name WHERE field_name = :field_value;