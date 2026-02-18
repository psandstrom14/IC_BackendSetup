INSERT INTO users (first_name, last_name, username, email)
VALUES
  ('Ava', 'Stone', 'VelociAva', 'ava.stone@dinocamp.dev'),
  ('Liam', 'Ridge', 'TriceraLiam', 'liam.ridge@dinocamp.dev'),
  ('Maya', 'Flint', 'StegoMaya', 'maya.flint@dinocamp.dev'),
  ('Noah', 'Vale', 'RexNoah', 'noah.vale@dinocamp.dev')
ON CONFLICT (email) DO NOTHING;
