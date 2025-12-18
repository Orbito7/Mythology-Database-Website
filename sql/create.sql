-- CREATE
CREATE TABLE Culture1 (
    region VARCHAR2(200) PRIMARY KEY,
    continent VARCHAR2(200)
);

CREATE TABLE Culture2 (
    cultureName VARCHAR2(200) PRIMARY KEY,
    language VARCHAR2(200),
    region VARCHAR2(200) NOT NULL,
    FOREIGN KEY (region) REFERENCES Culture1(region)
);

CREATE TABLE PantheonBelongsTo (
    pantheonName VARCHAR2(200),
    cultureName VARCHAR2(200),
    era VARCHAR2(200),
    PRIMARY KEY (cultureName, pantheonName),
    FOREIGN KEY (cultureName) REFERENCES Culture2(cultureName)
);

CREATE TABLE Location1 (
    realm VARCHAR2(200) PRIMARY KEY,
    rulingDeity VARCHAR2(200)
);

CREATE TABLE Location2 (
    locationName VARCHAR2(200),
    cultureName VARCHAR2(200),
    realm VARCHAR2(200) NOT NULL,
    PRIMARY KEY (cultureName, locationName),
    FOREIGN KEY (cultureName) REFERENCES Culture2(cultureName),
    FOREIGN KEY (realm) REFERENCES Location1(realm)
);

CREATE TABLE Theme (
    themeName VARCHAR2(200),
    cultureName VARCHAR2(200),
    category VARCHAR2(200),
    PRIMARY KEY (cultureName, themeName),
    FOREIGN KEY (cultureName) REFERENCES Culture2(cultureName)
);

CREATE TABLE MythOriginates (
    mythName VARCHAR2(200),
    cultureName VARCHAR2(200),
    transmissionMethod VARCHAR2(200),
    PRIMARY KEY (cultureName, mythName),
    FOREIGN KEY (cultureName) REFERENCES Culture2(cultureName)
);

CREATE TABLE CharacterResidesIn (
    characterName VARCHAR2(200),
    cultureName VARCHAR2(200),
    locationName VARCHAR2(200),
    epithet VARCHAR2(200),
    PRIMARY KEY (cultureName, characterName),
    FOREIGN KEY (cultureName) REFERENCES Culture2(cultureName)
);

CREATE TABLE DeityBelongsTo1 (
    rank VARCHAR2(200) PRIMARY KEY,
    isSupreme CHAR(1)
);

CREATE TABLE DeityBelongsTo2 (
    characterName VARCHAR2(200),
    cultureName VARCHAR2(200),
    rank VARCHAR2(200),
    PRIMARY KEY (cultureName, characterName),
    FOREIGN KEY (cultureName, characterName)
        REFERENCES CharacterResidesIn(cultureName, characterName),
    FOREIGN KEY (rank) REFERENCES DeityBelongsTo1(rank)
);

CREATE TABLE Creature (
    characterName VARCHAR2(200),
    cultureName VARCHAR2(200),
    type VARCHAR2(200),
    PRIMARY KEY (cultureName, characterName),
    FOREIGN KEY (cultureName, characterName)
        REFERENCES CharacterResidesIn(cultureName, characterName)
);

CREATE TABLE Artifact (
    artifactName VARCHAR2(200),
    mythName VARCHAR2(200),
    cultureName VARCHAR2(200),
    power VARCHAR2(200),
    PRIMARY KEY (artifactName, mythName, cultureName),
    FOREIGN KEY (cultureName, mythName)
        REFERENCES MythOriginates(cultureName, mythName)
        ON DELETE CASCADE
);

CREATE TABLE CultureRitual (
    ritualName VARCHAR2(200),
    cultureName VARCHAR2(200),
    PRIMARY KEY (cultureName, ritualName),
    FOREIGN KEY (cultureName) REFERENCES Culture2(cultureName)
);

CREATE TABLE DeityRitual (
    ritualName VARCHAR2(200),
    characterName VARCHAR2(200),
    cultureName VARCHAR2(200),
    PRIMARY KEY (characterName, ritualName, cultureName),
    FOREIGN KEY (characterName, cultureName)
        REFERENCES CharacterResidesIn(characterName, cultureName)
);

CREATE TABLE FoundIn (
    mythName VARCHAR2(200) NOT NULL,
    artifactName VARCHAR2(200) NOT NULL,
    cultureName VARCHAR2(200) NOT NULL,
    PRIMARY KEY (mythName, artifactName, cultureName),
    FOREIGN KEY (cultureName, mythName)
        REFERENCES MythOriginates(cultureName, mythName)
        ON DELETE CASCADE,
    FOREIGN KEY (artifactName, mythName, cultureName)
        REFERENCES Artifact(artifactName, mythName, cultureName)
);

CREATE TABLE Conveys (
    mythName VARCHAR2(200) NOT NULL,
    themeName VARCHAR2(200) NOT NULL,
    cultureName VARCHAR2(200) NOT NULL,
    PRIMARY KEY (mythName, themeName, cultureName),
    FOREIGN KEY (cultureName, mythName)
        REFERENCES MythOriginates(cultureName, mythName)
        ON DELETE CASCADE,
    FOREIGN KEY (themeName, cultureName)
        REFERENCES Theme(themeName, cultureName)
);

CREATE TABLE Features (
    mythName      VARCHAR2(200) NOT NULL,
    characterName VARCHAR2(200) NOT NULL,
    cultureName   VARCHAR2(200) NOT NULL,
    PRIMARY KEY (mythName, characterName, cultureName),
    FOREIGN KEY (cultureName, characterName)
        REFERENCES CharacterResidesIn(cultureName, characterName),
    FOREIGN KEY (cultureName, mythName)
        REFERENCES MythOriginates(cultureName, mythName)
        ON DELETE CASCADE
);