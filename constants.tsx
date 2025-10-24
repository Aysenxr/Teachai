// Fix: Add React import for JSX and React types.
import React from 'react';
import type { Lesson, Challenge, Project, Badge } from './types';

export const LESSONS: Lesson[] = [
  // Beginner
  {
    id: '1',
    title: 'What is Artificial Intelligence?',
    description: 'Understand the fundamental concepts of AI and its history.',
    content: 'Artificial Intelligence (AI) is a broad area of computer science that makes it possible for machines to learn from experience, adjust to new inputs, and perform human-like tasks. Most AI examples that you hear about today – from chess-playing computers to self-driving cars – rely heavily on deep learning and natural language processing. Using these technologies, computers can be trained to accomplish specific tasks by processing large amounts of data and recognizing patterns in the data.',
    completed: true,
    difficulty: 'Beginner',
    tasks: [
        { id: '1-1', title: 'Define AI in your own words.', completed: true },
        { id: '1-2', title: 'List two real-world examples of AI.', completed: true },
        { id: '1-3', title: 'Ask the AI Mentor about the Turing Test.', completed: false },
    ]
  },
  {
    id: '2',
    title: 'Types of AI',
    description: 'Learn about Narrow AI, General AI, and Superintelligence.',
    content: 'AI can be classified in several ways, but a common distinction is based on its capabilities. **Artificial Narrow Intelligence (ANI)**, also known as Weak AI, is designed and trained for a particular task. **Artificial General Intelligence (AGI)**, or Strong AI, is a type of AI that possesses the ability to understand, learn, and apply its intelligence to solve any problem that a human being can. **Artificial Superintelligence (ASI)** is a hypothetical AI that would surpass human intelligence and ability.',
    completed: false,
    difficulty: 'Beginner',
    tasks: [
        { id: '2-1', title: 'Explain the difference between ANI and AGI.', completed: false },
        { id: '2-2', title: 'Is your phone\'s voice assistant ANI or AGI? Why?', completed: false },
    ]
  },
  {
    id: '3',
    title: 'Introduction to Prompt Engineering',
    description: 'Master the art of crafting effective prompts for AI models.',
    content: 'Prompt engineering is the process of structuring text that can be interpreted and understood by a generative AI model. A prompt is natural language text that describes the task that an AI should perform. **Good prompting** is key to getting relevant, accurate, and helpful responses. It involves using clear instructions, providing context, and asking well-defined questions.',
    completed: false,
    difficulty: 'Beginner',
    tasks: [
        { id: '3-1', title: 'Write a prompt to explain gravity to a 5-year-old.', completed: false },
        { id: '3-2', title: 'Refine the prompt to specify a friendly, story-telling tone.', completed: false },
        { id: '3-3', title: 'Use the AI mentor to test your prompts.', completed: false },
    ]
  },
  {
    id: '4',
    title: 'How LLMs Work',
    description: 'A dive into the architecture of Large Language Models.',
    content: 'Large Language Models (LLMs) are a type of AI model that can generate human-like text. They are built on a neural network architecture called the **Transformer**, introduced in 2017. LLMs are trained on vast amounts of text data, allowing them to learn patterns, grammar, and context. When given a prompt, they predict the next most likely word in a sequence, generating coherent sentences and paragraphs.',
    completed: false,
    difficulty: 'Beginner',
    tasks: [
        { id: '4-1', title: 'What is a Transformer architecture?', completed: false },
        { id: '4-2', title: 'Ask the AI Mentor to simplify how an LLM "learns".', completed: false },
    ]
  },
   {
    id: 'b-1',
    title: 'Machine Learning vs. Deep Learning',
    description: 'Understand the relationship between these core AI fields.',
    content: 'Machine Learning (ML) is a subset of AI that gives computers the ability to learn without being explicitly programmed. **Deep Learning (DL)** is a further subset of ML that uses neural networks with many layers (hence "deep") to analyze various factors of data. While all deep learning is machine learning, not all machine learning is deep learning. Deep learning excels at complex tasks like image recognition and natural language processing, while traditional ML is often sufficient for simpler tasks.',
    completed: false,
    difficulty: 'Beginner',
    tasks: [
      { id: 'b1-1', title: 'Is a spam filter more likely to use traditional ML or DL? Why?', completed: false },
      { id: 'b1-2', title: 'Ask the AI Mentor for an analogy to explain ML vs. DL.', completed: false },
    ]
  },
  {
    id: 'b-2',
    title: 'The Role of Data in AI',
    description: 'Learn why high-quality data is the fuel for any AI model.',
    content: 'Data is the lifeblood of AI. Models learn by identifying patterns in the data they are trained on. The quality, quantity, and diversity of this training data are crucial. **Garbage in, garbage out** is a famous saying in computer science that applies perfectly here. If the training data is biased, incomplete, or inaccurate, the AI model will inherit these flaws, leading to poor and potentially unfair results. Data collection, cleaning, and labeling are fundamental steps in building any AI system.',
    completed: false,
    difficulty: 'Beginner',
    tasks: [
      { id: 'b2-1', title: 'Why is it important for training data to be diverse?', completed: false },
      { id: 'b2-2', title: 'Give an example of how biased data could create a problem.', completed: false },
    ]
  },
  {
    id: 'b-3',
    title: 'What Are Neural Networks?',
    description: 'A simple introduction to the brain of deep learning.',
    content: 'Imagine a neural network as a team of tiny decision-makers, called **neurons**, organized in layers. The first layer receives some input (like the pixels of an image), makes a simple decision, and passes its output to the next layer. Each subsequent layer takes the information from the previous one and makes a more complex decision. By the time the final layer is reached, the network can make a sophisticated choice, like identifying a cat in the image. This structure is inspired by the human brain!',
    completed: false,
    difficulty: 'Beginner',
    tasks: [
      { id: 'b3-1', title: 'In your own words, what is a neuron in a neural network?', completed: false },
      { id: 'b3-2', title: 'Ask the AI Mentor for another analogy for a neural network.', completed: false },
    ]
  },
  {
    id: 'b-4',
    title: 'Supervised vs. Unsupervised Learning',
    description: 'Learn the two main "teaching styles" for AI models.',
    content: 'Think of **Supervised Learning** as learning with a teacher. The AI is given labeled data—like photos of cats labeled "cat" and photos of dogs labeled "dog." It learns to map inputs to outputs. **Unsupervised Learning** is like learning on your own. The AI gets a bunch of unlabeled data and has to find patterns and structures by itself, like grouping similar news articles together without being told the topics in advance.',
    completed: false,
    difficulty: 'Beginner',
    tasks: [
      { id: 'b4-1', title: 'Is training an AI to predict house prices supervised or unsupervised? Why?', completed: false },
      { id: 'b4-2', title: 'Come up with your own real-world example of unsupervised learning.', completed: false },
    ]
  },
  // Intermediate
  {
    id: '5',
    title: 'Advanced Prompting Techniques',
    description: 'Explore techniques like few-shot, chain-of-thought, and role prompting.',
    content: 'To get more sophisticated results from an AI, you need more sophisticated prompts. **Few-shot prompting** involves giving the model a few examples of what you want. For example, if you want it to classify sentiment, you provide a few sentences with their sentiment labeled. **Chain-of-thought (CoT) prompting** encourages the model to "think step by step" to solve a problem, leading to better reasoning. **Role prompting** involves assigning a persona to the AI, like "You are a helpful pirate," to influence its tone and style.',
    completed: false,
    difficulty: 'Intermediate',
    tasks: [
      { id: '5-1', title: 'Write a few-shot prompt for a text classification task.', completed: false },
      { id: '5-2', title: 'Use chain-of-thought prompting to solve a simple logic puzzle with the AI Mentor.', completed: false },
      { id: '5-3', title: 'Create a role prompt for a persona of your choice and test it.', completed: false },
    ]
  },
  {
    id: '6',
    title: 'Understanding Multimodal AI',
    description: 'Learn how AI models can understand and process more than just text.',
    content: 'Multimodal AI refers to models that can process and understand information from multiple modalities, such as text, images, audio, and video. For example, you could give a multimodal AI an image of a meal and ask for the recipe. This works by training the model on vast datasets of paired data (like images and their text descriptions), allowing it to find connections between different types of information.',
    completed: false,
    difficulty: 'Intermediate',
    tasks: [
      { id: '6-1', title: 'Describe two potential use cases for multimodal AI.', completed: false },
      { id: '6-2', title: 'Find an image and ask the AI Mentor to describe it for you.', completed: false },
    ]
  },
    {
    id: '7',
    title: 'Ethical Considerations in AI',
    description: 'Explore the important ethical challenges surrounding AI, such as bias and privacy.',
    content: 'As AI becomes more powerful, its ethical implications grow. **AI bias** can occur when a model is trained on biased data, leading it to make unfair or discriminatory decisions. For example, a hiring AI trained on historical data might favor male candidates. **Privacy** is another major concern, as AI systems often require large amounts of personal data to function. Ensuring fairness, transparency, and accountability in AI systems is a critical and ongoing challenge for developers and society.',
    completed: false,
    difficulty: 'Intermediate',
    tasks: [
      { id: '7-1', title: 'What is one way to mitigate bias in an AI model?', completed: false },
      { id: '7-2', title: 'Discuss a potential privacy risk of a new AI application with the AI Mentor.', completed: false },
    ]
  },
  {
    id: 'i-1',
    title: 'Introduction to Fine-Tuning',
    description: 'Discover how to adapt a pre-trained model for a specific task.',
    content: 'Fine-tuning is the process of taking a large, pre-trained model and further training it on a smaller, specific dataset. This adapts the model to your particular use case, often resulting in better performance than prompt engineering alone. For example, a general language model could be fine-tuned on a dataset of legal documents to become an expert legal assistant. It leverages the model\'s broad initial knowledge and specializes it for a niche task.',
    completed: false,
    difficulty: 'Intermediate',
    tasks: [
      { id: 'i1-1', title: 'When would you choose fine-tuning over prompt engineering?', completed: false },
      { id: 'i1-2', title: 'Brainstorm a use case for a fine-tuned model in your area of interest.', completed: false },
    ]
  },
  {
    id: 'i-2',
    title: 'Generative vs. Discriminative Models',
    description: 'Learn the two main approaches to modeling in machine learning.',
    content: 'AI models can be broadly categorized as either generative or discriminative. **Discriminative models** learn the boundary between different classes of data. They are used for tasks like classification (e.g., "Is this email spam or not?"). **Generative models**, on the other hand, learn the underlying distribution of the data itself. They can generate new data that resembles the training data (e.g., creating new images of cats or writing a story). LLMs like Gemini are examples of generative models.',
    completed: false,
    difficulty: 'Intermediate',
    tasks: [
      { id: 'i2-1', title: 'Is an image classifier that identifies dog breeds generative or discriminative?', completed: false },
      { id: 'i2-2', title: 'Ask the Mentor to generate a short paragraph in the style of Shakespeare.', completed: false },
    ]
  },
  {
    id: 'i-3',
    title: 'The Attention Mechanism Explained',
    description: 'Discover the secret sauce behind the Transformer architecture.',
    content: 'The **Attention Mechanism** is a key innovation that allows models like Transformers to weigh the importance of different words in an input sequence. When processing the word "it" in the sentence "The robot picked up the ball because it was heavy," the attention mechanism helps the model understand that "it" refers to the "ball," not the "robot." It learns to pay "attention" to the most relevant parts of the input when producing an output, which is crucial for understanding context in long sentences.',
    completed: false,
    difficulty: 'Intermediate',
    tasks: [
      { id: 'i3-1', title: 'Create another sentence where an attention mechanism would be very helpful for understanding context.', completed: false },
      { id: 'i3-2', title: 'Ask the mentor to explain "self-attention".', completed: false },
    ]
  },
  {
    id: 'i-4',
    title: 'Intro to Computer Vision',
    description: 'Learn how AI models see and understand the visual world.',
    content: 'Computer Vision is a field of AI that trains computers to interpret and understand information from digital images and videos. It\'s like teaching a computer to see. Tasks include **image classification** (what is in the image?), **object detection** (where are the objects in the image?), and **image segmentation** (what pixels belong to which object?). This is powered by deep learning models, particularly Convolutional Neural Networks (CNNs), which are specialized for processing pixel data.',
    completed: false,
    difficulty: 'Intermediate',
    tasks: [
      { id: 'i4-1', title: 'List three real-world applications of computer vision.', completed: false },
      { id: 'i4-2', title: 'How is computer vision different from simple image processing (like applying a filter)?', completed: false },
    ]
  },
  // Advanced
  {
    id: '8',
    title: 'Introduction to AI Agents',
    description: 'Learn how AI can take actions and interact with its environment.',
    content: 'An AI agent is an autonomous entity that perceives its environment through sensors and acts upon that environment through actuators. Unlike a simple model that just responds to a prompt, an agent can perform a sequence of actions to achieve a goal. For example, an AI travel agent could be asked to "book me a flight to Hawaii next Tuesday." It would then interact with airline websites, find the best option, and complete the booking on your behalf.',
    completed: false,
    difficulty: 'Advanced',
    tasks: [
      { id: '8-1', title: 'Outline the steps an AI agent would take to order a pizza.', completed: false },
      { id: '8-2', title: 'What makes an AI agent different from a standard chatbot?', completed: false },
    ]
  },
  {
    id: '9',
    title: 'Building with Function Calling',
    description: 'Enable AI models to interact with external tools and APIs.',
    content: 'Function calling allows you to connect large language models to external tools. You define a set of functions (like `getCurrentWeather` or `sendEmail`) and the model can choose to "call" one of these functions and generate the arguments for it based on the user\'s prompt. For example, if a user asks "What\'s the weather in London?", the model could output a structured request to call your `getCurrentWeather` function with the argument `{"city": "London"}`. Your code then executes this function and sends the result back to the model to inform its final response.',
    completed: false,
    difficulty: 'Advanced',
    tasks: [
      { id: '9-1', title: 'Define a function specification for a `calculateTip` tool.', completed: false },
      { id: '9-2', title: 'Ask the AI Mentor how function calling could be used in a customer service chatbot.', completed: false },
    ]
  },
  {
    id: 'a-1',
    title: 'AI Safety and Alignment',
    description: 'Explore the challenge of ensuring advanced AI systems are beneficial to humans.',
    content: 'AI alignment is the field of research dedicated to steering AI systems towards humans\' intended goals and interests. As AI becomes more powerful, ensuring it behaves as we intend becomes critically important. This involves solving problems like **reward hacking**, where an AI achieves a literal goal in an unintended and harmful way, and ensuring the AI\'s values align with human values. It\'s a complex technical and philosophical challenge at the frontier of AI research.',
    completed: false,
    difficulty: 'Advanced',
    tasks: [
      { id: 'a1-1', title: 'Research and summarize the "paperclip maximizer" thought experiment.', completed: false },
      { id: 'a1-2', title: 'Discuss a potential alignment problem with a self-driving car with the AI Mentor.', completed: false },
    ]
  },
    {
    id: 'a-2',
    title: 'Building a RAG System',
    description: 'Learn about Retrieval-Augmented Generation to ground LLMs in external knowledge.',
    content: 'Retrieval-Augmented Generation (RAG) is a technique that enhances the accuracy and reliability of LLMs by grounding them in external knowledge sources. Instead of relying solely on its training data, a RAG system first **retrieves** relevant information from a specific database or document set (like your company\'s internal wiki). It then **augments** the user\'s prompt with this retrieved information before passing it to the LLM to **generate** an answer. This helps prevent hallucinations and allows the model to answer questions about specific, up-to-date, or private information.',
    completed: false,
    difficulty: 'Advanced',
    tasks: [
      { id: 'a2-1', title: 'What is a "vector database" and how is it used in RAG?', completed: false },
      { id: 'a2-2', title: 'Diagram the flow of a user query through a RAG system.', completed: false },
    ]
  },
  {
    id: 'a-3',
    title: 'Mixture of Experts (MoE) Models',
    description: 'Understand how LLMs use "specialist" networks to become more efficient.',
    content: 'Mixture of Experts (MoE) is an architecture for very large models. Instead of one giant, dense neural network where every neuron activates on every input, an MoE model is composed of many smaller "expert" networks. For any given input, a routing network decides which few experts are best suited for the task and activates only them. It\'s like having a committee of specialists; instead of everyone debating every topic, you only consult the relevant experts. This makes training and inference much faster and more computationally efficient.',
    completed: false,
    difficulty: 'Advanced',
    tasks: [
      { id: 'a3-1', title: 'What is the role of the "router" or "gating network" in an MoE model?', completed: false },
      { id: 'a3-2', title: 'How does the MoE architecture help with model scalability?', completed: false },
    ]
  },
  {
    id: 'a-4',
    title: 'The Ethics of Generative AI',
    description: 'A deeper dive into the societal impact of generative models.',
    content: 'Generative AI introduces unique ethical challenges beyond bias and privacy. These include the potential for **misinformation** at scale (creating fake news or images), **intellectual property** issues (is AI art derivative?), and the impact on employment. It also raises questions about **authenticity** in a world where human and AI-generated content are becoming indistinguishable. Navigating these issues requires a combination of technical solutions, thoughtful regulation, and public discourse.',
    completed: false,
    difficulty: 'Advanced',
    tasks: [
      { id: 'a4-1', title: 'Propose one guideline that could help regulate AI-generated content to prevent misinformation.', completed: false },
      { id: 'a4-2', title: 'Discuss the potential pros and cons of generative AI in the creative arts with the AI Mentor.', completed: false },
    ]
  },
];

