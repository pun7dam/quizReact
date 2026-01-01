export const quizCategories = {
  general: {
    easy: [
      {
        id: 1,
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars",
      },
      {
        id: 2,
        question: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
        answer: "Canberra",
      },
      {
        id: 8,
        question: "How many continents are there?",
        options: ["5", "6", "7", "8"],
        answer: "7",
      },
      {
        id: 9,
        question: "Which animal is known as the King of the Jungle?",
        options: ["Tiger", "Elephant", "Lion", "Leopard"],
        answer: "Lion",
      },
    ],

    medium: [
      {
        id: 3,
        question: "Which gas makes up most of Earth's atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        answer: "Nitrogen",
      },
      {
        id: 10,
        question: "Who wrote the play 'Romeo and Juliet'?",
        options: [
          "William Shakespeare",
          "Charles Dickens",
          "Jane Austen",
          "Mark Twain",
        ],
        answer: "William Shakespeare",
      },
      {
        id: 11,
        question: "Which organ in the human body pumps blood?",
        options: ["Lungs", "Brain", "Heart", "Kidneys"],
        answer: "Heart",
      },
    ],

    hard: [
      {
        id: 4,
        question: "What is the approximate age of the universe?",
        options: [
          "4.5 billion years",
          "13.8 billion years",
          "500 million years",
          "100 billion years",
        ],
        answer: "13.8 billion years",
      },
      {
        id: 12,
        question: "What is the chemical symbol for gold?",
        options: ["Ag", "Au", "Gd", "Go"],
        answer: "Au",
      },
    ],
  },

  tech: {
    easy: [
      {
        id: 5,
        question: "Which language runs in a web browser?",
        options: ["Python", "Java", "C++", "JavaScript"],
        answer: "JavaScript",
      },
      {
        id: 13,
        question: "What does CPU stand for?",
        options: [
          "Central Processing Unit",
          "Computer Personal Unit",
          "Central Performance Utility",
          "Control Processing Unit",
        ],
        answer: "Central Processing Unit",
      },
    ],

    medium: [
      {
        id: 6,
        question: "What does HTML stand for?",
        options: [
          "HyperText Markup Language",
          "HighText Modern Language",
          "Hyperlink Text Management Language",
          "Hyper Transfer Markup Language",
        ],
        answer: "HyperText Markup Language",
      },
      {
        id: 14,
        question: "Which HTTP method is used to update data?",
        options: ["GET", "POST", "PUT", "DELETE"],
        answer: "PUT",
      },
      {
        id: 15,
        question: "Which company developed React?",
        options: ["Google", "Facebook", "Microsoft", "Amazon"],
        answer: "Facebook",
      },
    ],

    hard: [
      {
        id: 7,
        question: "Which of these is NOT a JavaScript framework?",
        options: ["React", "Angular", "Laravel", "Vue"],
        answer: "Laravel",
      },
      {
        id: 16,
        question: "What is the time complexity of binary search?",
        options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
        answer: "O(log n)",
      },
    ],
  },
};
