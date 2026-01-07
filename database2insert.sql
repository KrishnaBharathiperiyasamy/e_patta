INSERT INTO land_records1 (district, village, survey_no, geom)
VALUES (
    'Chennai',
    'Anna Nagar',
    '898',
    ST_GeomFromText('POLYGON((80.220 13.085, 80.225 13.085, 80.225 13.090, 80.220 13.090, 80.220 13.085))', 4326)
);