export const DAILY_CHALLENGE: Challenge = {
  id: 'daily-1',
  title: 'Creative Prompt Challenge',
  description: 'Write a prompt to generate a recipe for a space-themed cake that a friendly alien might bake.',
  completed: false,
};

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Build a Simple Chatbot',
    description: 'Use the Gemini API to create a basic conversational chatbot for a specific topic.',
    difficulty: 'Beginner',
    tags: ['Gemini API', 'Chat', 'React'],
  },
   {
    id: 'proj-b-1',
    title: 'Emoji Translator',
    description: 'Create a tool that translates a sentence into a string of relevant emojis.',
    difficulty: 'Beginner',
    tags: ['Prompting', 'Creative AI', 'Fun'],
  },
  {
    id: 'proj-b-2',
    title: 'Recipe Idea Generator',
    description: 'Build a simple app that takes a list of ingredients and suggests a recipe you can make.',
    difficulty: 'Beginner',
    tags: ['Generative AI', 'Practical'],
  },
  {
    id: 'proj-b-3',
    title: 'Simple Code Commenter',
    description: 'Write a script that takes a function in any programming language and asks an LLM to add comments explaining it.',
    difficulty: 'Beginner',
    tags: ['Code Generation', 'Developer Tools'],
  },
  {
    id: 'proj-2',
    title: 'Image Classifier Assistant',
    description: 'Create a tool that takes an image and uses a multimodal AI to describe what it sees.',
    difficulty: 'Intermediate',
    tags: ['Multimodal', 'Vision API', 'JavaScript'],
  },
  {
    id: 'proj-i-1',
    title: 'Personalized Workout Planner',
    description: 'Develop an app that asks a user for their goals, available equipment, and time, then generates a custom workout plan.',
    difficulty: 'Intermediate',
    tags: ['JSON Mode', 'Personalization', 'Health'],
  },
  {
    id: 'proj-i-2',
    title: 'CSV Data Analyzer',
    description: 'Build a tool that can analyze a small CSV file and provide insights, summaries, and answer questions about the data.',
    difficulty: 'Intermediate',
    tags: ['Data Analysis', 'Chain-of-Thought'],
  },
  {
    id: 'proj-i-3',
    title: 'Meeting Summarizer',
    description: 'Create a tool that takes a meeting transcript and generates a concise summary with key points and action items.',
    difficulty: 'Intermediate',
    tags: ['Summarization', 'Productivity'],
  },
  {
    id: 'proj-3',
    title: 'Story Generator',
    description: 'Develop an application that generates short stories based on user-provided characters, settings, and plot points.',
    difficulty: 'Advanced',
    tags: ['Creative Writing', 'JSON Mode', 'Prompt Chaining'],
  },
  {
    id: 'proj-a-1',
    title: 'Mini RAG Document Q&A',
    description: 'Build a system that can answer questions based on a provided text document, using the RAG pattern.',
    difficulty: 'Advanced',
    tags: ['RAG', 'Embeddings', 'Q&A'],
  },
  {
    id: 'proj-a-2',
    title: 'AI-Powered Git Commit Generator',
    description: 'Create a developer tool that analyzes code changes (a "diff") and suggests a well-formatted git commit message.',
    difficulty: 'Advanced',
    tags: ['Developer Tools', 'Code Analysis'],
  },
  {
    id: 'proj-a-3',
    title: 'Basic Function-Calling Agent',
    description: 'Build a simple agent that can use two tools: a calculator and a weather checker, to answer user queries.',
    difficulty: 'Advanced',
    tags: ['AI Agents', 'Function Calling', 'Tools'],
  },
];

