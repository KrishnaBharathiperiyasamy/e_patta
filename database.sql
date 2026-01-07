CREATE EXTENSION postgis;
CREATE TABLE land_records1 (
    id SERIAL PRIMARY KEY,
    district VARCHAR(100),
    village VARCHAR(100),
    survey_no VARCHAR(50),
    geom geometry(Polygon, 4326)
);




