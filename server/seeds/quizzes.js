const mongoose = require('mongoose');
const Quiz = require('../models/Quiz');

const quizzesData = [
    {
        id: 1,
        title: 'Frontend Quiz',
        description: 'Test your Frontend development knowledge',
        questions: [
            {
                text: 'What does HTML stand for?',
                options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language'],
                correctOption: 'Hyper Text Markup Language'
            },
            {
                text: 'Which CSS property is used for changing the font of a text?',
                options: ['font-family', 'font-style', 'font-weight', 'text-font'],
                correctOption: 'font-family'
            },
            {
                text: 'What is the correct HTML for inserting a background image?',
                options: ['<body bg="background.jpg">', '<body background="background.jpg">', '<background src="background.jpg">', '<img src="background.jpg" alt="background">'],
                correctOption: '<body background="background.jpg">'
            },
            {
                text: 'In CSS, what does the letter "C" stand for?',
                options: ['Computer', 'Cascading', 'Code', 'Content'],
                correctOption: 'Cascading'
            },
            {
                text: 'Which HTML tag is used to define an unordered list?',
                options: ['<ol>', '<ul>', '<list>', '<dl>'],
                correctOption: '<ul>'
            },
            {
                text: 'What is the purpose of the <meta> tag?',
                options: ['To define metadata', 'To create links', 'To display images', 'To format text'],
                correctOption: 'To define metadata'
            },
            {
                text: 'Which property is used to add space around elements?',
                options: ['padding', 'margin', 'border', 'spacing'],
                correctOption: 'margin'
            },
            {
                text: 'What does "px" mean in CSS?',
                options: ['Pixel', 'Point', 'Percentage', 'Pixels per inch'],
                correctOption: 'Pixel'
            },
            {
                text: 'Which CSS property controls the text color?',
                options: ['text-color', 'color', 'font-color', 'text-fill'],
                correctOption: 'color'
            },
            {
                text: 'What is the correct syntax for linking an external CSS file?',
                options: ['<link rel="stylesheet" href="style.css">', '<css href="style.css">', '<style src="style.css">', '<link src="style.css">'],
                correctOption: '<link rel="stylesheet" href="style.css">'
            }
        ]
    },
    {
        id: 2,
        title: 'Backend Quiz',
        description: 'Test your Backend development knowledge',
        questions: [
            {
                text: 'What does REST stand for?',
                options: ['Representational State Transfer', 'Remote Electronic System Transfer', 'Rapid Extension System Technology', 'Resource Encapsulation Storage Transfer'],
                correctOption: 'Representational State Transfer'
            },
            {
                text: 'Which HTTP method is used to retrieve data?',
                options: ['POST', 'GET', 'PUT', 'DELETE'],
                correctOption: 'GET'
            },
            {
                text: 'What is the purpose of middleware?',
                options: ['To handle requests and responses', 'To store data', 'To create databases', 'To design UI'],
                correctOption: 'To handle requests and responses'
            },
            {
                text: 'What is a RESTful API?',
                options: ['An API that uses REST principles', 'An API that uses GraphQL', 'An API that uses SOAP', 'An API that uses XML-RPC'],
                correctOption: 'An API that uses REST principles'
            },
            {
                text: 'Which HTTP status code indicates success?',
                options: ['200', '404', '500', '301'],
                correctOption: '200'
            },
            {
                text: 'What is the purpose of authentication in backend?',
                options: ['To verify user identity', 'To cache data', 'To compress files', 'To format responses'],
                correctOption: 'To verify user identity'
            },
            {
                text: 'Which database is most commonly used in backend?',
                options: ['MongoDB', 'MySQL', 'PostgreSQL', 'All of the above'],
                correctOption: 'All of the above'
            },
            {
                text: 'What is JWT used for?',
                options: ['To authenticate users', 'To store passwords', 'To compress data', 'To format JSON'],
                correctOption: 'To authenticate users'
            },
            {
                text: 'What does CRUD stand for?',
                options: ['Create, Read, Update, Delete', 'Code, Restart, Use, Debug', 'Connect, Route, Update, Data', 'Create, Route, Update, Delete'],
                correctOption: 'Create, Read, Update, Delete'
            },
            {
                text: 'What is the purpose of an API endpoint?',
                options: ['To provide access to application functionality', 'To store data', 'To design UI', 'To manage users'],
                correctOption: 'To provide access to application functionality'
            }
        ]
    },
    {
        id: 3,
        title: 'React Quiz',
        description: 'Test your React knowledge',
        questions: [
            {
                text: 'What is React?',
                options: ['A JavaScript library for building UIs', 'A programming language', 'A database', 'A server framework'],
                correctOption: 'A JavaScript library for building UIs'
            },
            {
                text: 'What are React components?',
                options: ['Reusable pieces of UI', 'Database schemas', 'Server endpoints', 'CSS files'],
                correctOption: 'Reusable pieces of UI'
            },
            {
                text: 'What is JSX?',
                options: ['Syntax extension for JavaScript', 'A database language', 'A server framework', 'A CSS preprocessor'],
                correctOption: 'Syntax extension for JavaScript'
            },
            {
                text: 'What is the purpose of useState hook?',
                options: ['To manage component state', 'To fetch data', 'To style components', 'To route pages'],
                correctOption: 'To manage component state'
            },
            {
                text: 'What is the purpose of useEffect hook?',
                options: ['To perform side effects', 'To manage state', 'To style components', 'To route pages'],
                correctOption: 'To perform side effects'
            },
            {
                text: 'What is a React Fragment?',
                options: ['A way to group elements without adding DOM nodes', 'A component that fetches data', 'A styling solution', 'A state management tool'],
                correctOption: 'A way to group elements without adding DOM nodes'
            },
            {
                text: 'What is the virtual DOM?',
                options: ['A lightweight representation of the actual DOM', 'A database', 'A server', 'A styling tool'],
                correctOption: 'A lightweight representation of the actual DOM'
            },
            {
                text: 'What are props?',
                options: ['Arguments passed to components', 'Database records', 'Server endpoints', 'CSS classes'],
                correctOption: 'Arguments passed to components'
            },
            {
                text: 'What is the purpose of keys in lists?',
                options: ['To identify which items have changed', 'To style elements', 'To fetch data', 'To route pages'],
                correctOption: 'To identify which items have changed'
            },
            {
                text: 'What is conditional rendering in React?',
                options: ['Rendering components based on conditions', 'Rendering all components', 'Rendering on servers', 'Rendering static content'],
                correctOption: 'Rendering components based on conditions'
            }
        ]
    },
    {
        id: 4,
        title: 'NextJS Quiz',
        description: 'Test your Next.JS knowledge',
        questions: [
            {
                text: 'What is Next.js?',
                options: ['A React framework for production', 'A state management library', 'A testing framework', 'A styling solution'],
                correctOption: 'A React framework for production'
            },
            {
                text: 'What is the purpose of the pages directory in Next.js?',
                options: ['File-based routing', 'Storing components', 'Storing styles', 'Storing images'],
                correctOption: 'File-based routing'
            },
            {
                text: 'What is SSR in Next.js?',
                options: ['Server-Side Rendering', 'Server-Side Routing', 'Static Site Rendering', 'Secure Socket Relay'],
                correctOption: 'Server-Side Rendering'
            },
            {
                text: 'What is Static Generation in Next.js?',
                options: ['Pre-rendering pages at build time', 'Rendering on each request', 'Rendering on the client', 'Rendering on the server'],
                correctOption: 'Pre-rendering pages at build time'
            },
            {
                text: 'What is the purpose of getStaticProps?',
                options: ['To fetch data at build time', 'To fetch data on each request', 'To fetch data on the client', 'To style components'],
                correctOption: 'To fetch data at build time'
            },
            {
                text: 'What is the purpose of getServerSideProps?',
                options: ['To fetch data on each request', 'To fetch data at build time', 'To fetch data on the client', 'To style components'],
                correctOption: 'To fetch data on each request'
            },
            {
                text: 'What is dynamic routing in Next.js?',
                options: ['Using square brackets for routes', 'Hardcoding all routes', 'Using regular expressions', 'Using URL parameters'],
                correctOption: 'Using square brackets for routes'
            },
            {
                text: 'What is API routes in Next.js?',
                options: ['Functions to handle API requests', 'Routes for pages', 'Components for forms', 'Styling solutions'],
                correctOption: 'Functions to handle API requests'
            },
            {
                text: 'What is incremental static regeneration (ISR)?',
                options: ['Revalidating static pages at runtime', 'Building all pages', 'Rendering on client', 'Rendering on server'],
                correctOption: 'Revalidating static pages at runtime'
            },
            {
                text: 'What is Image Optimization in Next.js?',
                options: ['Automatically optimizing images for web', 'Compressing CSS', 'Minimizing JavaScript', 'Optimizing databases'],
                correctOption: 'Automatically optimizing images for web'
            }
        ]
    },
    {
        id: 5,
        title: 'System Design Quiz',
        description: 'Test your System Design knowledge',
        questions: [
            {
                text: 'What is scalability?',
                options: ['Ability to handle increased load', 'System reliability', 'Data consistency', 'Network speed'],
                correctOption: 'Ability to handle increased load'
            },
            {
                text: 'What is vertical scaling?',
                options: ['Adding more power to existing machines', 'Adding more machines', 'Reducing database size', 'Optimizing code'],
                correctOption: 'Adding more power to existing machines'
            },
            {
                text: 'What is horizontal scaling?',
                options: ['Adding more machines', 'Adding more power to machines', 'Reducing database size', 'Optimizing code'],
                correctOption: 'Adding more machines'
            },
            {
                text: 'What is load balancing?',
                options: ['Distributing traffic across servers', 'Balancing databases', 'Compressing data', 'Caching content'],
                correctOption: 'Distributing traffic across servers'
            },
            {
                text: 'What is a microservice?',
                options: ['Small, independent service', 'Small database', 'Small function', 'Small server'],
                correctOption: 'Small, independent service'
            },
            {
                text: 'What is caching?',
                options: ['Storing frequently accessed data', 'Compressing data', 'Encrypting data', 'Backing up data'],
                correctOption: 'Storing frequently accessed data'
            },
            {
                text: 'What is a CDN?',
                options: ['Content Delivery Network', 'Central Database Network', 'Client Data Node', 'Content Distribution Node'],
                correctOption: 'Content Delivery Network'
            },
            {
                text: 'What is database replication?',
                options: ['Copying database to multiple servers', 'Copying database tables', 'Backing up database', 'Partitioning database'],
                correctOption: 'Copying database to multiple servers'
            },
            {
                text: 'What is sharding?',
                options: ['Partitioning data across multiple servers', 'Backing up data', 'Compressing data', 'Encrypting data'],
                correctOption: 'Partitioning data across multiple servers'
            },
            {
                text: 'What is availability in system design?',
                options: ['System uptime percentage', 'System speed', 'Data accuracy', 'System security'],
                correctOption: 'System uptime percentage'
            }
        ]
    },
    {
        id: 6,
        title: 'DBMS Quiz',
        description: 'Test your Database Management System knowledge',
        questions: [
            {
                text: 'What is DBMS?',
                options: ['Database Management System', 'Data Based Management Service', 'Data Base Management Software', 'Digital Base Management System'],
                correctOption: 'Database Management System'
            },
            {
                text: 'What is normalization?',
                options: ['Organizing data to reduce redundancy', 'Backing up data', 'Compressing data', 'Encrypting data'],
                correctOption: 'Organizing data to reduce redundancy'
            },
            {
                text: 'What is a primary key?',
                options: ['Unique identifier for a record', 'Encryption key', 'Access key', 'Database name'],
                correctOption: 'Unique identifier for a record'
            },
            {
                text: 'What is a foreign key?',
                options: ['Reference to primary key in another table', 'Encryption key', 'Access key', 'Database password'],
                correctOption: 'Reference to primary key in another table'
            },
            {
                text: 'What is ACID in database?',
                options: ['Atomicity, Consistency, Isolation, Durability', 'Access, Control, Index, Data', 'Administration, Control, Interface, Database', 'Authentication, Confidentiality, Integrity, Durability'],
                correctOption: 'Atomicity, Consistency, Isolation, Durability'
            },
            {
                text: 'What is a transaction?',
                options: ['A sequence of operations treated as a unit', 'A data transfer', 'A backup process', 'A query operation'],
                correctOption: 'A sequence of operations treated as a unit'
            },
            {
                text: 'What is indexing in databases?',
                options: ['Creating data structure for faster retrieval', 'Organizing tables', 'Backing up data', 'Compressing data'],
                correctOption: 'Creating data structure for faster retrieval'
            },
            {
                text: 'What is a join in SQL?',
                options: ['Combining rows from multiple tables', 'Combining columns', 'Combining databases', 'Combining rows within a table'],
                correctOption: 'Combining rows from multiple tables'
            },
            {
                text: 'What is SQL?',
                options: ['Structured Query Language', 'Standard Query Language', 'Stored Query Logic', 'Secure Query Language'],
                correctOption: 'Structured Query Language'
            },
            {
                text: 'What is a view in database?',
                options: ['Virtual table based on a query', 'Physical table', 'User interface', 'Database schema'],
                correctOption: 'Virtual table based on a query'
            }
        ]
    },
    {
        id: 7,
        title: 'Data Science Quiz',
        description: 'Test your Data Science knowledge',
        questions: [
            {
                text: 'What is Machine Learning?',
                options: ['System that learns from data without explicit programming', 'Manual data analysis', 'Data visualization', 'Statistical analysis'],
                correctOption: 'System that learns from data without explicit programming'
            },
            {
                text: 'What is supervised learning?',
                options: ['Learning with labeled data', 'Learning without labels', 'Unsupervised learning', 'Reinforcement learning'],
                correctOption: 'Learning with labeled data'
            },
            {
                text: 'What is unsupervised learning?',
                options: ['Learning without labeled data', 'Learning with labels', 'Supervised learning', 'Classification'],
                correctOption: 'Learning without labeled data'
            },
            {
                text: 'What is regression?',
                options: ['Predicting continuous values', 'Predicting categories', 'Clustering data', 'Reducing dimensions'],
                correctOption: 'Predicting continuous values'
            },
            {
                text: 'What is classification?',
                options: ['Predicting categories', 'Predicting continuous values', 'Grouping similar data', 'Reducing features'],
                correctOption: 'Predicting categories'
            },
            {
                text: 'What is clustering?',
                options: ['Grouping similar data points', 'Predicting values', 'Classifying data', 'Extracting features'],
                correctOption: 'Grouping similar data points'
            },
            {
                text: 'What is overfitting?',
                options: ['Model learning noise in training data', 'Model not learning well', 'Model fitting perfectly', 'Model simplifying too much'],
                correctOption: 'Model learning noise in training data'
            },
            {
                text: 'What is underfitting?',
                options: ['Model too simple to learn patterns', 'Model too complex', 'Model overfitting', 'Model learning well'],
                correctOption: 'Model too simple to learn patterns'
            },
            {
                text: 'What is cross-validation?',
                options: ['Evaluating model on different data subsets', 'Validating data format', 'Checking data quality', 'Testing assumptions'],
                correctOption: 'Evaluating model on different data subsets'
            },
            {
                text: 'What is feature engineering?',
                options: ['Creating new features from existing data', 'Removing features', 'Selecting features', 'Encoding features'],
                correctOption: 'Creating new features from existing data'
            }
        ]
    },
    {
        id: 8,
        title: 'Data Analytics Quiz',
        description: 'Test your Data Analytics knowledge',
        questions: [
            {
                text: 'What is data analytics?',
                options: ['Extracting insights from data', 'Collecting data', 'Storing data', 'Visualizing data'],
                correctOption: 'Extracting insights from data'
            },
            {
                text: 'What is descriptive analytics?',
                options: ['Describing what happened in the past', 'Predicting future', 'Optimizing decisions', 'Identifying patterns'],
                correctOption: 'Describing what happened in the past'
            },
            {
                text: 'What is predictive analytics?',
                options: ['Forecasting future events', 'Analyzing past events', 'Describing data', 'Prescribing actions'],
                correctOption: 'Forecasting future events'
            },
            {
                text: 'What is prescriptive analytics?',
                options: ['Recommending actions to achieve goals', 'Predicting outcomes', 'Describing data', 'Analyzing past'],
                correctOption: 'Recommending actions to achieve goals'
            },
            {
                text: 'What is data visualization?',
                options: ['Presenting data graphically', 'Collecting data', 'Storing data', 'Analyzing data'],
                correctOption: 'Presenting data graphically'
            },
            {
                text: 'What is KPI?',
                options: ['Key Performance Indicator', 'Key Product Index', 'Key Process Indicator', 'Key Parameter Indicator'],
                correctOption: 'Key Performance Indicator'
            },
            {
                text: 'What is a metric in analytics?',
                options: ['Quantifiable measure of performance', 'Data visualization', 'Data collection', 'Data analysis method'],
                correctOption: 'Quantifiable measure of performance'
            },
            {
                text: 'What is cohort analysis?',
                options: ['Analyzing groups with shared characteristics', 'Analyzing individual users', 'Analyzing products', 'Analyzing markets'],
                correctOption: 'Analyzing groups with shared characteristics'
            },
            {
                text: 'What is funnel analysis?',
                options: ['Analyzing step-by-step user progression', 'Analyzing sales pipeline', 'Analyzing user demographics', 'Analyzing geographic data'],
                correctOption: 'Analyzing step-by-step user progression'
            },
            {
                text: 'What is A/B testing?',
                options: ['Comparing two versions to determine better', 'Testing quality', 'Testing security', 'Testing performance'],
                correctOption: 'Comparing two versions to determine better'
            }
        ]
    },
    {
        id: 9,
        title: 'OS Quiz',
        description: 'Test your Operating System knowledge',
        questions: [
            {
                text: 'What is an Operating System?',
                options: ['Software that manages hardware and software resources', 'A hardware device', 'A programming language', 'A network protocol'],
                correctOption: 'Software that manages hardware and software resources'
            },
            {
                text: 'What is a process in OS?',
                options: ['A program in execution', 'A file', 'A network connection', 'A database record'],
                correctOption: 'A program in execution'
            },
            {
                text: 'What is a thread?',
                options: ['Smallest unit of processing in a process', 'A network connection', 'A file type', 'A memory location'],
                correctOption: 'Smallest unit of processing in a process'
            },
            {
                text: 'What is CPU scheduling?',
                options: ['Selecting which process to execute next', 'Managing memory', 'Creating files', 'Networking protocols'],
                correctOption: 'Selecting which process to execute next'
            },
            {
                text: 'What is a deadlock?',
                options: ['When processes are blocked waiting for resources held by others', 'A type of virus', 'A network failure', 'A database error'],
                correctOption: 'When processes are blocked waiting for resources held by others'
            },
            {
                text: 'What is virtual memory?',
                options: ['Memory management technique using disk space as RAM', 'Memory in cloud', 'Temporary memory', 'Cache memory'],
                correctOption: 'Memory management technique using disk space as RAM'
            },
            {
                text: 'What is paging in OS?',
                options: ['Dividing memory into fixed-size blocks', 'Web page creation', 'File management', 'Process scheduling'],
                correctOption: 'Dividing memory into fixed-size blocks'
            },
            {
                text: 'What is semaphore?',
                options: ['Synchronization primitive for controlling access to resources', 'A type of signal', 'A network protocol', 'A file system'],
                correctOption: 'Synchronization primitive for controlling access to resources'
            },
            {
                text: 'What is context switching?',
                options: ['Saving and loading process state to switch between processes', 'Changing network connections', 'Switching applications', 'Changing display settings'],
                correctOption: 'Saving and loading process state to switch between processes'
            },
            {
                text: 'What is mutual exclusion?',
                options: ['Only one process can access shared resource at a time', 'Multiple processes accessing shared resource', 'Process termination', 'Memory allocation'],
                correctOption: 'Only one process can access shared resource at a time'
            }
        ]
    }
];

async function seedQuizzes() {
    try {
        // Check if quizzes already exist
        const existingCount = await Quiz.countDocuments();
        if (existingCount > 0) {
            console.log(`Quizzes already seeded. Found ${existingCount} quizzes.`);
            return;
        }

        // Insert all quizzes
        await Quiz.insertMany(quizzesData);
        console.log(`✅ Successfully seeded ${quizzesData.length} quizzes with questions`);
    } catch (error) {
        console.error('❌ Error seeding quizzes:', error.message);
    }
}

module.exports = seedQuizzes;
