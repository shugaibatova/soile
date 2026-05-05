CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE vocabulary (
    id SERIAL PRIMARY KEY,
    kazakh_word VARCHAR(100) NOT NULL,
    english_translation VARCHAR(100) NOT NULL,
    example_sentence TEXT
);

CREATE TABLE quizzes (
    id SERIAL PRIMARY KEY,
    question TEXT NOT NULL,
    option_a VARCHAR(100),
    option_b VARCHAR(100),
    option_c VARCHAR(100),
    correct_answer VARCHAR(100)
);

CREATE TABLE progress (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    lesson_name VARCHAR(100),
    score INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE achievements (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    achievement_name VARCHAR(100),
    description TEXT
);

CREATE TABLE daily_goals (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    goal_text VARCHAR(255),
    is_completed BOOLEAN DEFAULT FALSE
);

INSERT INTO vocabulary (kazakh_word, english_translation, example_sentence)
VALUES
('Сәлем', 'Hello', 'Сәлем, қалайсың?'),
('Рақмет', 'Thank you', 'Көмегіңе рақмет.'),
('Кітап', 'Book', 'Бұл менің кітабым.'),
('Су', 'Water', 'Маған су керек.'),
('Мектеп', 'School', 'Мен мектепке барамын.');

INSERT INTO quizzes (question, option_a, option_b, option_c, correct_answer)
VALUES
('What does "Сәлем" mean?', 'Hello', 'Book', 'Water', 'Hello'),
('What does "Рақмет" mean?', 'School', 'Thank you', 'Food', 'Thank you'),
('What does "Кітап" mean?', 'Book', 'Car', 'House', 'Book');