export const projects = [
  {
    title: 'AquaLab', type: 'Water quality monitoring', cover: 'lake',
    summary: 'Plan a survey route and see water readings and floating waste detections on the same map.',
    detail: 'For my final-year project, I’m building a survey boat and its monitoring dashboard. Draw a boundary and the planner generates parallel passes and sampling points. The simulator lets me test the route, pause a survey and review readings before field trials.',
    technical: 'The dashboard pairs GPS locations with temperature, pH, turbidity and dissolved solids. YOLO11 processes camera images, and Aqua AI answers questions about the selected survey.',
    tags: ['React', 'FastAPI', 'YOLO11', 'Firebase', 'Leaflet', 'ONNX', 'Gemini'],
    categories: ['AI & ML', 'Web'], repo: 'AQUALAB', demo: 'https://aqualab-jishnu.onrender.com/'
  },
  {
    title: 'Folio', type: 'Document intelligence', cover: 'docs',
    summary: 'Share a private collection of documents through a chat link and let clients ask questions about those files.',
    detail: 'A workspace owner uploads documents, checks the indexed passages and selects which files a client can access. Separate chat histories let clients pick up a conversation later.',
    technical: 'The retrieval pipeline combines keyword and vector search, merges the rankings and reranks passages before generating an answer. I built tools for checking extraction quality and reindexing individual files.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'RAG', 'BM25', 'Sentence Transformers'],
    categories: ['AI & ML', 'Web'], repo: 'Retrieval-Augmmented-Generation'
  },
  {
    title: 'TrackTheEvent', type: 'Event management', cover: 'ticket',
    summary: 'Run a private event from the first invitation to seat reservations, check-in and attendance certificates.',
    detail: 'Organizers share registration links with invited guests. Guests can pick adjacent seats, reserve them and keep their passes in one place. Staff verify attendance before issuing certificates.',
    technical: 'React renders the interactive venue layout. Supabase handles authentication, reservations and live updates. Checkout is simulated and never charges attendees.',
    tags: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'TanStack Query', 'Cloudflare Pages'],
    categories: ['Web'], repo: 'TrackTheEvent', demo: 'https://tracktheevent.pages.dev/'
  },
  {
    title: 'BuildXInfo', type: 'Construction cost estimator', image: 'construction', cover: 'house',
    summary: 'Estimate construction costs, compare room and material choices and export a detailed PDF report.',
    detail: 'The Construction Cost Estimator brings cost prediction and project tracking into one workflow. Owners can review individual estimates while administrators track assignments, project status and analytics.',
    technical: 'I trained a deep neural network in PyTorch and used FastAPI to serve predictions. The Flutter app stores project data in Firebase and builds a cost breakdown for each report.',
    tags: ['Flutter', 'FastAPI', 'PyTorch', 'Firebase', 'DNN', 'Dart'],
    categories: ['Mobile', 'AI & ML', 'Web'], repo: 'BuildXinfo', demo: 'https://build-xinfo.vercel.app/'
  },
  {
    title: 'Letmego', type: 'Parking assistance', image: 'letmego',
    summary: 'Report a blocked parking space directly to the vehicle owner from a cross-platform mobile app.',
    detail: 'Letmego was my main project during my software engineering internship at Richinnovations. Its reporting flow helps drivers reach the owner of a vehicle blocking their way.',
    technical: 'I worked with the team on Flutter features, usability and app performance. The product website is public. The source code belongs to the internship project.',
    tags: ['Flutter', 'Dart', 'Cross-platform'], categories: ['Mobile'], demo: 'https://www.letmegoo.com/', demoLabel: 'Website'
  },
  {
    title: 'ChatX', type: 'Real-time messaging', image: 'chat',
    summary: 'Sign in and exchange instant messages through a responsive chat interface.',
    detail: 'ChatX focuses on the essentials of a messaging app. Users authenticate, open a conversation and see incoming messages without refreshing the page.',
    technical: 'The project covers Firebase authentication and real-time communication. The linked GitHub repository contains the Flutter app.',
    tags: ['Flutter', 'Firebase', 'Dart', 'React', 'WebSockets'], categories: ['Mobile', 'Web'],
    repo: 'ChatX', demo: 'https://chatx-1.vercel.app/'
  },
  {
    title: 'Stock Management System', type: 'Inventory & billing', image: 'stock',
    summary: 'Track stock levels, prepare bills and see which items may need reordering.',
    detail: 'A single inventory workspace keeps item counts, QR billing and downloadable reports together. Reorder estimates help identify when supplies might run low.',
    technical: 'The React interface reads and writes inventory data in Firebase. The web app runs on Vercel.',
    tags: ['React', 'Firebase', 'Vercel'], categories: ['Web'],
    repo: 'Inventory-management', demo: 'https://inventory-management-delta-lac.vercel.app/'
  },
  {
    title: 'Floating Waste API', type: 'Computer vision', cover: 'vision',
    summary: 'Identify nine categories of floating debris in a photo and return an annotated image.',
    detail: 'I built a standalone service for testing the detector independently of the boat. Upload an image to inspect the labels, confidence scores and bounding boxes.',
    technical: 'YOLO11n runs on the CPU behind FastAPI. The service supports structured results and annotated JPEGs, with interactive examples in Swagger UI.',
    tags: ['YOLO11n', 'FastAPI', 'Python', 'Ultralytics'], categories: ['AI & ML'],
    repo: 'YOLO11', demo: 'https://yolo11-zwvx.onrender.com/docs', demoLabel: 'API docs'
  },
  {
    title: 'SafeZone', type: 'Crime analytics', cover: 'map',
    summary: 'Explore reported crime patterns with a map and charts.',
    detail: 'SafeZone brings geographic and statistical views together so a reader can compare locations and examine the distribution of reported incidents.',
    technical: 'The project uses Node.js, Leaflet for mapping and Chart.js for the visual breakdowns.',
    tags: ['Node.js', 'Leaflet', 'Chart.js'], categories: ['Web']
  },
  {
    title: 'Timetable Generator', type: 'Academic scheduling', cover: 'calendar',
    summary: 'Turn course data and scheduling constraints into a weekly timetable.',
    detail: 'I explored timetable generation in a terminal project and a web app. The web version accepts CSV input and uses scheduling constraints to assign time slots.',
    technical: 'React presents the timetable and Firebase stores data. The linked repository is the terminal version of the scheduling algorithm.',
    tags: ['React', 'Firebase', 'CSV'], categories: ['Web'], repo: 'TIMETABLE_ALGO_-terminal-based-', repoLabel: 'CLI code'
  },
  {
    title: 'Product Intelligence', type: 'Visual search', cover: 'search',
    summary: 'Search a product catalog with an image and find visually similar items.',
    detail: 'A bootcamp project exploring product recommendations, duplicate detection and reverse image search in a Kaggle notebook.',
    technical: 'CLIP turns product images into embeddings. Comparing vectors helps identify related items and similar catalog entries.',
    tags: ['Python', 'CLIP', 'Kaggle'], categories: ['AI & ML'], repo: 'AI-Product-Intelligence-System'
  },
  {
    title: 'Bible App', type: 'Mobile reading', cover: 'book',
    summary: 'A cross-platform reading app built with Flutter and Firebase.',
    detail: 'I developed and published this app as part of my mobile work. I focused on making the reading interface clear and responsive across screen sizes.',
    technical: 'I used Flutter and Dart for the interface and integrated Firebase into the app.',
    tags: ['Flutter', 'Dart', 'Firebase'], categories: ['Mobile']
  }
];
