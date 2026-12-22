/* @name create_ */
INSERT INTO table_name (filed_1, field_2) VALUES (:value_1, :value_2);

/* @name get__by_ */
SELECT filed_1, field_2 FROM test WHERE filed = :fileld;

/* @name update__by_ */
UPDATE table_name SET field_1 = COALESCE(:value_1, field_1), field_2 = COALESCE(:value_2, field_2) WHERE field_3 = :value_3;

/* @name delete__by_ */
DELETE FROM table_name WHERE field = :field;