// Redacted archive of the Team Green COMP 490 project document. Native tables and text are preserved as structured data.
window.RESELLIO_PROJECT_DOC = {
  "tabs": [
    {
      "id": "project-deliverables",
      "title": "Project Deliverables",
      "group": "Project management",
      "date": "Fall 2026",
      "summary": "Original checklist for class reports, presentations, project tools, and early prototype work.",
      "blocks": [
        {
          "kind": "heading",
          "text": "Project records",
          "level": 3
        },
        {
          "kind": "list",
          "items": [
            "Weekly status presentations",
            "Presentation 1 and Presentation 2",
            "Jira backlog and sprint board",
            "Miro mind mapping board",
            "GitHub source repository"
          ],
          "ordered": false
        },
        {
          "kind": "heading",
          "text": "Early development checklist",
          "level": 3
        },
        {
          "kind": "list",
          "items": [
            "Select an initial set of product examples.",
            "Choose the technology stack.",
            "Build an initial proof of concept for item recognition."
          ],
          "ordered": false
        },
        {
          "kind": "paragraph",
          "text": "The original checklist set November 13, 2026 as a target for a basic proof of concept."
        }
      ]
    },
    {
      "id": "potential-vision",
      "title": "Potential Vision",
      "group": "Product and delivery",
      "date": "October 20, 2026",
      "summary": "Proposed architecture and implementation notes. Sample items, prices, results, and code illustrate the design.",
      "blocks": [
        {
          "kind": "heading",
          "text": "1. Development Objective",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Team Green is now at the point where the project should transition from planning into prototyping and implementation. The immediate goal is not to build a polished final product. The goal is to prove that the complete core workflow can function end-to-end."
        },
        {
          "kind": "heading",
          "text": "Core technical pipeline",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Photo → Identify Item → Structure Product Data → Find Comparable Data → Recommend Price → Generate Listing → Review Result"
        },
        {
          "kind": "paragraph",
          "text": "This pipeline is the technical spine of the project. Once it works, each component can be improved independently without changing the overall product concept."
        },
        {
          "kind": "heading",
          "text": "2. What Team Green Is Actually Building",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The product should be viewed as several connected software components rather than a single monolithic application. These components can initially live inside one codebase while still being designed as separate logical responsibilities."
        },
        {
          "kind": "table",
          "rows": [
            [
              "Component",
              "Purpose"
            ],
            [
              "Seller Web Application",
              "Main interface where users upload photos and review generated listings."
            ],
            [
              "Computer Vision / AI Service",
              "Identifies the photographed product and extracts useful product attributes."
            ],
            [
              "Product Normalization Service",
              "Converts inconsistent AI output into a predictable structured format."
            ],
            [
              "Market Research Service",
              "Searches supported data sources for comparable products."
            ],
            [
              "Pricing Engine",
              "Calculates a suggested selling price or price range."
            ],
            [
              "Listing Generation Service",
              "Generates title, description, specifications, category, and other listing content."
            ],
            [
              "User / Account Service",
              "Handles authentication, profiles, and ownership of listings."
            ],
            [
              "Listing Database",
              "Stores drafts, product information, pricing results, listing status, and history."
            ],
            [
              "Image Storage",
              "Stores uploaded product photographs."
            ],
            [
              "Marketplace Integration Layer",
              "Exports or eventually publishes listings to supported marketplaces."
            ],
            [
              "Monitoring / Cost Controls",
              "Tracks API usage, errors, latency, quotas, and spending."
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "Important design principle: Do not begin by splitting everything into microservices. Keep the first implementation simple, but maintain clear boundaries between responsibilities."
        },
        {
          "kind": "heading",
          "text": "3. Recommended Initial Architecture",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "USER\n   │\n   ▼\n Web App (Next.js / React)\n   │ HTTPS\n   ▼\n Backend API (FastAPI)\n   │\n   ├── AI / Vision API\n   ├── PostgreSQL\n   └── Image Storage\n         │\n         ▼\n  Product Identification\n         │\n         ▼\n  Structured Product Data\n         │\n         ▼\n  Comparable Search\n         │\n         ▼\n  Pricing Engine\n         │\n         ▼\n  Listing Generation\n         │\n         ▼\n  Review / Edit Screen\n         │\n         ▼\n  Export / Marketplace API"
        },
        {
          "kind": "paragraph",
          "text": "This architecture is complex enough to demonstrate system design, but simple enough for a four-person student team to build and debug. If a subsystem later becomes too large, it can be separated into its own service."
        },
        {
          "kind": "heading",
          "text": "4. Recommended Technology Stack",
          "level": 3
        },
        {
          "kind": "table",
          "rows": [
            [
              "Layer",
              "Recommended Technology"
            ],
            [
              "Frontend",
              "Next.js / React + TypeScript"
            ],
            [
              "Backend",
              "Python + FastAPI"
            ],
            [
              "AI / Computer Vision",
              "Vision-capable multimodal API initially"
            ],
            [
              "Database",
              "PostgreSQL"
            ],
            [
              "ORM",
              "SQLAlchemy"
            ],
            [
              "Image Storage",
              "S3-compatible storage, Supabase Storage, or equivalent"
            ],
            [
              "Authentication",
              "Supabase Auth, Auth0, Clerk, or equivalent"
            ],
            [
              "API Format",
              "REST + JSON initially"
            ],
            [
              "Version Control",
              "GitHub"
            ],
            [
              "Project Management",
              "Jira"
            ],
            [
              "Containers",
              "Docker"
            ],
            [
              "CI/CD",
              "GitHub Actions"
            ],
            [
              "API Testing",
              "Postman or Bruno"
            ],
            [
              "Backend Testing",
              "pytest"
            ],
            [
              "Frontend Testing",
              "Vitest / Playwright"
            ],
            [
              "Monitoring",
              "Application logs plus API usage and cost monitoring"
            ]
          ]
        },
        {
          "kind": "heading",
          "text": "4.1 Why Python + FastAPI for the Backend",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "The project is AI-heavy, so Python provides the strongest practical ecosystem for image processing, AI APIs, data manipulation, OpenCV, PyTorch, and future machine-learning experimentation. FastAPI also makes it straightforward to expose clean REST endpoints for the frontend."
        },
        {
          "kind": "paragraph",
          "text": "POST /api/items/analyze\n POST /api/items/{id}/comparables\n POST /api/items/{id}/price\n POST /api/items/{id}/generate-listing\n GET  /api/listings/{id}\n PUT  /api/listings/{id}"
        },
        {
          "kind": "heading",
          "text": "4.2 Why Next.js / React + TypeScript for the Frontend",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "The frontend will need image upload, multi-step workflows, result review, editing, account pages, and eventually dashboard functionality. React with TypeScript is a strong fit for this interaction-heavy UI."
        },
        {
          "kind": "paragraph",
          "text": "Login\n   ↓\n Dashboard\n   ↓\n New Item\n   ↓\n Camera / Image Upload\n   ↓\n Analyzing...\n   ↓\n Product Identification\n   ↓\n Pricing Results\n   ↓\n Generated Listing\n   ↓\n Review / Edit\n   ↓\n Export / Publish"
        },
        {
          "kind": "paragraph",
          "text": "Prototype rule: Do not spend the first sprint building navigation bars, settings pages, profile screens, or visual polish. Prove the hard technical workflow first."
        },
        {
          "kind": "heading",
          "text": "5. Computer Vision Strategy",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The first version should not begin with training a custom computer-vision model. That could consume a large portion of the semester before the team knows whether the overall product workflow is viable."
        },
        {
          "kind": "paragraph",
          "text": "Recommended starting point: use a multimodal AI service that accepts one or more images and returns structured product information."
        },
        {
          "kind": "paragraph",
          "text": "Input:\n - Product image(s)\n - Prompt requesting structured identification\n\n Requested fields:\n - category\n - brand\n - model\n - color\n - condition\n - product_type\n - identifying_features\n - confidence\n - search_terms"
        },
        {
          "kind": "paragraph",
          "text": "Example structured response:\n\n {\n   \"category\": \"Electronics\",\n   \"product_type\": \"Wireless Headphones\",\n   \"brand\": \"Sony\",\n   \"model\": \"WH-1000XM5\",\n   \"color\": \"Black\",\n   \"condition\": \"Used\",\n   \"confidence\": 0.91,\n   \"search_terms\": [\n   \"Sony WH-1000XM5 Black\",\n   \"Sony XM5 wireless headphones\"\n   ]\n }"
        },
        {
          "kind": "paragraph",
          "text": "Later, Team Green can compare a general multimodal AI approach against traditional or custom computer vision and potentially move toward a hybrid architecture."
        },
        {
          "kind": "paragraph",
          "text": "Image\n   ↓\n Object Detection\n   ↓\n OCR / Logo Detection\n   ↓\n Multimodal AI\n   ↓\n External Product Search\n   ↓\n Identity Confidence"
        },
        {
          "kind": "heading",
          "text": "6. Multiple-Image Product Analysis",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The system should eventually treat multiple photographs as one item rather than analyzing each image independently. Different views can reveal different identifying information."
        },
        {
          "kind": "list",
          "items": [
            "Front image: overall product appearance.",
            "Back image: ports, markings, or features.",
            "Label image: exact model or serial information.",
            "Condition image: scratches, wear, missing pieces, or damage."
          ],
          "ordered": false
        },
        {
          "kind": "paragraph",
          "text": "Item #1042\n ├── front.jpg\n ├── back.jpg\n ├── label.jpg\n └── damage.jpg"
        },
        {
          "kind": "paragraph",
          "text": "Combining these images lets the system reason across views, improving exact model identification and condition assessment."
        },
        {
          "kind": "heading",
          "text": "7. Standardized Product Data Schema",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Team Green should define a structured product schema early. The downstream systems should not consume free-form AI text. Every identification result should be converted into a predictable object."
        },
        {
          "kind": "paragraph",
          "text": "{\n   \"item_id\": \"12345\",\n   \"category\": \"Electronics\",\n   \"subcategory\": \"Headphones\",\n   \"brand\": \"Sony\",\n   \"model\": \"WH-1000XM5\",\n   \"color\": \"Black\",\n   \"condition\": \"Good\",\n   \"condition_notes\": \"Minor cosmetic scratches\",\n   \"identifiers\": {\n   \"upc\": null,\n   \"serial_number\": null\n   },\n   \"attributes\": {\n   \"wireless\": true,\n   \"noise_canceling\": true\n   },\n   \"confidence\": 0.91\n }"
        },
        {
          "kind": "paragraph",
          "text": "Computer Vision\n      ↓\n STANDARD PRODUCT OBJECT\n      ↓\n  ┌─────┼─────────────┐\n  ↓     ↓           ↓\n Price  Listing   Database"
        },
        {
          "kind": "heading",
          "text": "8. Confidence and Human Review",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The system should never present uncertain AI output as guaranteed fact. Product confidence and user correction should be built into the workflow."
        },
        {
          "kind": "paragraph",
          "text": "AI IDENTIFICATION\n\n Sony WH-1000XM5\n Black\n Wireless Headphones\n\n Confidence: 91%\n\n [ Correct ]\n [ Confirm ]"
        },
        {
          "kind": "paragraph",
          "text": "This feature directly reduces the risk of misrepresenting a product and gives the seller final control before pricing or listing generation proceeds."
        },
        {
          "kind": "heading",
          "text": "9. Comparable-Market Research",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Once an item is identified, the backend should generate search terms from the structured product data and query an available marketplace or pricing data source."
        },
        {
          "kind": "paragraph",
          "text": "Search terms:\n Sony WH-1000XM5 black used\n\n Comparable results:\n $199\n $229\n $209\n $249\n $189"
        },
        {
          "kind": "paragraph",
          "text": "The system should preserve and show the comparable data rather than hiding the evidence behind a single AI-generated number."
        },
        {
          "kind": "paragraph",
          "text": "Comparable Range: 249\n Median: $209\n Recommended Listing Price: $219"
        },
        {
          "kind": "heading",
          "text": "10. Pricing Engine",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The pricing recommendation should be based on market data and deterministic logic rather than asking a generative model to simply guess a price."
        },
        {
          "kind": "paragraph",
          "text": "Collect Comparables\n       ↓\n Remove obvious mismatches\n       ↓\n Remove extreme outliers\n       ↓\n Calculate median\n       ↓\n Adjust for condition\n       ↓\n Generate price range\n       ↓\n Recommended listing price"
        },
        {
          "kind": "paragraph",
          "text": "Example:\n Comparable median:     $210\n\n Condition adjustment:\n Excellent              +5%\n Good                    0%\n Fair                   -15%\n Poor                   -30%\n\n Recommended price:     $210\n Recommended range:     225"
        },
        {
          "kind": "paragraph",
          "text": "Future pricing improvements may consider:"
        },
        {
          "kind": "list",
          "items": [
            "Product condition",
            "Product age",
            "Active listing prices",
            "Historical selling prices when available",
            "Number of competing listings",
            "Brand and category",
            "Seasonality",
            "Product popularity"
          ],
          "ordered": false
        },
        {
          "kind": "heading",
          "text": "11. Listing Generation",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "After product identification and pricing, the system can generate a marketplace-ready listing from structured data."
        },
        {
          "kind": "paragraph",
          "text": "Input:\n Brand: Sony\n Model: WH-1000XM5\n Category: Headphones\n Color: Black\n Condition: Good\n Condition Notes: Light scratches\n Recommended Price: $219"
        },
        {
          "kind": "paragraph",
          "text": "Output:\n TITLE:\n Sony WH-1000XM5 Wireless Noise Canceling Headphones - Black\n\n PRICE:\n $219\n\n CONDITION:\n Used - Good\n\n DESCRIPTION:\n Sony WH-1000XM5 wireless noise-canceling headphones in good\n used condition. Fully functional with minor cosmetic wear..."
        },
        {
          "kind": "paragraph",
          "text": "The generator can eventually also create:"
        },
        {
          "kind": "list",
          "items": [
            "Marketplace category",
            "Keywords / tags",
            "Bullet specifications",
            "Condition description",
            "Shipping description",
            "Short and long descriptions"
          ],
          "ordered": false
        },
        {
          "kind": "heading",
          "text": "12. Listing Review and Editing",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The user must be able to inspect and edit every important field before export or publication. This is both a usability feature and a risk-control mechanism."
        },
        {
          "kind": "paragraph",
          "text": "Photos\n\n Product:\n Sony WH-1000XM5\n\n Confidence:\n 91%\n\n Condition:\n Good\n\n Recommended Price:\n $219\n\n Title:\n [ editable ]\n\n Description:\n [ editable ]\n\n Category:\n [ editable ]\n\n Price:\n [ editable ]\n\n [ Cancel ]   [ Save Draft ]   [ Export ]   [ Publish ]"
        },
        {
          "kind": "heading",
          "text": "13. Marketplace Integration Strategy",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Direct marketplace publishing should be treated as a later-stage integration, not as the first prototype goal. Marketplace APIs may introduce OAuth, rate limits, approval requirements, category schemas, shipping fields, and marketplace-specific listing rules."
        },
        {
          "kind": "paragraph",
          "text": "The internal system should therefore create one standardized listing format first. Marketplace-specific adapters can translate that format later."
        },
        {
          "kind": "paragraph",
          "text": "STANDARD LISTING\n      │\n      ├── Marketplace Adapter A\n      ├── Marketplace Adapter B\n      └── Generic Export"
        },
        {
          "kind": "heading",
          "text": "14. Account System",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Authentication and user accounts will eventually be necessary for saved listings, drafts, connected marketplaces, and user preferences. However, account functionality should not block the first technical proof of concept."
        },
        {
          "kind": "paragraph",
          "text": "User\n ├── Email\n ├── Preferences\n ├── Listings\n ├── Drafts\n ├── Connected Marketplaces\n └── Usage"
        },
        {
          "kind": "heading",
          "text": "15. Database Design",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The team should begin thinking about database structure early, even if only a small portion is implemented during the first prototype."
        },
        {
          "kind": "paragraph",
          "text": "Users\n Items\n Images\n ProductIdentifications\n Comparables\n PriceEstimates\n Listings\n MarketplaceConnections\n ListingPublications"
        },
        {
          "kind": "paragraph",
          "text": "User\n  │\n  └── Items\n     │\n     ├── Images\n     ├── ProductIdentification\n     ├── Comparables\n     └── Listing\n          │\n          └── Publications"
        },
        {
          "kind": "heading",
          "text": "16. GitHub Repository Structure",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "A single monorepo is recommended initially. It is easier for a four-person team to manage and still allows the frontend, backend, documentation, and automation to remain clearly separated."
        },
        {
          "kind": "paragraph",
          "text": "team-green-selling-pipeline/\n\n ├── frontend/\n │   ├── src/\n │   ├── components/\n │   └── tests/\n │\n ├── backend/\n │   ├── app/\n │   ├── api/\n │   ├── models/\n │   ├── services/\n │   ├── schemas/\n │   └── tests/\n │\n ├── docs/\n │   ├── architecture/\n │   ├── api/\n │   └── diagrams/\n │\n ├── scripts/\n │\n ├── .github/\n │   └── workflows/\n │\n ├── docker-compose.yml\n ├── README.md\n └── .gitignore"
        },
        {
          "kind": "heading",
          "text": "17. Git Workflow",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Team members should not push unreviewed development directly to the main branch."
        },
        {
          "kind": "paragraph",
          "text": "main\n  │\n  └── develop\n     │\n     ├── feature/camera-upload\n     ├── feature/product-analysis\n     ├── feature/pricing\n     └── feature/listing-generator"
        },
        {
          "kind": "paragraph",
          "text": "Feature branch\n     ↓\n Pull request\n     ↓\n Code review\n     ↓\n Automated tests\n     ↓\n Merge"
        },
        {
          "kind": "heading",
          "text": "18. API Keys and Secrets",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "API keys, database credentials, and marketplace secrets must never be committed to GitHub."
        },
        {
          "kind": "paragraph",
          "text": "The .env file should be ignored by Git, while GitHub Actions should use repository secrets for automated builds and deployments."
        },
        {
          "kind": "heading",
          "text": "19. Preventing Runaway API Costs",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Because Team Green has already identified unexpected API charges as a project risk, cost controls should be implemented from the first prototype."
        },
        {
          "kind": "list",
          "items": [
            "Configure API spending limits.",
            "Enable usage alerts.",
            "Set request quotas and rate limits.",
            "Use a separate test project or development account when possible.",
            "Log request counts and failures.",
            "Limit images per request.",
            "Compress or resize images before sending them when appropriate.",
            "Cache repeated analysis results."
          ],
          "ordered": false
        },
        {
          "kind": "paragraph",
          "text": "Image Hash\n   ↓\n Already analyzed?\n   │\n  YES ──→ Use cached result\n   │\n  NO\n   ↓\n Call API"
        },
        {
          "kind": "heading",
          "text": "20. Prototype Roadmap",
          "level": 3
        },
        {
          "kind": "heading",
          "text": "Prototype 1: Single-Image Recognition",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "Goal: prove the complete frontend-to-backend-to-AI communication path."
        },
        {
          "kind": "paragraph",
          "text": "[ Upload Image ]\n      ↓\n [ Analyze ]\n      ↓\n Sony WH-1000XM5\n Wireless Headphones\n Black\n Confidence: 91%"
        },
        {
          "kind": "heading",
          "text": "Prototype 2: Multi-Image Recognition",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "Goal: prove the computer-vision pipeline using several views of one product."
        },
        {
          "kind": "paragraph",
          "text": "[ Front ]\n [ Back ]\n [ Label ]\n      ↓\n ANALYZE ITEM\n      ↓\n Brand: Sony\n Model: WH-1000XM5\n Condition: Good"
        },
        {
          "kind": "heading",
          "text": "Prototype 3: Comparable Search and Pricing",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "Goal: add external market information and an explainable price recommendation."
        },
        {
          "kind": "paragraph",
          "text": "Detected:\n Sony WH-1000XM5\n\n Comparable Listings:\n $199\n $209\n $229\n $239\n\n Recommended:\n $219"
        },
        {
          "kind": "heading",
          "text": "Prototype 4: End-to-End Listing Generation",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "Goal: prove the core Team Green product from photo to generated listing."
        },
        {
          "kind": "paragraph",
          "text": "PHOTO\n   ↓\n IDENTIFY\n   ↓\n PRICE\n   ↓\n GENERATE\n   ↓\n\n Sony WH-1000XM5 Wireless Headphones\n $219\n\n [ Generated Description ]\n\n [ Edit ]\n [ Save ]"
        },
        {
          "kind": "heading",
          "text": "21. COMP 490 vs. COMP 491 Scope",
          "level": 3
        },
        {
          "kind": "table",
          "rows": [
            [
              "COMP 490 — Prove the Core",
              "COMP 491 — Productize the System"
            ],
            [
              "Image upload and analysis",
              "Polished frontend"
            ],
            [
              "Structured recognition data",
              "Accounts and user profiles"
            ],
            [
              "Comparable search proof of concept",
              "Improved recognition accuracy"
            ],
            [
              "Basic pricing engine",
              "Improved pricing engine"
            ],
            [
              "Generated listing",
              "Marketplace integrations"
            ],
            [
              "Architecture and database design",
              "Bulk scanning"
            ],
            [
              "GitHub/Jira setup",
              "Listing history"
            ],
            [
              "Risk register and RACI",
              "Cloud deployment"
            ],
            [
              "Basic testing",
              "Security hardening"
            ],
            [
              "Deployment proof of concept",
              "Automated testing, monitoring, analytics"
            ]
          ]
        },
        {
          "kind": "heading",
          "text": "22. Team Workstreams",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The first technical work can be divided into four major workstreams. These can align with the RACI matrix, while Jira controls the exact stories and tasks assigned during each sprint."
        },
        {
          "kind": "table",
          "rows": [
            [
              "Workstream",
              "Primary Work"
            ],
            [
              "Frontend",
              "React/Next.js, image upload, review/edit user interface."
            ],
            [
              "Backend",
              "FastAPI, endpoints, database, service integration."
            ],
            [
              "AI / Vision",
              "Image analysis, prompting, product extraction, confidence handling."
            ],
            [
              "Data / Integration",
              "Comparable search, pricing engine, marketplace/API research."
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "Team members should still cross-train and contribute outside their primary area so the project does not develop single points of failure."
        },
        {
          "kind": "heading",
          "text": "23. First Development Sprint",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Sprint goal: A user uploads a product image and receives structured product identification information."
        },
        {
          "kind": "table",
          "rows": [
            [
              "Work Item",
              "Expected Output"
            ],
            [
              "Frontend setup",
              "Running Next.js / React application."
            ],
            [
              "Backend setup",
              "Running FastAPI server."
            ],
            [
              "API connection",
              "Frontend successfully communicates with backend."
            ],
            [
              "Image upload",
              "Backend successfully receives an image."
            ],
            [
              "Vision integration",
              "Backend sends image to selected AI/vision service."
            ],
            [
              "Structured output",
              "AI response is validated and converted to JSON."
            ],
            [
              "Result UI",
              "Product information appears on screen."
            ],
            [
              "GitHub workflow",
              "Feature branches, pull requests, and review process are working."
            ],
            [
              "Documentation",
              "README explains local setup and how to run the prototype."
            ]
          ]
        },
        {
          "kind": "heading",
          "text": "24. Definition of Done",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "A story should not be considered complete merely because it works on one developer's computer."
        },
        {
          "kind": "paragraph",
          "text": "Code implemented\n     ↓\n Reviewed\n     ↓\n Merged\n     ↓\n Tested\n     ↓\n Documented\n     ↓\n Works in shared environment"
        },
        {
          "kind": "paragraph",
          "text": "If a feature calls an API, it should handle failure. If it accepts user input, it should validate that input. If it changes the database, the team should manage the schema change properly."
        },
        {
          "kind": "heading",
          "text": "25. Testing Strategy",
          "level": 3
        },
        {
          "kind": "table",
          "rows": [
            [
              "Test Level",
              "Examples"
            ],
            [
              "Frontend",
              "Can the user upload an image? Can the user edit fields? Do errors display correctly?"
            ],
            [
              "Backend Unit Tests",
              "Does JSON validation work? Does pricing math produce the expected result?"
            ],
            [
              "Integration Tests",
              "Frontend → backend, backend → database, backend → AI service."
            ],
            [
              "End-to-End Tests",
              "Upload photo → analyze → price → generate listing."
            ]
          ]
        },
        {
          "kind": "heading",
          "text": "26. AI Evaluation",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Team Green should create a small controlled evaluation dataset instead of relying only on anecdotal testing."
        },
        {
          "kind": "paragraph",
          "text": "Example validation set:\n 50 Products\n\n 10 electronics\n 10 tools\n 10 household goods\n 10 collectibles\n 10 miscellaneous"
        },
        {
          "kind": "paragraph",
          "text": "Illustrative results (sample figures):\n Exact model correct:     34/50\n Brand correct:           46/50\n Category correct:        49/50\n Condition reasonable:    39/50"
        },
        {
          "kind": "paragraph",
          "text": "Running this evaluation on real items could show how well recognition works and whether it improves over time."
        },
        {
          "kind": "heading",
          "text": "27. Pricing Evaluation",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The pricing system should also be evaluated against observed market values."
        },
        {
          "kind": "paragraph",
          "text": "System recommended: $219\n Observed market median: $210\n\n Difference: 4.3%"
        },
        {
          "kind": "paragraph",
          "text": "A useful metric for a larger sample is Mean Absolute Percentage Error (MAPE), which can help quantify how far the system's recommendations differ from observed market prices."
        },
        {
          "kind": "heading",
          "text": "28. Product and Engineering Metrics",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Useful metrics to collect over time include:"
        },
        {
          "kind": "list",
          "items": [
            "Identification accuracy",
            "Average analysis time",
            "Listing generation time",
            "Price estimation error",
            "API cost per item",
            "Listing completion time",
            "User correction rate",
            "Failed API requests"
          ],
          "ordered": false
        },
        {
          "kind": "paragraph",
          "text": "These metrics can help demonstrate measurable value. For example, Team Green could compare the average time required to manually create a listing against the time required using the automated pipeline."
        },
        {
          "kind": "heading",
          "text": "29. Final Showcase Goal",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The strongest final presentation would be a live demonstration using a real product placed in front of the team."
        },
        {
          "kind": "paragraph",
          "text": "1. Photograph the item.\n 2. Press Create Listing.\n 3. System identifies the product.\n 4. Comparable prices are retrieved.\n 5. Recommended price is generated.\n 6. Listing title and description are created.\n 7. User reviews the result.\n 8. Listing is exported or published."
        },
        {
          "kind": "paragraph",
          "text": "Example final output:\n\n RYOBI ONE+ 18V Cordless Drill\n\n Condition:\n Good\n\n Suggested Price:\n $39\n\n Comparable Range:\n 46\n\n Description:\n Generated automatically...\n\n [ Publish ]"
        },
        {
          "kind": "heading",
          "text": "30. Immediate Next Step",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Team Green should not begin with marketplace integration, bulk scanning, account management, polished UI, custom-trained AI, or advanced pricing."
        },
        {
          "kind": "heading",
          "text": "Start with this exact technical milestone",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "IMAGE\n   ↓\n BACKEND\n   ↓\n VISION AI\n   ↓\n STRUCTURED JSON\n   ↓\n DISPLAY RESULT"
        },
        {
          "kind": "paragraph",
          "text": "Once that works, expand it into the larger pipeline:"
        },
        {
          "kind": "paragraph",
          "text": "IMAGE\n   ↓\n IDENTIFICATION\n   ↓\n COMPARABLE DATA\n   ↓\n PRICE\n   ↓\n LISTING"
        },
        {
          "kind": "paragraph",
          "text": "First development milestone: By the end of the first development sprint, the application can accept a photograph of a real product and return structured product identification data through the complete frontend-to-backend pipeline."
        }
      ]
    },
    {
      "id": "potential-road-map",
      "title": "Potential Road Map",
      "group": "Product and delivery",
      "date": "October 20, 2026",
      "summary": "Proposed development sequence. Dates, technology choices, sample data, and evaluation figures are planning examples.",
      "blocks": [
        {
          "kind": "heading",
          "text": "Roadmap Strategy",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The roadmap is designed around one principle: build the riskiest part first, prove the complete pipeline early, and only then add polish and secondary features."
        },
        {
          "kind": "paragraph",
          "text": "For Team Green, the highest-risk technical areas are product identification, comparable-market data, and reliable pricing. Account management, dashboards, bulk scanning, and polished marketplace integrations should follow only after the core photo-to-listing workflow is proven."
        },
        {
          "kind": "paragraph",
          "text": "Recognize -> Research -> Price -> Generate -> Publish"
        },
        {
          "kind": "paragraph",
          "text": "This sequence should become the backbone of the technical roadmap, Jira structure, demonstrations, and final product story."
        },
        {
          "kind": "heading",
          "text": "Phase 0 - Lock the Technical Direction",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Target: immediately, before serious coding begins."
        },
        {
          "kind": "table",
          "rows": [
            [
              "Task",
              "Options",
              "Recommended",
              "Why It Matters"
            ],
            [
              "Frontend",
              "React, Next.js, Vue, plain HTML/JS",
              "Next.js + React + TypeScript",
              "Modern portfolio stack; strong for image upload, multistep workflows, accounts, and dashboards."
            ],
            [
              "Backend",
              "Node/Express, Flask, FastAPI, Java Spring",
              "Python + FastAPI",
              "Python fits AI/CV/data work well; FastAPI is fast to build and works naturally with structured JSON."
            ],
            [
              "Database",
              "PostgreSQL, MySQL, MongoDB, Firebase",
              "PostgreSQL",
              "The project has strongly related entities: users, items, images, listings, comparables, and pricing."
            ],
            [
              "AI strategy",
              "Train custom model, multimodal API, hybrid",
              "Multimodal API first",
              "Validates the product without spending months collecting and training a custom model."
            ],
            [
              "Image storage",
              "Local disk, database blobs, S3, Supabase Storage",
              "Supabase Storage or S3-compatible",
              "Images should not be stored directly inside the relational database."
            ],
            [
              "Repository",
              "Separate repos, monorepo",
              "Monorepo",
              "Simpler for a four-person team while still allowing clean frontend/backend separation."
            ],
            [
              "Project management",
              "Shared docs, GitHub Issues, Jira",
              "Jira + GitHub",
              "Matches COMP 490 processes and gives useful professional project-management experience."
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "Deliverable: a one-page architecture decision record that states the selected technologies and why the team chose them."
        },
        {
          "kind": "paragraph",
          "text": "Frontend: Next.js + TypeScript\n Backend: FastAPI + Python\n Database: PostgreSQL\n Storage: Supabase/S3\n AI: Multimodal vision API\n Repository: GitHub monorepo\n Project Management: Jira"
        },
        {
          "kind": "paragraph",
          "text": "Important: do not spend several weeks debating technology. Pick a reasonable stack, document the decision, and start prototyping."
        },
        {
          "kind": "heading",
          "text": "Phase 1 - Repository and Development Environment",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: every team member can clone the repository, run the same frontend and backend, and contribute without breaking everyone else's work."
        },
        {
          "kind": "table",
          "rows": [
            [
              "Task",
              "Options",
              "Recommended Approach",
              "Why It Matters"
            ],
            [
              "GitHub repository",
              "Personal repo, organization repo",
              "Team organization/repository",
              "Keeps project ownership separate from one member's personal account."
            ],
            [
              "Branching",
              "Push directly to main, feature branches",
              "Feature branches + pull requests",
              "Reduces accidental damage and demonstrates professional Git practice."
            ],
            [
              "Local setup",
              "Manual setup, documented setup, Docker",
              "Documented setup + Docker where useful",
              "Reduces works-on-my-machine problems."
            ],
            [
              "Secrets",
              "Keys in source code, .env",
              "Environment variables + GitHub Secrets",
              "Prevents credential leaks."
            ],
            [
              "Code review",
              "Merge immediately, PR approval",
              "At least one teammate reviews PRs",
              "Spreads knowledge and reduces single points of failure."
            ],
            [
              "Continuous integration",
              "None, GitHub Actions",
              "GitHub Actions",
              "Automatically verifies builds and tests before merging."
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "team-green-selling-pipeline/\n\n frontend/\n backend/\n docs/\n scripts/\n .github/workflows/\n\n README.md\n docker-compose.yml\n .gitignore"
        },
        {
          "kind": "paragraph",
          "text": "Exit condition: all four members can clone, install dependencies, run the frontend, run the backend, and successfully make one frontend-to-backend request."
        },
        {
          "kind": "heading",
          "text": "Phase 2 - Skeleton Application",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: prove the communication path before adding AI. This isolates frontend/backend problems from AI problems and makes debugging much easier."
        },
        {
          "kind": "paragraph",
          "text": "Browser -> Next.js -> FastAPI -> Dummy JSON Response -> Next.js displays result"
        },
        {
          "kind": "table",
          "rows": [
            [
              "Task",
              "Options",
              "Recommended",
              "Why"
            ],
            [
              "Frontend",
              "Full dashboard, simple upload page",
              "Simple upload page",
              "Avoids wasting time on visual polish before core functionality exists."
            ],
            [
              "Backend endpoint",
              "Full API design, one test endpoint",
              "Start with /api/items/analyze",
              "Creates one clear integration point."
            ],
            [
              "Image submission",
              "Base64, multipart form data",
              "Multipart form data",
              "Standard approach for file uploads."
            ],
            [
              "Response",
              "AI immediately, dummy JSON first",
              "Dummy JSON first",
              "Proves frontend/backend integration without depending on the AI provider."
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "{\n   \"brand\": \"Sony\",\n   \"model\": \"WH-1000XM5\",\n   \"category\": \"Headphones\",\n   \"confidence\": 0.95\n }"
        },
        {
          "kind": "heading",
          "text": "Phase 3 - First Computer Vision Proof of Concept",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: upload an actual item photograph and receive structured identification. This should be the first major technical milestone because it attacks the project's largest uncertainty immediately."
        },
        {
          "kind": "table",
          "rows": [
            [
              "Approach",
              "Advantages",
              "Disadvantages",
              "Use Now?"
            ],
            [
              "Multimodal LLM API",
              "Fast to implement; recognizes broad product types",
              "Usage cost; output may vary",
              "Yes"
            ],
            [
              "Cloud vision service",
              "Strong OCR/object detection",
              "May identify object class, not exact consumer model",
              "Maybe"
            ],
            [
              "OpenCV",
              "Free and flexible",
              "Does not automatically identify arbitrary products",
              "Later"
            ],
            [
              "YOLO",
              "Strong object detection",
              "Requires data/training for exact product models",
              "Later"
            ],
            [
              "Custom model",
              "Maximum control",
              "Large data and training burden",
              "Future research"
            ],
            [
              "Hybrid",
              "Potentially strongest accuracy",
              "More complex architecture",
              "Advanced / COMP 491"
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "Photo -> Vision AI -> Structured Response -> Schema Validation -> User Confirmation"
        },
        {
          "kind": "paragraph",
          "text": "The AI should be asked for a specific structured schema rather than a free-form description."
        },
        {
          "kind": "paragraph",
          "text": "{\n   \"category\": \"Power Tools\",\n   \"subcategory\": \"Drill\",\n   \"brand\": \"Ryobi\",\n   \"model\": \"PCL206\",\n   \"color\": \"Green\",\n   \"condition\": \"Used\",\n   \"identifying_features\": [\"ONE+ branding\", \"18V battery system\"],\n   \"confidence\": 0.84\n }"
        },
        {
          "kind": "paragraph",
          "text": "Use backend schema validation, such as Pydantic, so inconsistent AI text cannot flow uncontrolled into the rest of the application."
        },
        {
          "kind": "heading",
          "text": "Phase 4 - Multi-Image Scanning",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: allow several photographs to represent one item. Exact product identification often depends on labels or model numbers that are not visible in a single front photo."
        },
        {
          "kind": "table",
          "rows": [
            [
              "Image",
              "Purpose"
            ],
            [
              "Front",
              "Overall product appearance"
            ],
            [
              "Back",
              "Additional features, ports, labels"
            ],
            [
              "Model / label",
              "Exact model, serial, UPC, or identifying text"
            ],
            [
              "Condition / damage",
              "Wear, scratches, missing pieces"
            ],
            [
              "Accessories",
              "Included components"
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "Options:"
        },
        {
          "kind": "list",
          "items": [
            "Unlimited photos: easiest UX but potentially expensive API usage.",
            "Limit to 3-5 photos: recommended for the MVP.",
            "Guided capture: ask the user for front, rear, label, and damage photos; potentially the most accurate and differentiated approach."
          ],
          "ordered": false
        },
        {
          "kind": "paragraph",
          "text": "Why it matters: a general product image may identify a Ryobi drill, while the label can identify the exact PCL206B model. Exact model identification directly improves market research and pricing."
        },
        {
          "kind": "heading",
          "text": "Phase 5 - Human Verification Screen",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: prevent uncertain AI output from immediately becoming a published listing."
        },
        {
          "kind": "paragraph",
          "text": "Example identification screen:\n\n RYOBI PCL206B\n 18V ONE+ Drill\n Condition: Good\n Confidence: 86%\n\n [ Correct Information ]   [ Confirm ]"
        },
        {
          "kind": "table",
          "rows": [
            [
              "Task",
              "Why It Matters"
            ],
            [
              "Show detected attributes",
              "Gives users transparency into what the system believes."
            ],
            [
              "Show confidence",
              "Communicates uncertainty instead of pretending the model is always correct."
            ],
            [
              "Allow editing",
              "Lets the seller fix brand, model, condition, or category."
            ],
            [
              "Require confirmation",
              "Prevents incorrect information from flowing into pricing and publishing."
            ],
            [
              "Log corrections",
              "Creates valuable future evaluation and training data."
            ]
          ]
        },
        {
          "kind": "heading",
          "text": "Phase 6 - Comparable Product Research",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: find evidence of what the identified item is worth. This is likely the second-largest technical risk after object recognition, so marketplace/API access should be investigated early."
        },
        {
          "kind": "table",
          "rows": [
            [
              "Method",
              "Strength",
              "Weakness"
            ],
            [
              "Official marketplace API",
              "Reliable structured data",
              "Approval/access restrictions"
            ],
            [
              "Product/search API",
              "Often easier to integrate",
              "May introduce usage cost"
            ],
            [
              "Public product database",
              "Good product identification/specs",
              "May not contain resale pricing"
            ],
            [
              "Web-search integration",
              "Flexible",
              "Harder to normalize consistently"
            ],
            [
              "Historical dataset",
              "Repeatable for testing",
              "Not live market data"
            ],
            [
              "Simulated dataset",
              "Easy for early prototype",
              "Weak as final product evidence"
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "Recommended progression: use a small controlled dataset for the earliest prototype, connect one legitimate external source for the proof of concept, and preserve a fallback data path for the final MVP."
        },
        {
          "kind": "paragraph",
          "text": "{\n   \"title\": \"Ryobi PCL206B Drill Tool Only\",\n   \"price\": 39.99,\n   \"condition\": \"Used\",\n   \"source\": \"Marketplace A\",\n   \"url\": \"...\",\n   \"matched_model\": true\n }"
        },
        {
          "kind": "heading",
          "text": "Phase 7 - Pricing Engine",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: turn comparable listings into a defensible recommended price. The system should use market evidence and transparent logic instead of asking a language model to simply guess a price."
        },
        {
          "kind": "paragraph",
          "text": "Market Data -> Filter -> Statistics -> Condition Adjustment -> Recommended Price"
        },
        {
          "kind": "table",
          "rows": [
            [
              "Method",
              "Complexity",
              "Recommendation"
            ],
            [
              "Average",
              "Low",
              "Too sensitive to outliers"
            ],
            [
              "Median",
              "Low",
              "Excellent starting point"
            ],
            [
              "Trimmed mean",
              "Medium",
              "Good improvement"
            ],
            [
              "Weighted comparisons",
              "Medium",
              "Strong MVP option"
            ],
            [
              "Regression / ML",
              "High",
              "Later enhancement"
            ],
            [
              "AI-generated price",
              "Low",
              "Avoid as primary method"
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "Comparables: $32, $35, $38, $40, $41, $44, $90\n\n Filter obvious outlier: $90\n Median: $39\n\n Condition adjustments:\n Excellent  +10%\n Good       0%\n Fair     -15%\n Poor     -30%"
        },
        {
          "kind": "paragraph",
          "text": "Potential differentiator: present multiple recommendations such as Quick Sale, Recommended, and Maximum Value instead of one opaque number."
        },
        {
          "kind": "heading",
          "text": "Phase 8 - Listing Generator",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: combine confirmed product facts and pricing into marketplace-ready listing content."
        },
        {
          "kind": "paragraph",
          "text": "Input:\n Ryobi PCL206B\n Cordless Drill\n Used - Good\n Minor scratches\n Tool only\n Recommended price: $39"
        },
        {
          "kind": "paragraph",
          "text": "Output:\n RYOBI ONE+ 18V PCL206B Cordless Drill - Tool Only\n\n Price: $39\n Condition: Used - Good\n\n Description:\n RYOBI ONE+ 18V cordless drill in good working condition. Shows minor cosmetic wear from normal use. Tool only; battery and charger are not included."
        },
        {
          "kind": "paragraph",
          "text": "Generation options:"
        },
        {
          "kind": "list",
          "items": [
            "Fixed templates: reliable fallback but less natural.",
            "Generative AI: flexible and fast, but must not invent facts.",
            "GenAI + template/rule constraints: recommended long-term approach."
          ],
          "ordered": false
        },
        {
          "kind": "paragraph",
          "text": "Structured product data should control factual fields. AI should mainly handle natural-language presentation."
        },
        {
          "kind": "heading",
          "text": "Phase 9 - Listing Review Screen",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: create the main product experience where the user verifies, edits, saves, exports, or publishes the generated listing."
        },
        {
          "kind": "paragraph",
          "text": "IMAGES\n\n IDENTIFICATION: Ryobi PCL206B\n CATEGORY: Power Tools\n CONDITION: Good\n PRICE: $39\n\n TITLE: [ editable ]\n DESCRIPTION: [ editable ]\n\n [ Save Draft ]   [ Export ]   [ Publish ]"
        },
        {
          "kind": "paragraph",
          "text": "Users should be able to change the title, price, description, condition, model, and images; regenerate descriptive text; and cancel the listing."
        },
        {
          "kind": "heading",
          "text": "Phase 10 - Database Integration",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: persist the pipeline only after the core recognition flow works. Proving Image -> Identification first avoids spending weeks building storage around a technical approach that may change."
        },
        {
          "kind": "paragraph",
          "text": "User\n Item\n Image\n Identification\n Comparable\n PriceEstimate\n Listing\n Publication"
        },
        {
          "kind": "heading",
          "text": "Phase 11 - Account System",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: make the application usable by multiple real users while avoiding unnecessary custom security work."
        },
        {
          "kind": "table",
          "rows": [
            [
              "Solution",
              "Advantage"
            ],
            [
              "Supabase Auth",
              "Easy integration with PostgreSQL-oriented stack"
            ],
            [
              "Auth0",
              "Mature identity product"
            ],
            [
              "Clerk",
              "Frontend-friendly developer experience"
            ],
            [
              "Custom JWT login",
              "Educational but adds substantial security responsibility"
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "Recommended: use a proven identity provider such as Supabase Auth or Clerk. Authentication is not the unique value of Team Green's product."
        },
        {
          "kind": "heading",
          "text": "Phase 12 - Listing History",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: let users return to draft, ready, published, and failed listings. This also creates the foundation for later bulk scanning."
        },
        {
          "kind": "paragraph",
          "text": "Dashboard\n\n Drafts     4\n Ready      2\n Published  8\n Failed     1"
        },
        {
          "kind": "heading",
          "text": "Phase 13 - Marketplace Integration",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: translate Team Green's internal standardized listing into marketplace-specific formats only after the internal pipeline is stable."
        },
        {
          "kind": "paragraph",
          "text": "Internal Standard Listing\n         |\n    +----+----+\n    |    |  |\n    eBay  API B  Export"
        },
        {
          "kind": "paragraph",
          "text": "Why it matters: if the internal model directly mirrors one marketplace schema, the entire product becomes dependent on that marketplace. Adapter layers keep the core product independent."
        },
        {
          "kind": "heading",
          "text": "Phase 14 - Bulk Scanning",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: allow frequent sellers to scan and process several products in one session."
        },
        {
          "kind": "paragraph",
          "text": "SCAN SESSION\n\n Item 1   Processing...\n Item 2   Ready\n Item 3   Pricing...\n Item 4   Error\n Item 5   Ready"
        },
        {
          "kind": "paragraph",
          "text": "Potential target audiences: resellers, thrift stores, pawn shops, liquidation sellers, and estate sellers."
        },
        {
          "kind": "heading",
          "text": "Phase 15 - Cost Monitoring",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: control one of the team's explicitly identified risks: unexpected API spending."
        },
        {
          "kind": "paragraph",
          "text": "Illustrative dashboard data\n\n Vision API calls:    394\n GenAI calls:         182\n Estimated API spend:  $14.92\n Average cost / item:  $0.08"
        },
        {
          "kind": "list",
          "items": [
            "Maximum images per item",
            "Maximum retry count",
            "Daily API limits",
            "Monthly budget alerts",
            "Request caching",
            "Image compression or resizing"
          ],
          "ordered": false
        },
        {
          "kind": "heading",
          "text": "Phase 16 - Logging and Error Handling",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: make the system diagnosable and user-friendly when external services fail."
        },
        {
          "kind": "paragraph",
          "text": "timestamp\n user\n item\n service\n request_status\n response_time\n error\n estimated_cost"
        },
        {
          "kind": "paragraph",
          "text": "Vision API\n Status: FAILED\n Reason: Timeout\n Retry: 1/3"
        },
        {
          "kind": "paragraph",
          "text": "The frontend should show a concise recovery message, not a raw server traceback."
        },
        {
          "kind": "heading",
          "text": "Phase 17 - Testing",
          "level": 3
        },
        {
          "kind": "table",
          "rows": [
            [
              "Testing Type",
              "What It Proves"
            ],
            [
              "Unit testing",
              "Individual functions and pricing logic behave correctly."
            ],
            [
              "API testing",
              "Backend endpoints validate and return expected data."
            ],
            [
              "Integration testing",
              "Frontend, backend, database, and external services communicate correctly."
            ],
            [
              "End-to-end testing",
              "The complete photo-to-listing workflow functions."
            ],
            [
              "AI evaluation",
              "Recognition performs measurably well."
            ],
            [
              "User testing",
              "People who did not build the system can use it successfully."
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "The most important test is the complete workflow: Take Photo -> Identify -> Confirm -> Price -> Generate -> Review."
        },
        {
          "kind": "heading",
          "text": "Phase 18 - Build an Evaluation Dataset",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: measure recognition instead of saying that the AI seems accurate. Build a controlled set of 50-100 real products with known ground truth."
        },
        {
          "kind": "table",
          "rows": [
            [
              "Example Category",
              "Count"
            ],
            [
              "Electronics",
              "20"
            ],
            [
              "Tools",
              "20"
            ],
            [
              "Household",
              "20"
            ],
            [
              "Collectibles",
              "20"
            ],
            [
              "Miscellaneous",
              "20"
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "Ground truth fields:\n Brand\n Model\n Category\n Color\n Actual condition"
        },
        {
          "kind": "paragraph",
          "text": "Example evaluation:\n Category accuracy: 96%\n Brand accuracy:  91%\n Model accuracy:  73%"
        },
        {
          "kind": "heading",
          "text": "Phase 19 - Pricing Evaluation",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: quantify pricing quality against observed market values."
        },
        {
          "kind": "paragraph",
          "text": "System Recommendation: $39\n Observed Median:      $41\n Error:                4.9%"
        },
        {
          "kind": "paragraph",
          "text": "A useful aggregate metric is Mean Absolute Percentage Error (MAPE), which gives a simple measure of how far recommendations differ from observed market prices."
        },
        {
          "kind": "heading",
          "text": "Phase 20 - UX and Product Testing",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: hand the product to someone who did not build it and observe whether they can complete the task without coaching."
        },
        {
          "kind": "list",
          "items": [
            "Can they upload the right photos?",
            "Do they understand the confidence score?",
            "Can they correct the identified product?",
            "Do they trust and understand the price recommendation?",
            "Can they edit the listing?",
            "How long does the process take?"
          ],
          "ordered": false
        },
        {
          "kind": "heading",
          "text": "Phase 21 - Security Review",
          "level": 3
        },
        {
          "kind": "table",
          "rows": [
            [
              "Area",
              "Requirement"
            ],
            [
              "Passwords",
              "Managed by a trusted authentication provider"
            ],
            [
              "API keys",
              "Server-side only; never exposed to the browser"
            ],
            [
              "Images",
              "Access controlled per user"
            ],
            [
              "Database",
              "Authorization enforced"
            ],
            [
              "Marketplace tokens",
              "Protected and encrypted where appropriate"
            ],
            [
              "Logging",
              "Never log sensitive access tokens"
            ],
            [
              "Uploads",
              "Validate file type and size"
            ],
            [
              "Dependencies",
              "Use automated vulnerability checking"
            ]
          ]
        },
        {
          "kind": "heading",
          "text": "Phase 22 - Deployment",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: deploy early enough to discover production problems before the final presentation."
        },
        {
          "kind": "paragraph",
          "text": "Frontend: Vercel\n Backend: Render / Railway / Azure / AWS\n Database: Supabase / Managed PostgreSQL\n Storage: Supabase Storage / S3"
        },
        {
          "kind": "paragraph",
          "text": "The exact provider matters less than having a real production URL, environment-variable management, deployment automation, logs, and monitoring."
        },
        {
          "kind": "heading",
          "text": "Phase 23 - CI/CD",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Developer pushes feature branch\n       -> Pull Request\n       -> Tests run\n       -> Build runs\n       -> Code review\n       -> Merge\n       -> Deploy"
        },
        {
          "kind": "paragraph",
          "text": "Why it matters: this demonstrates a professional software-development process rather than only working code."
        },
        {
          "kind": "heading",
          "text": "Phase 24 - Marketplace Publishing",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: create the final external action only after the rest of the product is stable."
        },
        {
          "kind": "paragraph",
          "text": "Generated Listing -> User Confirm -> Marketplace API -> Listing Created -> Save Marketplace Listing ID"
        },
        {
          "kind": "paragraph",
          "text": "The system also needs clear recovery behavior for rejected listings, missing required fields, expired authentication, rate limits, and marketplace outages."
        },
        {
          "kind": "heading",
          "text": "Phase 25 - Final Showcase",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The strongest final demonstration should use a real object and complete the workflow live in approximately two minutes."
        },
        {
          "kind": "paragraph",
          "text": "1. Photograph item\n 2. Analyze Item\n 3. Confirm identification\n 4. Retrieve comparable prices\n 5. Generate recommended price\n 6. Generate title and description\n 7. Review result\n 8. Export or publish listing"
        },
        {
          "kind": "paragraph",
          "text": "Example:\n\n RYOBI PCL206B\n ONE+ 18V Drill\n\n Confidence: 93%\n Comparable range: 46\n Recommended: $39\n\n [ Generated Description ]\n [ Publish ]"
        },
        {
          "kind": "heading",
          "text": "Suggested Timeline",
          "level": 3
        },
        {
          "kind": "table",
          "rows": [
            [
              "Period",
              "Primary Goal"
            ],
            [
              "Week 1",
              "Finalize stack, GitHub, environments, and coding standards"
            ],
            [
              "Week 2",
              "Frontend <-> backend communication"
            ],
            [
              "Week 3",
              "Single-photo computer vision"
            ],
            [
              "Week 4",
              "Structured JSON + confidence + correction"
            ],
            [
              "Week 5",
              "Multi-photo identification"
            ],
            [
              "Week 6",
              "Comparable-product research POC"
            ],
            [
              "Week 7",
              "Pricing engine"
            ],
            [
              "Week 8",
              "Listing generator"
            ],
            [
              "Week 9",
              "Complete photo-to-listing integration"
            ],
            [
              "Week 10",
              "Database and persistence"
            ],
            [
              "Week 11",
              "Testing and bug fixing"
            ],
            [
              "Week 12",
              "Deploy COMP 490 proof of concept"
            ],
            [
              "COMP 491 Early",
              "Accounts, improved UI, recognition, and pricing"
            ],
            [
              "COMP 491 Middle",
              "Marketplace integration, history, bulk scanning"
            ],
            [
              "COMP 491 Late",
              "Security, performance, evaluation, user testing"
            ],
            [
              "Final Weeks",
              "Production deployment, documentation, and showcase"
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "This timeline is directional, not a rigid promise. If a risky technical area needs extra time, the schedule should be adjusted while protecting the core MVP."
        },
        {
          "kind": "heading",
          "text": "Feature Priority",
          "level": 3
        },
        {
          "kind": "table",
          "rows": [
            [
              "Must Have",
              "Should Have",
              "Could Have"
            ],
            [
              "Image upload",
              "Accounts",
              "Bulk scanning"
            ],
            [
              "Product recognition",
              "Listing history",
              "Multiple marketplaces"
            ],
            [
              "Structured product data",
              "Multiple images",
              "AI condition detection"
            ],
            [
              "User confirmation",
              "Cloud deployment",
              "ML pricing"
            ],
            [
              "Comparable research",
              "Marketplace publishing",
              "Seller analytics"
            ],
            [
              "Pricing",
              "Better confidence scoring",
              "Automated inventory"
            ],
            [
              "Listing generation",
              "CI/CD",
              "Barcode scanning"
            ],
            [
              "Listing editing",
              "Cost analytics",
              "Camera optimization"
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "If time becomes a problem, protect the Must Have column. That is the actual product."
        },
        {
          "kind": "heading",
          "text": "Recommended First Development Session",
          "level": 3
        },
        {
          "kind": "table",
          "rows": [
            [
              "Workstream",
              "Immediate Task"
            ],
            [
              "Frontend",
              "Create Next.js app and basic image-upload interface."
            ],
            [
              "Backend",
              "Create FastAPI service and /analyze endpoint."
            ],
            [
              "AI / Vision",
              "Test 2-3 vision options against the same 10 real products."
            ],
            [
              "Integration / Data",
              "Define the product JSON schema and research realistic comparable-data APIs."
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "At the next team meeting, each workstream should bring evidence rather than only ideas: a running page, a working endpoint, measured vision results, or documented API findings."
        },
        {
          "kind": "heading",
          "text": "Milestone Sequence",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The first meaningful demo should not be login, a dashboard, or a polished home page. It should be a working recognition pipeline."
        },
        {
          "kind": "paragraph",
          "text": "Milestone 1: Take a photograph and identify the object in a structured, editable form.\n\n Milestone 2: Tell the user what the item is worth.\n\n Milestone 3: Turn the confirmed data into a complete listing.\n\n Milestone 4: Export or publish the listing."
        },
        {
          "kind": "paragraph",
          "text": "This sequence keeps Team Green focused on the unique and technically difficult parts of the project while leaving enough time for product polish and integration in COMP 491."
        },
        {
          "kind": "paragraph",
          "text": "Recommended first development milestone: By the end of the first coding sprint, the application can accept a photograph of a real product and return structured product identification data through the complete frontend-to-backend pipeline."
        }
      ]
    },
    {
      "id": "gen-ai-tutor",
      "title": "Gen AI Tutor",
      "group": "Unrelated",
      "date": "September 8, 2026",
      "summary": "Class exercise on language access, reliability, and academic integrity in a tutoring assistant.",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Team Exercise - University GenAI Tutor"
        },
        {
          "kind": "paragraph",
          "text": "Define Stakeholders and Intended audiences:"
        },
        {
          "kind": "paragraph",
          "text": "Stakeholders:"
        },
        {
          "kind": "paragraph",
          "text": "University Teachers"
        },
        {
          "kind": "paragraph",
          "text": "University Tutors"
        },
        {
          "kind": "paragraph",
          "text": "University Administration"
        },
        {
          "kind": "paragraph",
          "text": "ESL Advocacy and Special Interest Groups"
        },
        {
          "kind": "paragraph",
          "text": "Intended Audiences:"
        },
        {
          "kind": "paragraph",
          "text": "Students (Especially ESL Students)"
        },
        {
          "kind": "paragraph",
          "text": "Teachers/tutors (humans in the loop, supervisors)"
        },
        {
          "kind": "paragraph",
          "text": "Conduct Product SWOT Analysis - Strengths, Weaknesses, Opportunities, and Threats"
        },
        {
          "kind": "paragraph",
          "text": "Strengths:"
        },
        {
          "kind": "paragraph",
          "text": "Multilingual language models can translate course content"
        },
        {
          "kind": "paragraph",
          "text": "Weaknesses:"
        },
        {
          "kind": "paragraph",
          "text": "Some Students may dislike AI"
        },
        {
          "kind": "paragraph",
          "text": "AI may be confidently wrong"
        },
        {
          "kind": "paragraph",
          "text": "Students may become reliant on translations and feel disincentivized to learn the language of the workplace."
        },
        {
          "kind": "paragraph",
          "text": "Opportunities:"
        },
        {
          "kind": "paragraph",
          "text": "Increase students being willing to take tutoring / lowers barrier of entry"
        },
        {
          "kind": "paragraph",
          "text": "Threats:"
        },
        {
          "kind": "paragraph",
          "text": "The cost of AI/LLMs may drastically increase"
        },
        {
          "kind": "paragraph",
          "text": "Students may trick an AI agent into assisting in cheating, including doing work for the student that will be passed off as original work"
        },
        {
          "kind": "paragraph",
          "text": "Define major product capabilities:"
        },
        {
          "kind": "paragraph",
          "text": "Translates content into users native language"
        },
        {
          "kind": "paragraph",
          "text": "Provides clear and concise study materials"
        },
        {
          "kind": "paragraph",
          "text": "Can answer questions at any time"
        },
        {
          "kind": "paragraph",
          "text": "Can reiterate course material in a way that suits the students learning style"
        },
        {
          "kind": "paragraph",
          "text": "Can break down complex questions into an easier step by step solution"
        }
      ]
    },
    {
      "id": "final-project-proposals",
      "title": "Final Project Proposals",
      "group": "Product and delivery",
      "date": "September 10, 2026",
      "summary": "Early product ideas considered before selecting the resale workflow.",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Team Exercise - Final Project Proposal"
        },
        {
          "kind": "paragraph",
          "text": "Final Project Proposal"
        },
        {
          "kind": "paragraph",
          "text": "Main Ideas to Implement"
        },
        {
          "kind": "paragraph",
          "text": "Computer Vision"
        },
        {
          "kind": "paragraph",
          "text": "Physical Items"
        },
        {
          "kind": "paragraph",
          "text": "Final Ideas:"
        },
        {
          "kind": "list",
          "items": [
            "Selling Pipeline using computer vision + gen AI",
            "Ecommerce system",
            "Android Barcode Scanner",
            "Smart Parking System - Shoebox"
          ],
          "ordered": true
        },
        {
          "kind": "paragraph",
          "text": "Other class project ideas"
        },
        {
          "kind": "paragraph",
          "text": "Selling pipeline AI"
        },
        {
          "kind": "paragraph",
          "text": "Lunar rover"
        },
        {
          "kind": "paragraph",
          "text": "Chatbot for therapy AI"
        },
        {
          "kind": "paragraph",
          "text": "Grocery store AI"
        },
        {
          "kind": "paragraph",
          "text": "Medical diagnose AI"
        },
        {
          "kind": "paragraph",
          "text": "Pool table game improvement AI"
        }
      ]
    },
    {
      "id": "user-story-exercise",
      "title": "User Story Exercise",
      "group": "Unrelated",
      "date": "September 15, 2026",
      "summary": "Class exercise on prioritizing homebuyer stories by user goals.",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Which Story is more important"
        },
        {
          "kind": "paragraph",
          "text": "As a home buyer I want a big modern Kitchen"
        },
        {
          "kind": "paragraph",
          "text": "As a home buyer I want a great school district"
        },
        {
          "kind": "paragraph",
          "text": "One is more important:"
        },
        {
          "kind": "paragraph",
          "text": "An adult with no kids and that has no interest in continuing his education, and loves cooking"
        },
        {
          "kind": "paragraph",
          "text": "A family that intends to use private school that loves to cook"
        },
        {
          "kind": "paragraph",
          "text": "A family that loves to cook"
        },
        {
          "kind": "paragraph",
          "text": "Two is more important:"
        },
        {
          "kind": "paragraph",
          "text": "Someone that doesn't cook and has kids that use public school"
        },
        {
          "kind": "paragraph",
          "text": "Someone that has kids that use the public school"
        },
        {
          "kind": "paragraph",
          "text": "Someone that cooks occasionally but needs a good school district"
        },
        {
          "kind": "paragraph",
          "text": "It's a trick question because"
        },
        {
          "kind": "list",
          "items": [
            "Home owner is too broad",
            "They are not related, ie under the same epic",
            "Incomplete user story"
          ],
          "ordered": true
        },
        {
          "kind": "paragraph",
          "text": "Corrected user stories"
        },
        {
          "kind": "paragraph",
          "text": "First one:"
        },
        {
          "kind": "paragraph",
          "text": "As a home buyer I want a big modern kitchen, so I can make a cooking show."
        },
        {
          "kind": "paragraph",
          "text": "As a home buyer I want a big modern kitchen, so as my family can cook large meals"
        },
        {
          "kind": "paragraph",
          "text": "Second one"
        },
        {
          "kind": "list",
          "items": [
            "As a Home buyer, I want a great school district, so that I can continue my education.",
            "As a Home buyer, i want a great school district, so that my kids have a good education"
          ],
          "ordered": true
        }
      ]
    },
    {
      "id": "project-stories-and-personas",
      "title": "Project Stories and Personas",
      "group": "Product and delivery",
      "date": "September 10, 2026",
      "summary": "Early brainstorming draft. The later personas and MVP backlog revise these scenarios and expectations.",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Team Exercise - Final Project Proposal"
        },
        {
          "kind": "paragraph",
          "text": "Project: Selling pipeline using computer vision + Gen AI"
        },
        {
          "kind": "paragraph",
          "text": "For one of your projects"
        },
        {
          "kind": "paragraph",
          "text": "User Personas"
        },
        {
          "kind": "paragraph",
          "text": "Define 2-3 Epics"
        },
        {
          "kind": "paragraph",
          "text": "Choose one epic and write draft user stories"
        },
        {
          "kind": "paragraph",
          "text": "Focus on quality(INVEST)"
        },
        {
          "kind": "paragraph",
          "text": "Define acceptance Criterial"
        },
        {
          "kind": "paragraph",
          "text": "User Personas:"
        },
        {
          "kind": "paragraph",
          "text": "A price-focused seller who wants market evidence"
        },
        {
          "kind": "paragraph",
          "text": "A motivated first-time seller"
        },
        {
          "kind": "paragraph",
          "text": "A seller who values a fast, easy workflow"
        },
        {
          "kind": "paragraph",
          "text": "2-3 Epics"
        },
        {
          "kind": "paragraph",
          "text": "Price checking"
        },
        {
          "kind": "paragraph",
          "text": "Ease of use"
        },
        {
          "kind": "paragraph",
          "text": "Security"
        },
        {
          "kind": "paragraph",
          "text": "User stories:"
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want to check a price with my camera so I can spend less time researching it manually."
        },
        {
          "kind": "paragraph",
          "text": "As a collector of trading cards, I want to see the fair market value of a card I find in a thrift store, so I know whether to purchase it or not."
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want the price of what I'm selling to be realistic to market, so as the product sells in reasonable time."
        },
        {
          "kind": "paragraph",
          "text": "As a connoisseur, I want to gain expert knowledge of art, history, or fine antiques so I can know price and the actuality of the piece."
        },
        {
          "kind": "paragraph",
          "text": "Define Acceptance Criteria:"
        },
        {
          "kind": "paragraph",
          "text": "When the user logs into the app, the camera scanner opens automatically."
        },
        {
          "kind": "paragraph",
          "text": "Given the user has the app. When a user scans a product, then it displays its average price."
        },
        {
          "kind": "paragraph",
          "text": "Given the user has the app. When a user scans a product that doesn't have price data, then it display its potential average price."
        },
        {
          "kind": "paragraph",
          "text": "Given the app gave us a price, When It lists the product for sale, then it lists it at a marker rate."
        },
        {
          "kind": "paragraph",
          "text": "When the user scans a historical artifact, it identifies its components and displays its worth."
        }
      ]
    },
    {
      "id": "group-swot",
      "title": "Group SWOT",
      "group": "Project management",
      "date": "Fall 2026",
      "summary": "Team-level observations about technical strengths, skill coverage, scope, and availability.",
      "blocks": [
        {
          "kind": "heading",
          "text": "Strengths",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Coding experience, adaptability, and the ability to learn new tools quickly."
        },
        {
          "kind": "heading",
          "text": "Weaknesses",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Limited depth in AI expertise and a risk that the project scope could grow too quickly."
        },
        {
          "kind": "heading",
          "text": "Opportunities",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Develop a portfolio, build a professional network, and apply lessons from other workflows."
        },
        {
          "kind": "heading",
          "text": "Threats",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Scheduling conflicts and uncertainty about entry-level work."
        },
        {
          "kind": "heading",
          "text": "Brainstorming method",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The team proposed using Miro to organize ideas visually."
        }
      ]
    },
    {
      "id": "sprint-1-retro",
      "title": "Sprint 1 Retro",
      "group": "Project management",
      "date": "September 17, 2026",
      "summary": "Retrospective from the product selection and team formation phase.",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Team Exercise - Sprint 1 Retrospective"
        },
        {
          "kind": "paragraph",
          "text": "Strengths are coding, adaptability, ambition."
        },
        {
          "kind": "paragraph",
          "text": "Learning goals implement new ideas we've not done, such as computer vision and automated workflows."
        },
        {
          "kind": "paragraph",
          "text": "Tools and processes we used were generative AI chatbots and our personal knowledge bases."
        },
        {
          "kind": "paragraph",
          "text": "Final project proposal:"
        },
        {
          "kind": "paragraph",
          "text": "Automated Selling Pipeline using computer vision + gen AI"
        },
        {
          "kind": "paragraph",
          "text": "Potential ones:\nSmart Parking System - Shoebox"
        },
        {
          "kind": "paragraph",
          "text": "Ecommerce system"
        },
        {
          "kind": "paragraph",
          "text": "Team performance observations:"
        },
        {
          "kind": "paragraph",
          "text": "Strong ideas, eager to learn, eager to start on the actual work vs planning."
        },
        {
          "kind": "paragraph",
          "text": "Start: Incorporate more tools (miro , jira, etc), give due outs, throw out more ideas. start using git hub"
        },
        {
          "kind": "heading",
          "text": "Stop: Failing to backbrief, thinking too small",
          "level": 3
        },
        {
          "kind": "heading",
          "text": "Continue: Weekly meetings, friday weekly reports, shared documents",
          "level": 3
        }
      ]
    },
    {
      "id": "problem-statement",
      "title": "Problem Statement",
      "group": "Product and delivery",
      "date": "September 17, 2026",
      "summary": "Two versions of the situation, complication, question, and answer.",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Team Exercise - Problem Statement"
        },
        {
          "kind": "paragraph",
          "text": "Problem statement framework"
        },
        {
          "kind": "paragraph",
          "text": "Situation - Complication - Question - Answer"
        },
        {
          "kind": "paragraph",
          "text": "Online marketplaces make it easy for individuals to sell used or unwanted items to a large audience. However, creating a quality listing still requires the seller to identify the item, research its specifications, determine an appropriate market price, and write an accurate listing."
        },
        {
          "kind": "paragraph",
          "text": "This process can be time-consuming and inconsistent, especially when sellers do not know the exact product model, specifications, or current resale value. Sellers may underprice or overprice items, create incomplete listings, or decide that the effort required to research and list an item is not worth the potential return. Because of this, many don’t even continue the idea of selling."
        },
        {
          "kind": "paragraph",
          "text": "How can we simplify and automate the process of identifying, pricing, and creating online resale listings while still providing users with accurate and useful product information?"
        },
        {
          "kind": "paragraph",
          "text": "We propose an AI-powered resale listing pipeline that uses computer vision to analyze photographs of an item, identify the product and its relevant attributes, retrieve comparable market data, recommend a selling price, and automatically generate a marketplace-ready listing for the user to review and publish."
        },
        {
          "kind": "paragraph",
          "text": "Quick SCQA Statement:"
        },
        {
          "kind": "paragraph",
          "text": "Online marketplaces provide individuals with convenient access to potential buyers, but creating an effective listing still requires several manual steps, including product identification, research, pricing, and description writing. These steps can be time-consuming and difficult for sellers who lack detailed product knowledge or experience determining resale value. How can the selling process be simplified while still producing accurate and competitive listings? Team Green proposes an AI-powered resale pipeline that uses computer vision, market data, and generative AI to identify an item from photographs, estimate an appropriate selling price, and automatically create a complete marketplace-ready listing."
        }
      ]
    },
    {
      "id": "sprint-2-retro",
      "title": "Sprint 2 Retro",
      "group": "Project management",
      "date": "October 1, 2026",
      "summary": "The team recorded the project selection and the start of MVP planning.",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Week 2 Retro"
        },
        {
          "kind": "heading",
          "text": "Progress",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "We selected our final project: an automated selling pipeline using computer vision and generative AI. We also began defining the MVP and main features."
        },
        {
          "kind": "heading",
          "text": "Start",
          "level": 3
        },
        {
          "kind": "list",
          "items": [
            "Use Jira and GitHub.",
            "Assign tasks and due dates.",
            "Start testing computer vision and AI tools.",
            "Begin small prototypes."
          ],
          "ordered": false
        },
        {
          "kind": "heading",
          "text": "Stop",
          "level": 3
        },
        {
          "kind": "list",
          "items": [
            "Delaying development.",
            "Leaving responsibilities unclear.",
            "Adding features before the MVP is defined."
          ],
          "ordered": false
        },
        {
          "kind": "heading",
          "text": "Continue",
          "level": 3
        },
        {
          "kind": "list",
          "items": [
            "Weekly meetings.",
            "Friday reports.",
            "Shared documents.",
            "Team feedback and communication."
          ],
          "ordered": false
        },
        {
          "kind": "heading",
          "text": "Overall",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Sprint 2 helped us move from brainstorming toward a defined project. Our next step is to finalize the tech stack and begin development."
        }
      ]
    },
    {
      "id": "elevator-pitch",
      "title": "Elevator Pitch",
      "group": "Product and delivery",
      "date": "October 1, 2026",
      "summary": "Early pitch for the intended seller workflow.",
      "blocks": [
        {
          "kind": "heading",
          "text": "Pitch",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Resellio is a proposed tool that helps a seller turn a product photo into a listing. The planned workflow identifies the brand, model, and relevant specifications, searches for comparable items, suggests a price where the evidence supports it, and generates a title and description for the seller to review. The goal is to reduce the time sellers spend identifying, researching, pricing, and describing items."
        }
      ]
    },
    {
      "id": "gardening-exercise",
      "title": "Gardening Exercise",
      "group": "Unrelated",
      "date": "Fall 2026",
      "summary": "Class exercise comparing effort estimates for gardening-app features.",
      "blocks": [
        {
          "kind": "table",
          "rows": [
            [
              "Feature",
              "User goal",
              "Estimated effort",
              "Reasoning"
            ],
            [
              "Watering Reminder Meme",
              "Make watering reminders more fun with a meme.",
              "2",
              "Timer and meme database."
            ],
            [
              "Plant Whisperer",
              "Play motivational quotes for plants.",
              "3",
              "A button retrieves a quote from a database and plays it through a speaker."
            ],
            [
              "Sprout Congratulatory Message",
              "Celebrate when a plant first sprouts.",
              "8",
              "The camera detects a new sprout."
            ],
            [
              "Weed Alert",
              "Identify weeds and alert the gardener.",
              "9",
              "The camera distinguishes weeds from plants before sending an alert."
            ],
            [
              "Plant Karaoke",
              "Play a song to match a plant’s mood.",
              "3",
              "A button selects and plays a song from a directory based on the assigned mood."
            ],
            [
              "Daily Plant Talk Reminder",
              "Remember to talk to plants every day.",
              "1",
              "Daily timer."
            ],
            [
              "Garden Gnome Tips",
              "Learn from humorous gardening tips.",
              "2",
              "A button retrieves tips or facts from a database."
            ],
            [
              "Pest Patrol Alerts",
              "Get an alert with humor when pests are detected.",
              "9",
              "Camera detection and a notification system."
            ],
            [
              "Plant Personality",
              "Give plants quirky personalities.",
              "3",
              "Store assigned personality values in plant records."
            ],
            [
              "Garden Brag",
              "Share gardening accomplishments with friends.",
              "13",
              "Server storage and friend features."
            ],
            [
              "Seed Detective",
              "Recognize seeds so the gardener can name them.",
              "8",
              "Camera recognition."
            ]
          ]
        }
      ]
    },
    {
      "id": "product-backlog",
      "title": "Product Backlog",
      "group": "Product and delivery",
      "date": "October 1, 2026",
      "summary": "18 original stories across three themes and seven epics, including MVP and later-release ideas.",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Project Backlog"
        },
        {
          "kind": "heading",
          "text": "Theme 1: Object Recognition Camera System",
          "level": 3
        },
        {
          "kind": "heading",
          "text": "Epic 1: Camera and Object Recognition",
          "level": 3
        },
        {
          "kind": "heading",
          "text": "Story 1.1: Camera Viewfinder",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want to take pictures directly through the application so that I can quickly scan an item."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Implement a camera interface with a live viewfinder and capture button."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Allow users to preview, retake, and upload photographs."
        },
        {
          "kind": "heading",
          "text": "Story 1.2: AI Image Analysis",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want the system to analyze multiple photographs so that it can identify the item accurately."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Connect the application to a computer vision model through an API."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Send one or more photographs to the model and retrieve product identification results."
        },
        {
          "kind": "heading",
          "text": "Story 1.3: Product Information Categorization",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want the detected product information automatically organized so that it can be used to create a listing."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Extract product information such as brand, model, category, color, and specifications."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Convert the extracted information into a standardized data format."
        },
        {
          "kind": "heading",
          "text": "Story 1.4: Transfer Product Data",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want identified product information automatically transferred to the listing system so that I do not have to enter it manually."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Create a backend interface to transfer categorized product information."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Validate the information and pass it to the pricing and listing pipeline."
        },
        {
          "kind": "heading",
          "text": "Epic 2: Bulk Scanning",
          "level": 3
        },
        {
          "kind": "heading",
          "text": "Story 2.1: Scan Multiple Items",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a frequent seller, I want to scan several products in one session so that I can create listings more efficiently."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Allow users to create separate image groups for multiple items."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Process each item independently through the recognition pipeline."
        },
        {
          "kind": "heading",
          "text": "Story 2.2: Bulk Processing Queue",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a frequent seller, I want to track multiple items being processed so that I can review them as they become available."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Develop a queue for processing multiple products."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Display processing status and results for each item."
        },
        {
          "kind": "heading",
          "text": "Theme 2: Product Pricing and Listing Generation",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: Determine an appropriate selling price and automatically generate marketplace-ready listings."
        },
        {
          "kind": "heading",
          "text": "Epic 3: Market Research and Pricing",
          "level": 3
        },
        {
          "kind": "heading",
          "text": "Story 3.1: Comparable Product Search",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want the system to research similar products so that I can understand their current market value."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Integrate an available marketplace API or comparable-sales data source."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Search for matching products using the identified brand, model, category, and condition."
        },
        {
          "kind": "heading",
          "text": "Story 3.2: Price Recommendation",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want a recommended selling price so that I do not have to research pricing manually."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Develop a pricing algorithm using comparable market data."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Generate a recommended price or price range and display supporting comparisons."
        },
        {
          "kind": "heading",
          "text": "Epic 4: Automated Listing Generation",
          "level": 3
        },
        {
          "kind": "heading",
          "text": "Story 4.1: Generate Product Listing",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want the system to automatically generate a complete listing so that I can avoid writing descriptions manually."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Use the product information to generate a title, description, category, and specifications."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Combine the generated content with the recommended selling price."
        },
        {
          "kind": "heading",
          "text": "Story 4.2: Review Listing",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want to preview the listing before publishing so that I can verify its accuracy."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Create a listing preview interface containing photographs, title, description, and price."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Display the extracted information and flag missing or uncertain details."
        },
        {
          "kind": "heading",
          "text": "Story 4.3: Modify Listing",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want to edit the generated information so that I can correct mistakes or change the selling price."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Make listing fields editable."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Save changes and update the listing preview."
        },
        {
          "kind": "heading",
          "text": "Story 4.4: Cancel Listing",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want to cancel a generated listing so that I am not required to publish unwanted listings."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Add a cancel/discard option to the listing interface."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Require confirmation before permanently discarding an unsaved listing."
        },
        {
          "kind": "heading",
          "text": "Epic 5: Marketplace Integration",
          "level": 3
        },
        {
          "kind": "heading",
          "text": "Story 5.1: Publish Listing",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want to confirm a completed listing and publish it to a supported marketplace so that I can avoid entering the information again."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Integrate an authorized marketplace API for listing creation."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Submit the approved listing and display publication success or failure."
        },
        {
          "kind": "heading",
          "text": "Story 5.2: Export Listing",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want to export my generated listing so that I can use it on marketplaces without supported publishing APIs."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Generate an exportable listing containing product details, price, and photographs."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Provide options to copy or download the listing information."
        },
        {
          "kind": "heading",
          "text": "Theme 3: User Accounts and Seller Management",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Goal: Allow sellers to manage their accounts, generated listings, and previous work."
        },
        {
          "kind": "heading",
          "text": "Epic 6: Account System",
          "level": 3
        },
        {
          "kind": "heading",
          "text": "Story 6.1: Account Registration and Login",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want to create an account so that my listings and information can be saved securely."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Implement account registration, login, and logout using a secure authentication service."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Create user records and associate saved listings with their owners."
        },
        {
          "kind": "heading",
          "text": "Story 6.2: User Profile",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want to manage my account information so that I can personalize my selling experience."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Create a basic profile management interface."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Save user preferences such as preferred marketplace and listing defaults."
        },
        {
          "kind": "heading",
          "text": "Epic 7: Listing Management",
          "level": 3
        },
        {
          "kind": "heading",
          "text": "Story 7.1: Save Draft Listings",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want to save unfinished listings so that I can return to them later."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Store draft listings and their associated product information in a database."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Allow users to reopen and continue editing saved drafts."
        },
        {
          "kind": "heading",
          "text": "Story 7.2: Listing History",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "As a seller, I want to view previously generated listings so that I can track what I have created."
        },
        {
          "kind": "paragraph",
          "text": "Task 1: Create a dashboard displaying saved, exported, and published listings."
        },
        {
          "kind": "paragraph",
          "text": "Task 2: Implement filtering and viewing of individual listing details."
        }
      ]
    },
    {
      "id": "rice-prioritization",
      "title": "RICE Prioritization",
      "group": "Project management",
      "date": "Fall 2026",
      "summary": "Estimated reach, impact, confidence, and effort for 11 proposed features.",
      "blocks": [
        {
          "kind": "heading",
          "text": "RICE Prioritization Method",
          "level": 3
        },
        {
          "kind": "heading",
          "text": "Purpose",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "Resellio aims to help sellers turn item photographs into marketplace listings using computer vision, comparable-market research, pricing recommendations, and generative AI."
        },
        {
          "kind": "paragraph",
          "text": "We will use RICE to compare planned features, protect the core MVP, and decide where to focus limited development time."
        },
        {
          "kind": "heading",
          "text": "RICE Method",
          "level": 4
        },
        {
          "kind": "heading",
          "text": "RICE Score = (Reach × Impact × Confidence) ÷ Effort",
          "level": 3
        },
        {
          "kind": "table",
          "rows": [
            [
              "Factor",
              "Definition",
              "Measurement"
            ],
            [
              "Reach",
              "Number of users expected to benefit during the selected period.",
              "Users per month"
            ],
            [
              "Impact",
              "Expected benefit to each affected user.",
              "3 = massive, 2 = high, 1 = medium, 0.5 = low, 0.25 = minimal"
            ],
            [
              "Confidence",
              "Confidence in the reach, impact, and effort estimates.",
              "Percentage entered as a decimal"
            ],
            [
              "Effort",
              "Combined work needed to implement, integrate, and test the feature.",
              "Person-weeks"
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "A person-week represents one person’s full-time work for one week. For our student team, elapsed calendar time will depend on actual availability."
        },
        {
          "kind": "heading",
          "text": "Planning Assumptions",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "These scores are estimates, not measured customer results or completed development work."
        },
        {
          "kind": "list",
          "items": [
            "We assume an illustrative group of 100 active sellers per month to make reach estimates comparable.",
            "Core workflow features are expected to serve most sellers.",
            "Bulk scanning and direct publishing are expected to serve smaller groups.",
            "Confidence is lower where recognition quality, external data access, or marketplace integration remains uncertain.",
            "Effort represents incremental work on each feature, assuming its prerequisites exist. Shared setup work should be estimated separately."
          ],
          "ordered": false
        },
        {
          "kind": "heading",
          "text": "Proposed RICE Scores",
          "level": 4
        },
        {
          "kind": "table",
          "rows": [
            [
              "Rank",
              "Feature",
              "Reach",
              "Impact",
              "Confidence",
              "Effort",
              "RICE Score"
            ],
            [
              "1",
              "Single-item photo upload",
              "100",
              "3",
              "90%",
              "2",
              "135.0"
            ],
            [
              "2",
              "Listing review, editing, and uncertainty confirmation",
              "100",
              "2",
              "90%",
              "2",
              "90.0"
            ],
            [
              "3",
              "Generic listing export/copy",
              "80",
              "2",
              "90%",
              "2",
              "72.0"
            ],
            [
              "4",
              "AI listing generation",
              "100",
              "3",
              "70%",
              "3",
              "70.0"
            ],
            [
              "5",
              "Product recognition and structured data",
              "100",
              "3",
              "60%",
              "4",
              "45.0"
            ],
            [
              "6",
              "Comparable-product search",
              "100",
              "3",
              "50%",
              "4",
              "37.5"
            ],
            [
              "7",
              "Market-based price recommendation",
              "100",
              "2",
              "70%",
              "4",
              "35.0"
            ],
            [
              "8",
              "Multiple photographs per item",
              "60",
              "2",
              "70%",
              "3",
              "28.0"
            ],
            [
              "9",
              "Accounts, saved drafts, and listing history",
              "60",
              "2",
              "70%",
              "5",
              "16.8"
            ],
            [
              "10",
              "Direct publishing to one marketplace",
              "60",
              "2",
              "40%",
              "6",
              "8.0"
            ],
            [
              "11",
              "Bulk scanning and processing queue",
              "25",
              "2",
              "50%",
              "5",
              "5.0"
            ]
          ]
        },
        {
          "kind": "heading",
          "text": "Example calculation — AI listing generation",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "(100 × 3 × 0.70) ÷ 3 = 70.0"
        },
        {
          "kind": "heading",
          "text": "Reasoning Behind the Estimates",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "Photo upload enables the entire workflow and has relatively clear implementation requirements."
        },
        {
          "kind": "paragraph",
          "text": "Review and editing help sellers correct inaccurate identification or generated content. Confirmation should address uncertain or missing details, while editing remains available to users."
        },
        {
          "kind": "paragraph",
          "text": "Generic export provides a usable output before direct marketplace publishing is available."
        },
        {
          "kind": "paragraph",
          "text": "Listing generation delivers a major part of the product’s value by reducing writing effort. Its reliability depends on accurate product information and controls against invented details."
        },
        {
          "kind": "paragraph",
          "text": "Recognition and structured data are essential prerequisites. Their lower confidence reflects uncertainty about identifying exact models and returning consistent information."
        },
        {
          "kind": "paragraph",
          "text": "Comparable search and pricing provide market evidence for recommendations. Access to suitable data and matching genuinely comparable products require early investigation."
        },
        {
          "kind": "paragraph",
          "text": "Multiple photographs may improve recognition, particularly when labels or model numbers are not visible in the first image. Its priority should increase if testing shows single-image recognition is inadequate."
        },
        {
          "kind": "paragraph",
          "text": "Accounts and history support repeat use but do not need to block the first technical proof of concept."
        },
        {
          "kind": "paragraph",
          "text": "Direct publishing and bulk scanning add convenience but introduce integration complexity or serve a smaller initial audience."
        },
        {
          "kind": "heading",
          "text": "Recommended Development Sequence",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "RICE rank does not automatically determine implementation order. Dependencies and technical risks also affect sequencing."
        },
        {
          "kind": "list",
          "items": [
            "Establish the foundation: repository, development environment, frontend/backend connection, and photo upload.",
            "Prove recognition: return validated product data and let users correct uncertain results.",
            "Prove market-data access: investigate comparable sources early, then implement search and pricing.",
            "Complete the core workflow: generate listings, support review/editing, and provide generic export.",
            "Expand based on evidence: add multiple images, persistence, direct publishing, and bulk processing as justified."
          ],
          "ordered": false
        },
        {
          "kind": "paragraph",
          "text": "Although recognition and comparable search score below some simpler features, they should be tested early because the product depends on their feasibility."
        },
        {
          "kind": "heading",
          "text": "Review Process",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "At each sprint-planning meeting, Team Green should:"
        },
        {
          "kind": "list",
          "items": [
            "Replace assumptions with prototype results, user feedback, and actual development effort.",
            "Recalculate scores when scope or external-service access changes.",
            "Split large feature groups into smaller user stories before sprint commitment.",
            "Record why dependencies, security requirements, or risk reduction justify working outside the numerical ranking."
          ],
          "ordered": false
        },
        {
          "kind": "paragraph",
          "text": "RICE will provide a consistent basis for discussion while the team retains responsibility for the final priorities."
        }
      ]
    },
    {
      "id": "raci-matrix-proposals",
      "title": "RACI Matrix Proposals",
      "group": "Project management",
      "date": "October 8, 2026",
      "summary": "Three approaches the team considered for assigning work.",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "RACI Matrix Exercise"
        },
        {
          "kind": "paragraph",
          "text": "Identify two potential ways to set up a RACI chart."
        },
        {
          "kind": "paragraph",
          "text": "Good evening, Our group came up with three potential methods to set up a RACI chart."
        },
        {
          "kind": "paragraph",
          "text": "One method is using SWOT to determine strengths and assign tasks using that info."
        },
        {
          "kind": "paragraph",
          "text": "The second method having the spring lead assumes command and assigning tasks via third party tools, such as jira."
        },
        {
          "kind": "paragraph",
          "text": "The third method is self assigning via third party tools such as jira."
        },
        {
          "kind": "paragraph",
          "text": "Our final decision is on the next doc."
        }
      ]
    },
    {
      "id": "raci-matrix",
      "title": "RACI Matrix",
      "group": "Project management",
      "date": "October 22, 2026",
      "summary": "Proposed epic-level assignments with anonymous participant labels.",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Matrix Method Reasoning"
        },
        {
          "kind": "paragraph",
          "text": "Team Green will organize its RACI matrix around the major epics in the product backlog. Each epic represents a substantial functional area of the AI-powered selling pipeline and therefore provides a logical level at which to assign long-term responsibility and accountability."
        },
        {
          "kind": "paragraph",
          "text": "We selected an epic-based RACI rather than organizing responsibilities around individual stories or tasks because epics should remain relatively stable throughout the two-semester project. Individual stories and tasks will change as the product develops and as the team progresses through different sprints. Jira will be used to assign those smaller pieces of work, while the RACI matrix will define the team's broader and longer-term ownership."
        },
        {
          "kind": "paragraph",
          "text": "The approach also connects directly to Team Green's SWOT analysis. The team identified scope creep as a weakness, so assigning one accountable owner to each epic provides a clear person responsible for protecting the requirements and scope of that workstream. The team also identified having only one member with significant AI/ML experience as a weakness. Rather than assigning all AI work exclusively to that person, the RACI can pair the AI specialist with other responsible developers so that knowledge is transferred across the team."
        },
        {
          "kind": "paragraph",
          "text": "Because the product consists of several connected systems, the RACI also helps manage dependencies."
        },
        {
          "kind": "paragraph",
          "text": "Epic ownership encourages broader software-engineering experience."
        },
        {
          "kind": "paragraph",
          "text": "Each epic has a defined owner, but the Consulted roles ensure that information is passed correctly between connected areas."
        },
        {
          "kind": "paragraph",
          "text": "Stories and tasks are too granular for long-term RACI ownership."
        },
        {
          "kind": "paragraph",
          "text": "If the RACI were based on individual tasks, Team Green would need to continuously rebuild the matrix."
        },
        {
          "kind": "paragraph",
          "text": "Proposed Team Green RACI Matrix"
        },
        {
          "kind": "paragraph",
          "text": "This is an example distribution that will be continually adjusted based on each team's ongoing performance."
        },
        {
          "kind": "table",
          "rows": [
            [
              "Epic",
              "Member 1",
              "Member 2",
              "Member 3",
              "Member 4"
            ],
            [
              "Camera & Object Recognition",
              "R",
              "C",
              "A",
              "I"
            ],
            [
              "Bulk Scanning",
              "C",
              "A",
              "R",
              "I"
            ],
            [
              "Market Research & Pricing",
              "C",
              "I",
              "R",
              "A"
            ],
            [
              "Automated Listing Generation",
              "A",
              "R",
              "C",
              "I"
            ],
            [
              "Marketplace Integration",
              "R",
              "C",
              "I",
              "A"
            ],
            [
              "Account System",
              "A",
              "R",
              "I",
              "C"
            ],
            [
              "Listing Management",
              "C",
              "R",
              "A",
              "I"
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "RACI Role Definitions Recap"
        },
        {
          "kind": "table",
          "rows": [
            [
              "Role",
              "Meaning",
              "Team Green Application"
            ],
            [
              "R — Responsible",
              "Performs or coordinates the work.",
              "Actively develops, tests, researches, or implements the epic."
            ],
            [
              "A — Accountable",
              "Ultimately owns the result.",
              "Ensures the epic satisfies requirements, acceptance criteria, and scope."
            ],
            [
              "C — Consulted",
              "Provides input before decisions are made.",
              "Provides technical expertise or information because another epic depends on the work."
            ],
            [
              "I — Informed",
              "Receives updates about progress and decisions.",
              "Needs awareness of the epic but does not participate in every decision."
            ]
          ]
        },
        {
          "kind": "paragraph",
          "text": "Notes:"
        },
        {
          "kind": "paragraph",
          "text": "The most important distinction is between Responsible and Accountable. The Responsible member performs the work, while the Accountable member owns the final result. Accountability does not mean that person must personally complete every task."
        }
      ]
    },
    {
      "id": "risk-matrix",
      "title": "RCI Potential Risks / Risk Matrix",
      "group": "Project management",
      "date": "October 13, 2026",
      "summary": "Ten planning risks in cause, risk, and impact format with proposed responses.",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "RCI Potential Risks"
        },
        {
          "kind": "paragraph",
          "text": "Come up with 10 potential risks regarding the project."
        },
        {
          "kind": "list",
          "items": [
            "Computer vision may fall short",
            "Unexpected API charges",
            "Incorrect item identification and buyer confidence",
            "Information security",
            "Managing availability and workloads",
            "Single point of failure",
            "Underestimating amount of work required",
            "Marketability / not enough of a differentiator between other products",
            "Data or source-code loss",
            "Underestimating monetary costs"
          ],
          "ordered": true
        },
        {
          "kind": "paragraph",
          "text": "Rewrite risks in CRI (Cause Risk Impact ) format."
        },
        {
          "kind": "list",
          "items": [
            "Due to inexperience with camera vision, our intended camera vision may not function properly. Which will result in delays due to requiring additional training.",
            "Due to billing misconfiguration, API cost overrun may happen, which will result in exceeding API budget.",
            "Due to Camera vision not recognizing an item, an object might be misrepresented. Which will result in lowered confidence.",
            "Due to improper security practices or vulnerabilities in the application, user or account information may be exposed, which will result in security incidents, loss of trust, or potential compliance concerns.",
            "Due to improper security practices or vulnerabilities in the application, user or account information may be exposed, which will result in security incidents, loss of trust, or potential compliance concerns.",
            "Due to critical knowledge or responsibilities being concentrated with one team member, a single point of failure may occur, which will result in delays if that member becomes unavailable.",
            "Due to underestimating the complexity and amount of work required, the team may not complete planned features on schedule, which will result in scope reduction, missed deadlines, or reduced product quality.",
            "Due to existing products we can try fixing the flaws they are not focusing on which will result in a better product.",
            "Due to repository misconfiguration, accidental deletion, or poor version-control practices, project data or source code may be lost, which will result in rework, delays, or loss of development progress.",
            "Due to underestimating infrastructure, API, cloud, hosting, or software costs, total project expenses may exceed expectations, which will result in budget limitations or the need to reduce planned functionality."
          ],
          "ordered": true
        },
        {
          "kind": "paragraph",
          "text": "Risk Matrix"
        },
        {
          "kind": "table",
          "rows": [
            [
              "#",
              "Risk",
              "Probability",
              "Impact",
              "Risk Score",
              "Priority",
              "Proposed Mitigation"
            ],
            [
              "1",
              "Due to inexperience with computer vision, the intended camera vision system may not function properly, resulting in development delays and additional training requirements.",
              "0.65",
              "0.85",
              "0.55",
              "High",
              "Begin computer-vision testing early, create a proof of concept, research multiple models/APIs, identify an alternate recognition method."
            ],
            [
              "2",
              "Due to billing misconfiguration, API cost overruns may occur, resulting in exceeding the API budget.",
              "0.35",
              "0.7",
              "0.25",
              "Medium",
              "Ensure we configure API spending limits, usage alerts, quotas, and development/test limits before production use."
            ],
            [
              "3",
              "Due to computer vision incorrectly recognizing an item, an object may be misrepresented, resulting in reduced customer confidence and inaccurate listings.",
              "0.6",
              "0.8",
              "0.48",
              "High",
              "Display confidence scores, allow users to review/edit identified information, and require confirmation before publishing a listing."
            ],
            [
              "4",
              "Due to improper security practices or vulnerabilities in the application, user or account information may be exposed, resulting in security incidents, loss of trust, or compliance concerns.",
              "0.3",
              "0.9",
              "0.27",
              "Medium",
              "Use secure authentication methods, proper encryption, least-privilege permissions, secure API-key storage, dependency updates, and security testing."
            ],
            [
              "5",
              "Due to limited team availability and competing responsibilities, manpower resources may not be allocated effectively, resulting in missed deadlines or incomplete project work.",
              "0.65",
              "0.75",
              "0.49",
              "High",
              "Use sprint planning, Jira assignments, regular meetings, workload balancing, and early communication when deadlines may be missed."
            ],
            [
              "6",
              "Due to critical knowledge or responsibilities being concentrated with one team member, a single point of failure may occur, resulting in delays if that member becomes unavailable.",
              "0.5",
              "0.8",
              "0.4",
              "Medium",
              "Cross-train team members, document important systems, use code reviews, and ensure at least two members understand each critical component."
            ],
            [
              "7",
              "Due to underestimating the complexity and amount of work required, the team may not complete planned features on schedule, resulting in scope reduction, missed deadlines, or reduced product quality.",
              "0.75",
              "0.85",
              "0.64",
              "High",
              "Maintain a clearly defined MVP, estimate work during sprint planning, prioritize core features, and move nonessential features to the future backlog."
            ],
            [
              "8",
              "Due to existing competing products, Team Green's product may not provide enough differentiation, resulting in reduced marketability or user interest.",
              "0.55",
              "0.65",
              "0.36",
              "Medium",
              "Analyze competing products, identify weaknesses or missing features, and focus the product on areas where competitors provide a poor or incomplete experience."
            ],
            [
              "9",
              "Due to repository misconfiguration, accidental deletion, or poor version-control practices, project data or source code may be lost, resulting in rework, delays, or loss of development progress.",
              "0.25",
              "0.85",
              "0.21",
              "Low",
              "Use GitHub with protected branches, pull requests, regular commits, backups, access controls, and documented repository procedures."
            ],
            [
              "10",
              "Due to underestimating infrastructure, API, cloud, hosting, or software costs, total project expenses may exceed expectations, resulting in budget limitations or reduced functionality.",
              "0.45",
              "0.6",
              "0.27",
              "Medium",
              "Estimate expected costs early, prioritize identifying free/student tiers, monitor usage, establish a project budget, and identify lower-cost alternatives."
            ]
          ]
        }
      ]
    },
    {
      "id": "week-3-retro",
      "title": "Week 3 Retro",
      "group": "Project management",
      "date": "October 20, 2026",
      "summary": "Historical reflection on forming the team, clarifying roles, and starting a prototype.",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "We believe we are in the forming stage."
        },
        {
          "kind": "paragraph",
          "text": "Here some reasons we are in the forming stage:"
        },
        {
          "kind": "paragraph",
          "text": "Haven't defined specific roles, delegation has not been required yet."
        },
        {
          "kind": "paragraph",
          "text": "Main work has not started/identified."
        },
        {
          "kind": "paragraph",
          "text": "We believe the thing missing to get us to the next stage is our main workload is still undefined."
        },
        {
          "kind": "paragraph",
          "text": "We should start the process of getting our MVP up and running."
        },
        {
          "kind": "paragraph",
          "text": "We intend to identify our tech stack, our languages were going to use, and start prototyping"
        },
        {
          "kind": "paragraph",
          "text": "We should stop delaying development while waiting for every part of the project to be completely defined. Some decisions can be refined as development progresses."
        },
        {
          "kind": "paragraph",
          "text": "We should continue holding regular weekly meetings, communicating openly, and listening to feedback from all team members."
        }
      ]
    },
    {
      "id": "sprint-4-retro",
      "title": "Sprint 4 Retro",
      "group": "Project management",
      "date": "October 19–30, 2026",
      "summary": "Historical reflection on beginning the MVP, acting on feedback, and deciding incrementally.",
      "blocks": [
        {
          "kind": "heading",
          "text": "Start",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "We should start the process of getting our MVP up and running."
        },
        {
          "kind": "paragraph",
          "text": "We intend to identify our tech stack, our languages were going to use, and start prototyping"
        },
        {
          "kind": "paragraph",
          "text": "Action our feedback"
        },
        {
          "kind": "heading",
          "text": "Stop",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "We should stop delaying development while waiting for every part of the project to be completely defined. Some decisions can be refined as development progresses."
        },
        {
          "kind": "heading",
          "text": "Continue",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "We should continue holding regular weekly meetings, communicating openly, and listening to feedback from all team members."
        }
      ]
    },
    {
      "id": "presentation-retrospective",
      "title": "Presentation Retrospective",
      "group": "Project management",
      "date": "Fall 2026",
      "summary": "Team feedback after Presentation 1, including the business and technical balance and rehearsal needs.",
      "blocks": [
        {
          "kind": "heading",
          "text": "What the team observed",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "The team estimated Presentation 1 was 70% business and 30% technical."
        },
        {
          "kind": "heading",
          "text": "Ideas for the final presentation",
          "level": 3
        },
        {
          "kind": "list",
          "items": [
            "Open with a stronger hook.",
            "Explain the implementation plan and business case more clearly.",
            "Prepare together and run at least one full rehearsal.",
            "Apply the lessons from public-speaking class.",
            "Show the synthetic personas as ideal customer profiles for discussion.",
            "Keep the key information on the slides and switch away only when the evidence requires it."
          ],
          "ordered": false
        }
      ]
    },
    {
      "id": "synthetic-personas",
      "title": "Synthetic Personas",
      "group": "Product and delivery",
      "date": "Fall 2026",
      "summary": "Four fictional seller profiles, a primary journey, stakeholders, and a proposed validation plan.",
      "blocks": [
        {
          "kind": "heading",
          "text": "Purpose and intended audience",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "Resellio is designed to help people turn photos of used items into marketplace listings. Our primary audience is people who sell items online occasionally and need help identifying an item, choosing a price, or writing the listing. Frequent resellers are a secondary audience whose needs can inform later features."
        },
        {
          "kind": "paragraph",
          "text": "These personas are hypothetical profiles based on Team Green’s problem statement and product backlog. They help us decide what to build first and what to test with real sellers."
        },
        {
          "kind": "heading",
          "text": "The first-time seller",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "The first-time seller wants to sell a used game console. He knows the brand, but several versions look alike, and he’s unsure which one he owns. Today, he compares photos online and looks for a model number on the console."
        },
        {
          "kind": "paragraph",
          "text": "Product need. Show a suggested identification, flag uncertain details, and let the first-time seller confirm or correct them before generating the listing."
        },
        {
          "kind": "paragraph",
          "text": "User story. As a first-time seller, I want to verify or correct the suggested model so I can describe my item accurately."
        },
        {
          "kind": "heading",
          "text": "The seller who wants a fair price",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "The price-focused seller is selling a cordless drill. He knows the model and searches marketplace listings himself. Prices are hard to compare because some listings include a battery and charger while others are for the drill alone."
        },
        {
          "kind": "paragraph",
          "text": "Product need. Show similar items and the details that affect price, such as condition and included accessories. Label asking prices and completed-sale prices clearly when those data are available."
        },
        {
          "kind": "paragraph",
          "text": "User story. As a seller deciding what to charge, I want to see the comparable items behind the price recommendation so I can judge whether it fits my drill."
        },
        {
          "kind": "heading",
          "text": "The seller who values convenience",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "The convenience-focused seller is clearing out unused household items. She starts with a stand mixer. She usually takes a photo and then puts off posting the item because she still has to write the title and description."
        },
        {
          "kind": "paragraph",
          "text": "Product need. Generate an editable draft from the item details and make it easy to copy or export once she’s happy with it."
        },
        {
          "kind": "paragraph",
          "text": "User story. As a seller clearing out unused items, I want an editable listing draft so I can post it without writing the description from scratch."
        },
        {
          "kind": "heading",
          "text": "The frequent reseller",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "The frequent reseller sells secondhand items regularly. They take photos in batches and track unfinished listings in a spreadsheet. When several items are in progress, it’s easy to lose track of which photos and prices belong to each listing."
        },
        {
          "kind": "paragraph",
          "text": "Product need. Keep each item’s photos and draft together so the frequent reseller can resume unfinished work. Bulk scanning could save time once the single-item workflow is working."
        },
        {
          "kind": "paragraph",
          "text": "User story. As a frequent reseller, I want to reopen unfinished listings with their photos and details intact so I can finish each one without repeating my research."
        },
        {
          "kind": "heading",
          "text": "Primary seller journey",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "The first-time seller uploads a photo of his console. Resellio recognizes the console family and flags the exact model as uncertain. the first-time seller checks the label and corrects the model. Resellio finds comparable listings and suggests a price. the first-time seller reviews the generated title and description, adds that he’s including a controller, and copies the draft to post."
        },
        {
          "kind": "paragraph",
          "text": "If Resellio finds too few relevant comparisons, it explains why it can’t recommend a reliable price. the first-time seller can enter his own price and still finish the listing. A rare trading card with few matches for the exact edition is another way to test this fallback."
        },
        {
          "kind": "heading",
          "text": "Other stakeholders",
          "level": 4
        },
        {
          "kind": "table",
          "rows": [
            [
              "Stakeholder",
              "What matters to them"
            ],
            [
              "Buyers",
              "Accurate model, condition, and accessory details help them decide whether to buy."
            ],
            [
              "Marketplace operators",
              "Required fields and publishing rules affect how Resellio can export or publish listings."
            ],
            [
              "Team Green and the course instructor",
              "The backlog, prototype, and test results show how the team chose its scope and what it has demonstrated."
            ]
          ]
        },
        {
          "kind": "heading",
          "text": "How the personas shape the MVP",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "The three occasional seller profiles define the first usable workflow: upload one item, check its details, review available price evidence, and create an editable listing that can be copied or exported. This scope lets the team test the entire seller journey with a single item. the frequent reseller’s needs inform later work such as saved drafts, listing history, and bulk scanning. Direct marketplace publishing can follow when the team has a stable listing format and access to a supported marketplace integration."
        },
        {
          "kind": "heading",
          "text": "Validation plan",
          "level": 4
        },
        {
          "kind": "paragraph",
          "text": "Ask a small group of real sellers to bring a used item and try creating a listing without coaching. Record whether they complete the draft, where they hesitate, and what they correct. Use what we observe to update the personas and prioritize the backlog."
        },
        {
          "kind": "table",
          "rows": [
            [
              "Assumption",
              "What we’ll observe",
              "How it could change the backlog"
            ],
            [
              "Sellers notice when the item identification is uncertain.",
              "Can they find and correct a wrong model?",
              "Make the uncertain field and correction step easier to find."
            ],
            [
              "Price comparisons help sellers choose what to charge.",
              "Can they explain which listings match their item and why?",
              "Improve how we filter or display comparable listings."
            ],
            [
              "A generated draft makes listing easier.",
              "Which fields do sellers rewrite, and can they finish without help?",
              "Improve the draft fields that require the most rework."
            ],
            [
              "Frequent sellers need to resume work across items.",
              "Can they return to the right draft and match its photos to the item?",
              "Use the result to decide when saved drafts and bulk scanning belong on the roadmap."
            ]
          ]
        }
      ]
    },
    {
      "id": "sprint-5-retro",
      "title": "Sprint 5 Retro",
      "group": "Project management",
      "date": "November 2–13, 2026",
      "summary": "Historical reflections and proposed next steps during Sprint 5.",
      "blocks": [
        {
          "kind": "heading",
          "text": "Start",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "We should start the process of getting our MVP up and running."
        },
        {
          "kind": "paragraph",
          "text": "We intend to identify our tech stack, our languages were going to use, and start prototyping"
        },
        {
          "kind": "paragraph",
          "text": "Action our feedback"
        },
        {
          "kind": "heading",
          "text": "Stop",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "We should stop delaying development while waiting for every part of the project to be completely defined. Some decisions can be refined as development progresses."
        },
        {
          "kind": "heading",
          "text": "Continue",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "We should continue holding regular weekly meetings, communicating openly, and listening to feedback from all team members."
        },
        {
          "kind": "paragraph",
          "text": "We should continue doing retrospectives to identify improvements/weaknesses."
        }
      ]
    },
    {
      "id": "presentation-2-preparation",
      "title": "Presentation 2 Preparation",
      "group": "Project management",
      "date": "Fall 2026",
      "summary": "Early checklist and outline for Presentation 2. See Presentations for the later final talk plan.",
      "blocks": [
        {
          "kind": "paragraph",
          "text": "Presentation 2 Preparation"
        },
        {
          "kind": "paragraph",
          "text": "Identify what we need to do for presentation"
        },
        {
          "kind": "paragraph",
          "text": "Show the fictional seller profiles, using a screenshot or a static HTML display if helpful."
        },
        {
          "kind": "paragraph",
          "text": "Gather screenshots of work that is available to demonstrate."
        },
        {
          "kind": "paragraph",
          "text": "Rehearse within the assigned time."
        },
        {
          "kind": "paragraph",
          "text": "Update jira with:"
        },
        {
          "kind": "paragraph",
          "text": "Record completed work with accurate dates."
        },
        {
          "kind": "paragraph",
          "text": "Schedule next-term work in weekly increments."
        },
        {
          "kind": "paragraph",
          "text": "Track presentation and prototype preparation."
        },
        {
          "kind": "paragraph",
          "text": "Proof of concept"
        },
        {
          "kind": "paragraph",
          "text": "Implementation details were still open when these notes were written."
        },
        {
          "kind": "heading",
          "text": "Basic Outline",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "Title and introductions"
        },
        {
          "kind": "list",
          "items": [
            "What Resellio is",
            "Problem statement",
            "Intended audience and synthetic seller profiles",
            "Minimum viable product (MVP)",
            "Proof of concept (POC)",
            "RACI roles and supporting screenshot",
            "Risk assessment and supporting screenshot",
            "Jira walkthrough and supporting screenshot",
            "Architecture overview and component flowchart",
            "Conclusion and questions"
          ],
          "ordered": true
        }
      ]
    },
    {
      "id": "sprint-6-retro",
      "title": "Sprint 6 Retro",
      "group": "Project management",
      "date": "November 16–27, 2026",
      "summary": "Historical reflections recorded for Sprint 6, including the need to start the MVP and continue team routines.",
      "blocks": [
        {
          "kind": "heading",
          "text": "Start",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "We should start the process of getting our MVP up and running."
        },
        {
          "kind": "paragraph",
          "text": "We intend to identify our tech stack, our languages were going to use, and start prototyping"
        },
        {
          "kind": "paragraph",
          "text": "Action our feedback"
        },
        {
          "kind": "heading",
          "text": "Stop",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "We should stop delaying development while waiting for every part of the project to be completely defined. Some decisions can be refined as development progresses."
        },
        {
          "kind": "heading",
          "text": "Continue",
          "level": 3
        },
        {
          "kind": "paragraph",
          "text": "We should continue holding regular weekly meetings, communicating openly, and listening to feedback from all team members."
        },
        {
          "kind": "paragraph",
          "text": "We should continue doing retrospectives to identify improvements/weaknesses."
        }
      ]
    }
  ]
};
