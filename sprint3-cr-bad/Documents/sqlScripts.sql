CREATE TABLE customers (
    personid int GENERATED ALWAYS AS IDENTITY ( INCREMENT 1 START 1 MINVALUE 1 MAXVALUE 2147483647 CACHE 1 ),
    PRIMARY KEY (personid),
    lastname varchar(255) NOT NULL,
    firstname varchar(255) NOT NULL
);

CREATE TABLE cars(
    carid int GENERATED ALWAYS AS IDENTITY ( INCREMENT 1 START 1 MINVALUE 1 MAXVALUE 2147483647 CACHE 1 ),
    PRIMARY KEY (carid),
	personid int NOT NULL,
    make varchar(255) NOT NULL,
    model varchar(255) NOT NULL,
    year_made int NOT NULL,
    FOREIGN KEY (personid) REFERENCES customers(personid)
);

CREATE TABLE claims(
    claimid int GENERATED ALWAYS AS IDENTITY ( INCREMENT 1 START 1 MINVALUE 1 MAXVALUE 2147483647 CACHE 1 ),
    PRIMARY KEY (claimid),
	personid int NOT NULL,
	carid int NOT NULL,
    claim_status varchar(255) NOT NULL,
    archive boolean NOT NULL,
    date_made Date NOT NULL,
    claim_description varchar(500),
    FOREIGN KEY (carid) REFERENCES cars(carid),
    FOREIGN KEY (personid) REFERENCES customers(personid)
);