export const Icons = {
    TeaChaiLogo: (props: React.SVGProps<SVGSVGElement>) => (
        <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M10 56 C 10 60, 54 60, 54 56" stroke="#4ade80" fill="#a7f3d0" strokeWidth="3" strokeLinecap="round"/>
            <path d="M14 52 V30 C14 20, 50 20, 50 30 V52 Z" stroke="#fb923c" fill="#fed7aa" strokeWidth="3" strokeLinejoin="round"/>
            <path d="M50 34 C 60 34, 60 46, 50 46" stroke="#fb923c" fill="none" strokeWidth="3" strokeLinecap="round"/>
            <circle cx="26" cy="38" r="1.5" fill="#4b5563"/>
            <circle cx="38" cy="38" r="1.5" fill="#4b5563"/>
            <path d="M29 44 Q 32 48, 35 44" stroke="#4b5563" fill="none" strokeWidth="2" strokeLinecap="round"/>
            <g stroke="#38bdf8" fill="#bae6fd" strokeWidth="2" strokeLinecap="round">
                <path d="M26 24 C 20 24, 20 16, 26 16 C 30 16, 30 12, 34 12 C 38 12, 38 16, 42 16 C 48 16, 48 24, 42 24 Z" />
                <path d="M30 20 C 32 18, 34 20, 36 18" fill="none" />
                <circle cx="28" cy="19" r="1.5"/>
                <circle cx="38" cy="19" r="1.5"/>
            </g>
        </svg>
    ),
    Dashboard: (props: React.SVGProps<SVGSVGElement>) => (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
        </svg>
    ),
    Lessons: (props: React.SVGProps<SVGSVGElement>) => (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
        </svg>
    ),
    Projects: (props: React.SVGProps<SVGSVGElement>) => (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75 2.25 12l4.179 2.25m0-4.5 5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-5.571 3m-16.5 4.5-4.179-2.25L12 15.75l9.75-5.25-4.179 2.25m0 0L12 13.5l5.571 3L12 21.75l-5.571-3 5.571-3Z" />
        </svg>
    ),
    Mentor: (props: React.SVGProps<SVGSVGElement>) => (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75c-1.38 1.38-3.226 2.25-5.25 2.25s-3.87-1.04-5.25-2.25" />
        </svg>
    ),
    Send: (props: React.SVGProps<SVGSVGElement>) => (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
        </svg>
    ),
    MentorAvatar: (props: React.SVGProps<SVGSVGElement>) => (
        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M28,26H4a1,1,0,0,1,0-2H28a1,1,0,0,1,0,2Z" fill="#a7f3d0"/>
            <path d="M25,24H7c0-6,4.48-11,10-11S25,18,25,24Z" fill="#dcfce7"/>
            <path d="M25,16a4,4,0,0,1,0,8" fill="none" stroke="#dcfce7" strokeWidth="3" strokeLinecap="round"/>
            <circle cx="12" cy="19" r="1.2" fill="#334155"/>
            <circle cx="20" cy="19" r="1.2" fill="#334155"/>
            <circle cx="10" cy="21" r="1.5" fill="#fecaca"/>
            <circle cx="22" cy="21" r="1.5" fill="#fecaca"/>
            <path d="M14,22c1,1,3,1,4,0" fill="none" stroke="#334155" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M12,11c-1-2.5,1-4.5,3-4.5s3,2,2,4.5" fill="none" stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round"/>
            <path d="M18,10c-1-2.5,1-4.5,3-4.5s3,2,2,4.5" fill="none" stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round" strokeDasharray=".01 4" strokeDashoffset="2"/>
        </svg>
    ),
    UserAvatar: (props: React.SVGProps<SVGSVGElement>) => (
       <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" {...props}>
            <circle cx="16" cy="16" r="14" fill="#e2e8f0"/>
            <path d="M21,24.26A9,9,0,0,0,16,22a9,9,0,0,0-5,2.26" fill="#94a3b8"/>
            <circle cx="16" cy="14" r="4" fill="#94a3b8"/>
       </svg>
    ),
    Badge: (props: React.SVGProps<SVGSVGElement>) => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}>
            <path fillRule="evenodd" d="M15.232 2.232a3.5 3.5 0 0 1 4.95 4.95l-7 7a3.5 3.5 0 0 1-4.95 0l-4.243-4.242a3.5 3.5 0 0 1 4.95-4.95l5.536 5.536 5.757-5.757Z" clipRule="evenodd" />
        </svg>
    ),
    FirstLesson: (props: React.SVGProps<SVGSVGElement>) => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}><path d="M10 2a.75.75 0 0 1 .75.75v3.5h3.5a.75.75 0 0 1 0 1.5h-3.5v3.5a.75.75 0 0 1-1.5 0v-3.5h-3.5a.75.75 0 0 1 0-1.5h3.5v-3.5A.75.75 0 0 1 10 2ZM5 14.5a.75.75 0 0 0 0 1.5h10a.75.75 0 0 0 0-1.5H5Z" /></svg>
    ),
    FiveTasks: (props: React.SVGProps<SVGSVGElement>) => (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}><path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-11.25a.75.75 0 0 0-1.5 0v4.59l-2.1-2.1a.75.75 0 0 0-1.06 1.06l3.5 3.5a.75.75 0 0 0 1.06 0l3.5-3.5a.75.75 0 1 0-1.06-1.06l-2.1 2.1V6.75Z" clipRule="evenodd" /></svg>
    ),
    ChallengeAccepted: (props: React.SVGProps<SVGSVGElement>) => (
       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}><path fillRule="evenodd" d="M11.622 3.23a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 0 1-1.182-.676V10.5h-2.25a.75.75 0 0 0-.75.75v2.25a.75.75 0 0 1-1.5 0v-2.25a2.25 2.25 0 0 1 2.25-2.25H11.5V3.906a.75.75 0 0 1 .122-.426ZM3.75 7.5a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75Zm0 4.5a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" /></svg>
    ),
    BeginnerBrewer: (props: React.SVGProps<SVGSVGElement>) => (
       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}><path d="M7 3.5A1.5 1.5 0 0 1 8.5 2h3A1.5 1.5 0 0 1 13 3.5v.093e-3c.414 0 .75.336.75.75s-.336.75-.75.75h-3a.75.75 0 0 0-.75.75V6c0 .414.336.75.75.75h1.5a.75.75 0 0 0 .75-.75v-.093A1.5 1.5 0 0 1 13 4.5h.094A1.5 1.5 0 0 1 14.5 6v6.094A1.5 1.5 0 0 1 13 13.5h-.094A1.5 1.5 0 0 1 11.5 12v-.094a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 0-.75.75v.094A1.5 1.5 0 0 1 7 13.5H6.906A1.5 1.5 0 0 1 5.5 12V5.906A1.5 1.5 0 0 1 7 4.5v-.094A.75.75 0 0 0 6.25 3.5H4.5a.75.75 0 0 0 0 1.5h1.75V12A2.25 2.25 0 0 0 8.5 14.25v.094a.75.75 0 0 0 .75.75h1.5a.75.75 0 0 0 .75-.75V14.25A2.25 2.25 0 0 0 13.75 12V6A2.25 2.25 0 0 0 11.5 3.75v-.157A2.25 2.25 0 0 0 9.25 1.5h-3A2.25 2.25 0 0 0 4 3.75v.157A.75.75 0 0 0 4.75 4.5h.75V5.5a.75.75 0 0 0 1.5 0V4.5A.75.75 0 0 0 6.25 3.5H7v-.094Z" /></svg>
    ),
    IntermediateInfuser: (props: React.SVGProps<SVGSVGElement>) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}><path fillRule="evenodd" d="M11.64 3.243a.75.75 0 0 1 .53.145l4.5 4.5a.75.75 0 0 1-.53 1.282h-2.39a.75.75 0 0 0-.75.75v2.25a.75.75 0 0 1-1.5 0v-2.25a.75.75 0 0 0-.75-.75h-2.39a.75.75 0 0 1-.53-1.282l4.5-4.5a.75.75 0 0 1 .53-.145Zm-3.28 9.504a.75.75 0 0 1 1.282-.53l4.5 4.5a.75.75 0 0 1-.145.53l-4.5 4.5a.75.75 0 0 1-1.282-.53v-2.39a.75.75 0 0 0-.75-.75H6a.75.75 0 0 1-.75-.75v-2.25a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 0 .75-.75v-2.39Z" clipRule="evenodd" /></svg>
    ),
    AdvancedArtisan: (props: React.SVGProps<SVGSVGElement>) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}><path fillRule="evenodd" d="M15.906 3.244a.75.75 0 0 1 .851.052l2.5 1.75a.75.75 0 0 1-.904 1.29L17 5.56v1.69a.75.75 0 0 1-1.5 0V5.56l-1.353.947a.75.75 0 0 1-.904-1.29l2.5-1.75a.75.75 0 0 1 .052-.052ZM3.244 5.906a.75.75 0 0 1 .052-.851l1.75-2.5a.75.75 0 0 1 1.29.904L5.56 5V3.75a.75.75 0 0 1 1.5 0V5.56l.947-1.353a.75.75 0 0 1 1.29.904l-1.75 2.5a.75.75 0 0 1-.851.052l-2.5-1.75a.75.75 0 0 1-.052-.052Zm11.003 3.655a.75.75 0 0 1 .247 1.025l-3.5 6.5a.75.75 0 0 1-1.272 0l-3.5-6.5a.75.75 0 0 1 1.273-1.05l2.91 5.399 2.91-5.399a.75.75 0 0 1 1.024-.247Z" clipRule="evenodd" /></svg>
    ),
    TeaMaster: (props: React.SVGProps<SVGSVGElement>) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}><path fillRule="evenodd" d="M15.408 2.64a.75.75 0 0 1 .834.342l2.5 4.5a.75.75 0 0 1-.672 1.018h-1.87a.75.75 0 0 0-.75.75v4.5a.75.75 0 0 1-1.5 0v-4.5a.75.75 0 0 0-.75-.75H12a.75.75 0 0 1 0-1.5h1.25a.75.75 0 0 0 .75-.75V6.14l-1.39-2.502a.75.75 0 0 1 .668-1.018l2.13.02ZM2.5 8.5a.75.75 0 0 1 .75-.75h1.87a.75.75 0 0 0 .75-.75V2.982a.75.75 0 0 1 .834-.342l2.5 4.5a.75.75 0 0 1-.672 1.018H8a.75.75 0 0 1 0 1.5h1.25a.75.75 0 0 0 .75-.75v-1.36l1.39 2.502a.75.75 0 0 1-.668 1.018h-2.13a.75.75 0 0 1-.75.75H2.5a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" /></svg>
    ),
};

export const BADGES: Badge[] = [
    { id: 'first-lesson', name: 'First Steep', description: 'Completed your first lesson. The journey begins!', icon: Icons.FirstLesson },
    { id: 'five-tasks', name: 'Task Taker', description: 'Completed 5 tasks. Keep up the great work!', icon: Icons.FiveTasks },
    { id: 'challenge-accepted', name: 'Challenger', description: 'Participated in the daily challenge.', icon: Icons.ChallengeAccepted },
    { id: 'beginner-brewer', name: 'Beginner Brewer', description: 'Completed all Beginner lessons.', icon: Icons.BeginnerBrewer },
    { id: 'intermediate-infuser', name: 'Intermediate Infuser', description: 'Completed all Intermediate lessons.', icon: Icons.IntermediateInfuser },
    { id: 'advanced-artisan', name: 'Advanced Artisan', description: 'Completed all Advanced lessons.', icon: Icons.AdvancedArtisan },
    { id: 'tea-master', name: 'Tea Master', description: 'Completed ALL lessons. You are a true AI connoisseur!', icon: Icons.TeaMaster, secret: true },
];