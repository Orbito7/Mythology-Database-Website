-- INSERT

INSERT INTO Culture1 (region, continent) VALUES ('Greece', 'Europe');
INSERT INTO Culture1 (region, continent) VALUES ('Scandinavia', 'Europe');
INSERT INTO Culture1 (region, continent) VALUES ('Egypt', 'Africa');
INSERT INTO Culture1 (region, continent) VALUES ('India', 'Asia');
INSERT INTO Culture1 (region, continent) VALUES ('Mesoamerica', 'North America');

INSERT INTO Culture2 (cultureName, language, region) VALUES ('Greek', 'Greek', 'Greece');
INSERT INTO Culture2 (cultureName, language, region) VALUES ('Norse', 'Old Norse', 'Scandinavia');
INSERT INTO Culture2 (cultureName, language, region) VALUES ('Egyptian', 'Egyptian Arabic', 'Egypt');
INSERT INTO Culture2 (cultureName, language, region) VALUES ('Hindu', 'Sanskrit', 'India');
INSERT INTO Culture2 (cultureName, language, region) VALUES ('Aztec', 'Nahuatl', 'Mesoamerica');

INSERT INTO PantheonBelongsTo VALUES ('Olympian', 'Greek', 'Classical Era');
INSERT INTO PantheonBelongsTo VALUES ('Aesir', 'Norse', 'Viking Age');
INSERT INTO PantheonBelongsTo VALUES ('Ennead', 'Egyptian', 'Old Kingdom');
INSERT INTO PantheonBelongsTo VALUES ('Devas', 'Hindu', 'Vedic Age');
INSERT INTO PantheonBelongsTo VALUES ('Tlatecuhtli', 'Aztec', 'Pre-Columbian');

INSERT INTO Location1 VALUES ('Olympus', 'Zeus');
INSERT INTO Location1 VALUES ('Asgard', 'Odin');
INSERT INTO Location1 VALUES ('Underworld', 'Hades');
INSERT INTO Location1 VALUES ('Heaven', 'Ra');
INSERT INTO Location1 VALUES ('Vaikuntha', 'Vishnu');

INSERT INTO Location2 VALUES ('Mount Olympus', 'Greek', 'Olympus');
INSERT INTO Location2 VALUES ('Valhalla', 'Norse', 'Asgard');
INSERT INTO Location2 VALUES ('Duat', 'Egyptian', 'Heaven');
INSERT INTO Location2 VALUES ('Ananda Nilaya', 'Hindu', 'Vaikuntha');
INSERT INTO Location2 VALUES ('Tlalocan', 'Aztec', 'Underworld');

INSERT INTO Theme VALUES ('Love',       'Greek',    'Emotion');
INSERT INTO Theme VALUES ('War',        'Norse',    'Conflict');
INSERT INTO Theme VALUES ('Afterlife',  'Egyptian', 'Spiritual');
INSERT INTO Theme VALUES ('Creation',   'Hindu',    'Cosmic');
INSERT INTO Theme VALUES ('Sacrifice',  'Aztec',    'Ritual');

INSERT INTO MythOriginates VALUES ('Pandoras Box', 'Greek', 'Written');
INSERT INTO MythOriginates VALUES ('Ragnarok',        'Norse', 'Oral');
INSERT INTO MythOriginates VALUES ('Osiris and Isis', 'Egyptian', 'Hieroglyphic');
INSERT INTO MythOriginates VALUES ('Mahabharata',     'Hindu', 'Written');
INSERT INTO MythOriginates VALUES ('The Five Suns',   'Aztec', 'Oral');

INSERT INTO CharacterResidesIn VALUES ('Zeus',         'Greek',    'Mount Olympus', 'King of the Gods');
INSERT INTO CharacterResidesIn VALUES ('Odin',         'Norse',    'Valhalla',       'All-Father');
INSERT INTO CharacterResidesIn VALUES ('Ra',           'Egyptian', 'Duat',           'Sun God');
INSERT INTO CharacterResidesIn VALUES ('Vishnu',       'Hindu',    'Ananda Nilaya',  'Preserver of the Universe');
INSERT INTO CharacterResidesIn VALUES ('Quetzalcoatl', 'Aztec',    'Tlalocan',       'Feathered Serpent');

INSERT INTO CharacterResidesIn VALUES ('Cerberus', 'Greek', 'Underworld', 'Guardian of Hades');
INSERT INTO CharacterResidesIn VALUES ('Fenrir', 'Norse', 'Asgard', 'Doom Wolf');
INSERT INTO CharacterResidesIn VALUES ('Anubis', 'Egyptian', 'Duat', 'God of Death');
INSERT INTO CharacterResidesIn VALUES ('Garuda', 'Hindu', 'Vaikuntha', 'Divine Bird');
INSERT INTO CharacterResidesIn VALUES ('Cipactli', 'Aztec', 'Tlalocan', 'Crocodile Monster');

INSERT INTO DeityBelongsTo1 VALUES ('King',       'Y');
INSERT INTO DeityBelongsTo1 VALUES ('Chief',      'Y');
INSERT INTO DeityBelongsTo1 VALUES ('God',        'N');
INSERT INTO DeityBelongsTo1 VALUES ('Preserver',  'N');
INSERT INTO DeityBelongsTo1 VALUES ('Creator',    'Y');

INSERT INTO DeityBelongsTo2 VALUES ('Zeus',         'Greek',    'King');
INSERT INTO DeityBelongsTo2 VALUES ('Odin',         'Norse',    'Chief');
INSERT INTO DeityBelongsTo2 VALUES ('Ra',           'Egyptian', 'Creator');
INSERT INTO DeityBelongsTo2 VALUES ('Vishnu',       'Hindu',    'Preserver');
INSERT INTO DeityBelongsTo2 VALUES ('Quetzalcoatl', 'Aztec',    'God');

INSERT INTO Creature VALUES ('Cerberus',   'Greek',    'Guardian');
INSERT INTO Creature VALUES ('Fenrir',     'Norse',    'Wolf');
INSERT INTO Creature VALUES ('Anubis',     'Egyptian', 'Jackal');
INSERT INTO Creature VALUES ('Garuda',     'Hindu',    'Bird');
INSERT INTO Creature VALUES ('Cipactli',   'Aztec',    'Crocodile');

INSERT INTO Artifact VALUES ('Thunderbolt', 'Pandoras Box', 'Greek', 'Lightning');
INSERT INTO Artifact VALUES ('Gungnir', 'Ragnarok', 'Norse', 'Unerring Spear');
INSERT INTO Artifact VALUES ('Scarab Amulet', 'Osiris and Isis', 'Egyptian', 'Rebirth Protection');
INSERT INTO Artifact VALUES ('Vajra', 'Mahabharata', 'Hindu', 'Thunder Weapon');
INSERT INTO Artifact VALUES ('Obsidian Mirror', 'The Five Suns', 'Aztec', 'Divine Reflection');

INSERT INTO CultureRitual VALUES ('Olympic Games',        'Greek');
INSERT INTO CultureRitual VALUES ('Blot',                  'Norse');
INSERT INTO CultureRitual VALUES ('Mummification',         'Egyptian');
INSERT INTO CultureRitual VALUES ('Diwali',                'Hindu');
INSERT INTO CultureRitual VALUES ('Sacrificial Offering',  'Aztec');

INSERT INTO DeityRitual VALUES ('Thunder Ceremony', 'Zeus', 'Greek');
INSERT INTO DeityRitual VALUES ('Feast of Odin', 'Odin', 'Norse');
INSERT INTO DeityRitual VALUES ('Sunrise Prayer', 'Ra', 'Egyptian');
INSERT INTO DeityRitual VALUES ('Vishnu Puja', 'Vishnu', 'Hindu');
INSERT INTO DeityRitual VALUES ('Etzalcualiztli', 'Quetzalcoatl', 'Aztec');

INSERT INTO FoundIn VALUES ('Pandoras Box', 'Thunderbolt',     'Greek');
INSERT INTO FoundIn VALUES ('Ragnarok',        'Gungnir',         'Norse');
INSERT INTO FoundIn VALUES ('Osiris and Isis', 'Scarab Amulet',   'Egyptian');
INSERT INTO FoundIn VALUES ('Mahabharata',     'Vajra',           'Hindu');
INSERT INTO FoundIn VALUES ('The Five Suns',   'Obsidian Mirror', 'Aztec');

INSERT INTO Conveys VALUES ('Pandoras Box', 'Love',       'Greek');
INSERT INTO Conveys VALUES ('Ragnarok',        'War',        'Norse');
INSERT INTO Conveys VALUES ('Osiris and Isis', 'Afterlife',  'Egyptian');
INSERT INTO Conveys VALUES ('Mahabharata',     'Creation',   'Hindu');
INSERT INTO Conveys VALUES ('The Five Suns',   'Sacrifice',  'Aztec');

INSERT INTO Features VALUES ('Pandoras Box', 'Zeus',         'Greek');
INSERT INTO Features VALUES ('Ragnarok',        'Odin',         'Norse');
INSERT INTO Features VALUES ('Osiris and Isis', 'Ra',           'Egyptian');
INSERT INTO Features VALUES ('Mahabharata',     'Vishnu',       'Hindu');
INSERT INTO Features VALUES ('The Five Suns',   'Quetzalcoatl', 'Aztec');