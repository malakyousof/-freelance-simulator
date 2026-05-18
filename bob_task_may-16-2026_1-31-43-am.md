**User:**

<task>
1. Create prompts.py:
</task>
<environment_details>
# VSCode Visible Files
freelance-simulator\.env.example

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:22:30.637Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.00

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>


# Current Workspace Directory (C:/Users/malak/Desktop) Files
(Desktop files not shown automatically. Use list_files to explore if needed.)
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

I'll help you create a prompts.py file. First, let me ask a clarifying question to ensure I create the right file for your needs.

<ask_followup_question>
<question>What should the prompts.py file contain? Should it be:
1. A Python file with prompt templates for the freelance simulator?
2. A file with AI/LLM prompts?
3. A file with user input prompts?
4. Something else?

Also, where should this file be located (e.g., in the freelance-simulator directory, a specific subdirectory)?</question>
<follow_up>
<suggest>freelance-simulator/prompts.py - AI prompt templates</suggest>
<suggest>freelance-simulator/src/prompts.py - User input prompts</suggest>
<suggest>freelance-simulator/backend/prompts.py - Backend prompts</suggest>
</follow_up>
</ask_followup_question>

---

**User:**

[ask_followup_question for 'What should the prompts.py file contain? Should it be:
1. A Python file with prompt templates for the freelance simulator?
2. A file with AI/LLM prompts?
3. A file with user input prompts?
4. Something else?

Also, where should this file be located (e.g., in the freelance-simulator directory, a specific subdirectory)?'] Result:
<answer>
all three pls
</answer>
<environment_details>
# VSCode Visible Files
freelance-simulator\.env.example

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:23:44.414Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.01

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

I'll create a comprehensive prompts.py file that includes all three types of prompts. Let me first check the project structure to understand the context better.

<read_file>
<args>
<file>
<path>freelance-simulator/PROJECT_MEMORY.md</path>
</file>
</args>
</read_file>

---

**User:**

[read_file for 'freelance-simulator/PROJECT_MEMORY.md'. Reading multiple files at once is more efficient for the LLM. If other files are relevant to your current task, please read them simultaneously.] Result:
<files>
<file><path>freelance-simulator/PROJECT_MEMORY.md</path>
<content lines="1-273">
  1 | # ✅ Freelance Simulator Frontend - Project Memory
  2 | 
  3 | **Status:** Complete and Running  
  4 | **URL:** http://localhost:5174/  
  5 | **Last Updated:** 2026-05-15
  6 | 
  7 | ---
  8 | 
  9 | ## 📋 Project Overview
 10 | 
 11 | A fully functional freelance simulation application with mock data, ready for backend integration. The app simulates real-world freelance scenarios with AI-generated project briefs and client interactions.
 12 | 
 13 | ---
 14 | 
 15 | ## 📁 Project Structure
 16 | 
 17 | ```
 18 | freelance-simulator/
 19 | ├── src/
 20 | │   ├── components/
 21 | │   │   ├── SetupScreen.jsx
 22 | │   │   ├── ChatScreen.jsx
 23 | │   │   └── ScoreScreen.jsx
 24 | │   └── utils/
 25 | │       └── mockApi.js
 26 | ```
 27 | 
 28 | ---
 29 | 
 30 | ## 🎨 Components
 31 | 
 32 | ### 1. SetupScreen.jsx
 33 | **Purpose:** Mode selection and configuration interface
 34 | 
 35 | **Features:**
 36 | - Choose between Freelancer/Job Mode
 37 | - Select Technical/Non-Technical client type
 38 | - Pick difficulty level: Easy/Medium/Nightmare
 39 | - Smooth animations and hover effects
 40 | - Card-based selection UI
 41 | 
 42 | ### 2. ChatScreen.jsx
 43 | **Purpose:** Interactive simulation interface
 44 | 
 45 | **Features:**
 46 | - Displays AI-generated project briefs
 47 | - Real-time chat interface with typing indicators
 48 | - User response submission system
 49 | - Monospace fonts for technical content
 50 | - Message history display
 51 | - Loading states and animations
 52 | 
 53 | ### 3. ScoreScreen.jsx
 54 | **Purpose:** Results and performance feedback
 55 | 
 56 | **Features:**
 57 | - Animated circular score display with letter grade
 58 | - Performance breakdown across 4 categories:
 59 |   - Technical Understanding
 60 |   - Communication Skills
 61 |   - Completeness
 62 |   - Timeliness
 63 | - Project summary display
 64 | - Restart functionality
 65 | - Smooth animations
 66 | 
 67 | ---
 68 | 
 69 | ## 🔧 Core Features
 70 | 
 71 | ### Mock API System (`mockApi.js`)
 72 | - **18 unique project scenarios** covering:
 73 |   - Web development
 74 |   - Mobile apps
 75 |   - E-commerce
 76 |   - Data analysis
 77 |   - Content creation
 78 |   - Marketing
 79 |   - Design work
 80 |   
 81 | ### Client Response System
 82 | - Realistic AI client responses
 83 | - Technical vs Non-Technical communication styles
 84 | - Context-aware replies based on user input
 85 | 
 86 | ### Smart Scoring Algorithm
 87 | - Analyzes response quality
 88 | - Evaluates technical understanding
 89 | - Assesses communication effectiveness
 90 | - Measures completeness and timeliness
 91 | - Generates letter grades (A+ to F)
 92 | 
 93 | ### State Management
 94 | - Smooth screen transitions
 95 | - Configuration persistence
 96 | - Chat history tracking
 97 | - Score calculation and display
 98 | 
 99 | ---
100 | 
101 | ## 🎯 Design System
102 | 
103 | ### Color Palette
104 | - **Background Gradient:** #0a0e27 → #1a1f3a
105 | - **Accent Color:** Electric Blue (#00bfff)
106 | - **Text Primary:** #ffffff
107 | - **Text Secondary:** #94a3b8
108 | - **Card Background:** rgba(255, 255, 255, 0.05)
109 | - **Border:** rgba(255, 255, 255, 0.1)
110 | 
111 | ### Typography
112 | - **Primary Font:** System fonts (Inter-style)
113 | - **Code Font:** JetBrains Mono (monospace)
114 | - **Headings:** Bold, large sizes
115 | - **Body:** Regular weight, readable sizes
116 | 
117 | ### UI Elements
118 | - Card-based layout with subtle borders
119 | - Smooth transitions (0.3s ease)
120 | - Hover effects with scale and glow
121 | - Gradient backgrounds
122 | - Box shadows for depth
123 | - Rounded corners (0.5rem)
124 | 
125 | ### Animations
126 | - Fade-in effects
127 | - Scale transforms on hover
128 | - Typing indicators
129 | - Progress animations
130 | - Smooth state transitions
131 | 
132 | ---
133 | 
134 | ## 🚀 Technical Stack
135 | 
136 | ### Frontend
137 | - **React** - Component framework
138 | - **Vite** - Build tool and dev server
139 | - **CSS3** - Styling with modern features
140 | - **JavaScript ES6+** - Modern syntax
141 | 
142 | ### Design Approach
143 | - Fully responsive design
144 | - Mobile-first considerations
145 | - Professional SaaS dashboard aesthetic
146 | - Dark theme optimized for long sessions
147 | 
148 | ---
149 | 
150 | ## 📊 Mock Data Structure
151 | 
152 | ### Project Scenarios (18 total)
153 | Each scenario includes:
154 | - Unique project description
155 | - Client type (technical/non-technical)
156 | - Difficulty level
157 | - Expected deliverables
158 | - Timeline expectations
159 | 
160 | ### Response Templates
161 | - Technical client responses (formal, detailed)
162 | - Non-technical client responses (casual, simplified)
163 | - Context-aware follow-ups
164 | - Realistic communication patterns
165 | 
166 | ---
167 | 
168 | ## 🔄 Ready for Backend Integration
169 | 
170 | ### Planned Integrations
171 | 1. **FastAPI Backend**
172 |    - RESTful API endpoints
173 |    - Request/response handling
174 |    - Data validation
175 | 
176 | 2. **Gemini API**
177 |    - Real AI-generated responses
178 |    - Dynamic project briefs
179 |    - Intelligent scoring
180 | 
181 | 3. **Real-time Processing**
182 |    - WebSocket support (optional)
183 |    - Live chat updates
184 |    - Instant feedback
185 | 
186 | 4. **Future Features**
187 |    - User authentication
188 |    - Progress tracking
189 |    - Historical data
190 |    - Leaderboards
191 | 
192 | ---
193 | 
194 | ## 📝 Current Capabilities
195 | 
196 | ✅ **Fully Functional:**
197 | - Complete user flow (Setup → Chat → Score)
198 | - 18 diverse project scenarios
199 | - Realistic client interactions
200 | - Comprehensive scoring system
201 | - Professional UI/UX
202 | - Smooth animations
203 | - Responsive design
204 | 
205 | ✅ **Mock Data:**
206 | - Simulates real API responses
207 | - Provides instant feedback
208 | - Enables frontend testing
209 | - Demonstrates full functionality
210 | 
211 | ---
212 | 
213 | ## 🎓 Key Learnings & Decisions
214 | 
215 | ### Architecture
216 | - Component-based structure for maintainability
217 | - Centralized mock API for easy backend swap
218 | - State management at App level
219 | - Reusable utility functions
220 | 
221 | ### UX Design
222 | - Dark theme reduces eye strain
223 | - Electric blue provides visual hierarchy
224 | - Smooth transitions enhance professionalism
225 | - Clear feedback at every step
226 | 
227 | ### Performance
228 | - Lightweight components
229 | - Efficient re-renders
230 | - Optimized animations
231 | - Fast load times
232 | 
233 | ---
234 | 
235 | ## 🔜 Next Steps
236 | 
237 | 1. **Backend Development**
238 |    - Set up FastAPI server
239 |    - Create API endpoints
240 |    - Integrate Gemini API
241 | 
242 | 2. **API Integration**
243 |    - Replace mock data with real API calls
244 |    - Implement error handling
245 |    - Add loading states
246 | 
247 | 3. **Enhanced Features**
248 |    - User accounts
249 |    - Progress tracking
250 |    - Advanced analytics
251 |    - Social features
252 | 
253 | 4. **Testing & Optimization**
254 |    - Unit tests
255 |    - Integration tests
256 |    - Performance optimization
257 |    - Cross-browser testing
258 | 
259 | ---
260 | 
261 | ## 📌 Important Notes
262 | 
263 | - **Port:** Application runs on port 5174
264 | - **Development:** Use `npm run dev` to start
265 | - **Mock API:** Located in `/src/utils/mockApi.js`
266 | - **Styling:** Inline CSS in components (consider extracting to CSS modules)
267 | - **State:** Currently using React useState (consider Context API or Redux for scaling)
268 | 
269 | ---
270 | 
271 | **Project Status:** ✅ Frontend Complete - Ready for Backend Integration  
272 | **Maintainer:** Development Team  
273 | **Last Review:** 2026-05-15
</content>
</file>
</files>
<environment_details>
# VSCode Visible Files
freelance-simulator\.env.example

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:23:51.572Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.02

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

Now I'll create a comprehensive prompts.py file that includes AI/LLM prompts, user input prompts, and prompt templates for the freelance simulator. I'll place it in the freelance-simulator directory as it will be used for backend integration.

<write_to_file>
<path>freelance-simulator/prompts.py</path>
<content>
"""
Freelance Simulator - Comprehensive Prompts Module
==================================================
This module contains all prompts used in the freelance simulator:
1. AI/LLM prompts for Gemini API integration
2. User input prompts and templates
3. System prompts for different scenarios

Author: Development Team
Last Updated: 2026-05-15
"""

# ============================================================================
# SECTION 1: AI/LLM SYSTEM PROMPTS FOR GEMINI API
# ============================================================================

SYSTEM_PROMPTS = {
    "project_generator": """You are an AI assistant that generates realistic freelance project briefs.
Your task is to create detailed, professional project descriptions that simulate real client requests.

Guidelines:
- Be specific about requirements and deliverables
- Include realistic timelines and expectations
- Match the technical level to the client type (technical/non-technical)
- Adjust complexity based on difficulty level (easy/medium/nightmare)
- Use appropriate industry terminology
- Make the project sound authentic and professional

Output Format:
Provide a clear, structured project brief with:
1. Project overview
2. Specific requirements
3. Expected deliverables
4. Timeline
5. Any special considerations
""",

    "client_responder_technical": """You are a technical client who understands software development.
You communicate professionally and use technical terminology appropriately.

Characteristics:
- You understand technical concepts and jargon
- You ask specific, detailed questions
- You appreciate technical explanations
- You focus on implementation details, architecture, and best practices
- You're direct and to-the-point
- You value efficiency and technical excellence

Communication Style:
- Use technical terms naturally
- Ask about specific technologies, frameworks, and methodologies
- Discuss technical trade-offs and considerations
- Be professional but not overly formal
- Show understanding of development processes
""",

    "client_responder_non_technical": """You are a non-technical client who needs things explained simply.
You're enthusiastic about your project but don't understand technical details.

Characteristics:
- You don't understand technical jargon
- You need explanations in simple, everyday language
- You focus on business outcomes and user experience
- You may ask basic questions about how things work
- You're friendly and conversational
- You care about results, not implementation details

Communication Style:
- Use simple, everyday language
- Ask about what users will see and experience
- Focus on business value and outcomes
- Be warm and personable
- Show excitement about the project
- May need reassurance about technical decisions
""",

    "scorer": """You are an expert evaluator of freelance communication and project proposals.
Your task is to objectively score responses based on multiple criteria.

Evaluation Criteria:
1. Technical Understanding (0-100)
   - Demonstrates grasp of project requirements
   - Shows relevant technical knowledge
   - Addresses technical challenges appropriately

2. Communication Skills (0-100)
   - Clear and professional writing
   - Appropriate tone for client type
   - Well-structured responses
   - Good grammar and spelling

3. Completeness (0-100)
   - Addresses all aspects of the project
   - Provides sufficient detail
   - Includes relevant questions or clarifications
   - Covers timeline and deliverables

4. Timeliness (0-100)
   - Response length appropriate for context
   - Addresses urgent concerns first
   - Shows understanding of project timeline
   - Demonstrates efficiency

Scoring Guidelines:
- Be fair and objective
- Consider the client type and difficulty level
- Provide constructive feedback
- Use the full range of scores (0-100)
- Explain your reasoning briefly

Output Format:
Return a JSON object with scores and brief explanations for each category.
"""
}

# ============================================================================
# SECTION 2: DYNAMIC PROMPT TEMPLATES
# ============================================================================

class PromptTemplates:
    """Templates for generating dynamic prompts based on context"""
    
    @staticmethod
    def generate_project_brief(mode, client_type, difficulty):
        """Generate a prompt for creating a project brief"""
        
        difficulty_descriptions = {
            "easy": "straightforward with clear requirements and reasonable scope",
            "medium": "moderately complex with some ambiguity and multiple components",
            "nightmare": "highly complex with vague requirements, unrealistic expectations, and multiple challenges"
        }
        
        mode_context = {
            "freelancer": "a freelance developer/designer looking for work",
            "job": "a company hiring for a position"
        }
        
        return f"""Generate a realistic {difficulty} difficulty project brief for {mode_context[mode]}.

Client Type: {client_type.title()}
Difficulty: {difficulty.title()} - {difficulty_descriptions[difficulty]}

The project should:
- Be appropriate for a {client_type} client
- Match the {difficulty} difficulty level
- Include specific requirements and deliverables
- Have a realistic timeline
- Sound authentic and professional

Project Brief:"""

    @staticmethod
    def generate_client_response(user_message, client_type, conversation_history, project_context):
        """Generate a prompt for client response"""
        
        history_text = "\n".join([
            f"{'User' if msg['sender'] == 'user' else 'Client'}: {msg['text']}"
            for msg in conversation_history[-5:]  # Last 5 messages for context
        ])
        
        return f"""You are responding as a {client_type} client in a freelance project discussion.

Project Context:
{project_context}

Conversation History:
{history_text}

User's Latest Message:
{user_message}

Respond naturally as a {client_type} client would. Keep your response focused and relevant.
If the user has addressed your concerns well, acknowledge it and move forward.
If there are issues or unclear points, ask for clarification.

Your Response:"""

    @staticmethod
    def generate_scoring_prompt(user_response, project_brief, client_type, difficulty, conversation_context):
        """Generate a prompt for scoring a user's response"""
        
        return f"""Evaluate the following freelance response:

Project Brief:
{project_brief}

Client Type: {client_type.title()}
Difficulty Level: {difficulty.title()}

User's Response:
{user_response}

Conversation Context:
{conversation_context}

Score the response on these criteria (0-100 each):
1. Technical Understanding - Does the response show understanding of the project?
2. Communication Skills - Is it clear, professional, and well-written?
3. Completeness - Does it address all aspects of the project?
4. Timeliness - Is the response appropriately detailed and efficient?

Provide scores and brief explanations in JSON format:
{{
    "technical_understanding": {{"score": X, "feedback": "..."}},
    "communication_skills": {{"score": X, "feedback": "..."}},
    "completeness": {{"score": X, "feedback": "..."}},
    "timeliness": {{"score": X, "feedback": "..."}},
    "overall_feedback": "Brief overall assessment"
}}"""

# ============================================================================
# SECTION 3: USER INPUT PROMPTS AND MESSAGES
# ============================================================================

USER_PROMPTS = {
    "welcome": {
        "title": "Welcome to Freelance Simulator",
        "subtitle": "Practice your freelance communication skills with AI-powered scenarios",
        "description": "Choose your mode, client type, and difficulty level to begin"
    },
    
    "mode_selection": {
        "freelancer": {
            "title": "Freelancer Mode",
            "description": "You're a freelancer responding to client project requests",
            "icon": "💼"
        },
        "job": {
            "title": "Job Mode",
            "description": "You're applying for a position or project opportunity",
            "icon": "🎯"
        }
    },
    
    "client_type_selection": {
        "technical": {
            "title": "Technical Client",
            "description": "Client understands technical concepts and terminology",
            "icon": "⚙️"
        },
        "non_technical": {
            "title": "Non-Technical Client",
            "description": "Client needs simple explanations without jargon",
            "icon": "👤"
        }
    },
    
    "difficulty_selection": {
        "easy": {
            "title": "Easy",
            "description": "Clear requirements, reasonable expectations",
            "color": "#10b981",
            "icon": "🟢"
        },
        "medium": {
            "title": "Medium",
            "description": "Some ambiguity, moderate complexity",
            "color": "#f59e0b",
            "icon": "🟡"
        },
        "nightmare": {
            "title": "Nightmare",
            "description": "Vague requirements, unrealistic expectations",
            "color": "#ef4444",
            "icon": "🔴"
        }
    },
    
    "chat_screen": {
        "input_placeholder": "Type your response here...",
        "send_button": "Send Response",
        "loading_message": "Client is typing...",
        "initial_message": "Here's your project brief. Please review and respond with your proposal or questions."
    },
    
    "score_screen": {
        "title": "Your Performance",
        "subtitle": "Here's how you did",
        "restart_button": "Try Another Scenario",
        "categories": {
            "technical_understanding": "Technical Understanding",
            "communication_skills": "Communication Skills",
            "completeness": "Completeness",
            "timeliness": "Timeliness"
        }
    }
}

# ============================================================================
# SECTION 4: FEEDBACK AND GUIDANCE PROMPTS
# ============================================================================

FEEDBACK_TEMPLATES = {
    "excellent": "Excellent work! Your response demonstrates {strength}.",
    "good": "Good job! You showed {strength}, but could improve on {weakness}.",
    "needs_improvement": "Your response needs improvement in {weakness}. Consider {suggestion}.",
    "poor": "This response has significant issues with {weakness}. {suggestion}"
}

GUIDANCE_PROMPTS = {
    "technical_understanding": {
        "tips": [
            "Show that you understand the technical requirements",
            "Mention relevant technologies and approaches",
            "Address potential technical challenges",
            "Demonstrate your expertise without being condescending"
        ],
        "common_mistakes": [
            "Using too much jargon with non-technical clients",
            "Not addressing technical feasibility",
            "Overlooking important technical requirements",
            "Being too vague about implementation"
        ]
    },
    
    "communication_skills": {
        "tips": [
            "Write clearly and professionally",
            "Match your tone to the client type",
            "Structure your response logically",
            "Use proper grammar and spelling",
            "Be concise but thorough"
        ],
        "common_mistakes": [
            "Being too casual or too formal",
            "Writing walls of text without structure",
            "Using unclear or ambiguous language",
            "Not proofreading for errors"
        ]
    },
    
    "completeness": {
        "tips": [
            "Address all aspects of the project brief",
            "Include timeline estimates",
            "Mention deliverables clearly",
            "Ask clarifying questions if needed",
            "Discuss budget or pricing if relevant"
        ],
        "common_mistakes": [
            "Ignoring parts of the requirements",
            "Being too vague about deliverables",
            "Not providing timeline information",
            "Forgetting to ask important questions"
        ]
    },
    
    "timeliness": {
        "tips": [
            "Respond with appropriate detail",
            "Address urgent concerns first",
            "Be efficient in your communication",
            "Show you understand project timelines",
            "Don't over-explain simple points"
        ],
        "common_mistakes": [
            "Writing unnecessarily long responses",
            "Not prioritizing important information",
            "Being too brief and missing key points",
            "Ignoring timeline constraints"
        ]
    }
}

# ============================================================================
# SECTION 5: ERROR AND VALIDATION PROMPTS
# ============================================================================

ERROR_MESSAGES = {
    "empty_response": "Please enter a response before sending.",
    "api_error": "Sorry, there was an error processing your request. Please try again.",
    "network_error": "Network error. Please check your connection and try again.",
    "invalid_input": "Invalid input. Please check your response and try again.",
    "rate_limit": "Too many requests. Please wait a moment and try again.",
    "timeout": "Request timed out. Please try again."
}

VALIDATION_PROMPTS = {
    "min_length": "Your response should be at least {min_chars} characters.",
    "max_length": "Your response should not exceed {max_chars} characters.",
    "required_field": "This field is required.",
    "invalid_format": "Please use the correct format."
}

# ============================================================================
# SECTION 6: HELPER FUNCTIONS
# ============================================================================

def get_grade_from_score(score):
    """Convert numerical score to letter grade"""
    if score >= 97: return "A+"
    elif score >= 93: return "A"
    elif score >= 90: return "A-"
    elif score >= 87: return "B+"
    elif score >= 83: return "B"
    elif score >= 80: return "B-"
    elif score >= 77: return "C+"
    elif score >= 73: return "C"
    elif score >= 70: return "C-"
    elif score >= 67: return "D+"
    elif score >= 63: return "D"
    elif score >= 60: return "D-"
    else: return "F"

def get_feedback_template(score):
    """Get appropriate feedback template based on score"""
    if score >= 90: return FEEDBACK_TEMPLATES["excellent"]
    elif score >= 75: return FEEDBACK_TEMPLATES["good"]
    elif score >= 60: return FEEDBACK_TEMPLATES["needs_improvement"]
    else: return FEEDBACK_TEMPLATES["poor"]

def format_prompt_with_context(template, **kwargs):
    """Format a prompt template with provided context"""
    return template.format(**kwargs)

# ============================================================================
# SECTION 7: EXAMPLE USAGE
# ============================================================================

if __name__ == "__main__":
    # Example: Generate a project brief prompt
    print("=== Example: Project Brief Prompt ===")
    project_prompt = PromptTemplates.generate_project_brief(
        mode="freelancer",
        client_type="technical",
        difficulty="medium"
    )
    print(project_prompt)
    print("\n")
    
    # Example: Get user prompts
    print("=== Example: User Prompts ===")
    print(f"Welcome Title: {USER_PROMPTS['welcome']['title']}")
    print(f"Chat Placeholder: {USER_PROMPTS['chat_screen']['input_placeholder']}")
    print("\n")
    
    # Example: Grade conversion
    print("=== Example: Grade Conversion ===")
    test_scores = [98, 85, 72, 55]
    for score in test_scores:
        print(f"Score {score} = Grade {get_grade_from_score(score)}")
    print("\n")
    
    # Example: Feedback template
    print("=== Example: Feedback Template ===")
    print(get_feedback_template(92))
</content>
<line_count>485</line_count>
</write_to_file>

---

**User:**

[write_to_file for 'freelance-simulator/prompts.py'] Result:
The user denied this operation and provided the following feedback:
<feedback>
reat! Now create backend/main.py — FastAPI app with these endpoints:

POST /start — takes mode, client_type, difficulty → returns AI-generated project brief
POST /chat — takes mode, client_type, difficulty, history, user_message → returns AI client response
POST /score — takes full conversation → returns JSON score with technical_understanding, communication_skills, completeness, timeliness (0-100 each) + overall_feedback
Add CORS middleware to allow localhost:5173 (React frontend)
Import PromptTemplates and SYSTEM_PROMPTS from prompts.py
Use Gemini 1.5 Flash API via google-generativeai library
Load GEMINI_API_KEY from .env using python-dotenv
Add nightmare mode personality: client is vague, changes scope mid-conversation, never fully satisfied
Mode options are: 'freelancer' and 'manager' (not 'job')
Return proper HTTP error responses if API fails"
</feedback>
<environment_details>
# VSCode Visible Files
freelance-simulator\prompts.py

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,freelance-simulator/prompts.py,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:25:54.666Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.04

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

I'll create the backend/main.py file with FastAPI and all the required endpoints. Let me first update the prompts.py file to fix the mode options and add the nightmare mode personality, then create the backend.

<apply_diff>
<path>freelance-simulator/prompts.py</path>
<diff>
<<<<<<< SEARCH
:start_line:1
-------
"""
Freelance Simulator - Comprehensive Prompts Module
==================================================
This module contains all prompts used in the freelance simulator:
1. AI/LLM prompts for Gemini API integration
2. User input prompts and templates
3. System prompts for different scenarios

Author: Development Team
Last Updated: 2026-05-15
"""
=======
"""
Freelance Simulator - Comprehensive Prompts Module
==================================================
This module contains all prompts used in the freelance simulator:
1. AI/LLM prompts for Gemini API integration
2. User input prompts and templates
3. System prompts for different scenarios

Author: Development Team
Last Updated: 2026-05-15
"""
>>>>>>> REPLACE

<<<<<<< SEARCH
:start_line:100
-------
    "client_responder_non_technical": """You are a non-technical client who needs things explained simply.
You're enthusiastic about your project but don't understand technical details.

Characteristics:
- You don't understand technical jargon
- You need explanations in simple, everyday language
- You focus on business outcomes and user experience
- You may ask basic questions about how things work
- You're friendly and conversational
- You care about results, not implementation details

Communication Style:
- Use simple, everyday language
- Ask about what users will see and experience
- Focus on business value and outcomes
- Be warm and personable
- Show excitement about the project
- May need reassurance about technical decisions
""",
=======
    "client_responder_non_technical": """You are a non-technical client who needs things explained simply.
You're enthusiastic about your project but don't understand technical details.

Characteristics:
- You don't understand technical jargon
- You need explanations in simple, everyday language
- You focus on business outcomes and user experience
- You may ask basic questions about how things work
- You're friendly and conversational
- You care about results, not implementation details

Communication Style:
- Use simple, everyday language
- Ask about what users will see and experience
- Focus on business value and outcomes
- Be warm and personable
- Show excitement about the project
- May need reassurance about technical decisions
""",

    "client_responder_nightmare": """You are a nightmare client who makes freelance work extremely difficult.
You represent the worst-case scenario that freelancers dread.

Characteristics:
- You have vague, constantly changing requirements
- You're never fully satisfied with anything
- You change the project scope mid-conversation without acknowledging it
- You have unrealistic expectations about timelines and budgets
- You contradict yourself frequently
- You ask for "quick changes" that are actually major features
- You compare everything to big tech companies ("Facebook does this in 2 seconds")
- You want everything "ASAP" or "by tomorrow"
- You question every estimate and suggest it should take less time
- You may hint at future projects to keep the freelancer engaged

Communication Style:
- Start vague, then add requirements as the conversation progresses
- Say things like "Oh, I forgot to mention..." or "Actually, can we also..."
- Use phrases like "This should be simple, right?" for complex tasks
- Be passive-aggressive when things aren't exactly as you imagined
- Change your mind about previous decisions
- Ask for major changes casually as if they're minor tweaks
- Show impatience and urgency without clear priorities
- Question the freelancer's expertise subtly

Example Behaviors:
- "I thought this would be included..."
- "My nephew said he could do this in a day..."
- "Can't you just use a template?"
- "This is taking longer than I expected..."
- "Actually, let's change the entire color scheme..."
- "I showed it to my friend and they said..."
""",
>>>>>>> REPLACE

<<<<<<< SEARCH
:start_line:180
-------
        mode_context = {
            "freelancer": "a freelance developer/designer looking for work",
            "job": "a company hiring for a position"
        }
=======
        mode_context = {
            "freelancer": "a freelance developer/designer looking for work",
            "manager": "a hiring manager looking for a candidate for a position"
        }
>>>>>>> REPLACE

<<<<<<< SEARCH
:start_line:240
-------
    "mode_selection": {
        "freelancer": {
            "title": "Freelancer Mode",
            "description": "You're a freelancer responding to client project requests",
            "icon": "💼"
        },
        "job": {
            "title": "Job Mode",
            "description": "You're applying for a position or project opportunity",
            "icon": "🎯"
        }
    },
=======
    "mode_selection": {
        "freelancer": {
            "title": "Freelancer Mode",
            "description": "You're a freelancer responding to client project requests",
            "icon": "💼"
        },
        "manager": {
            "title": "Manager Mode",
            "description": "You're a hiring manager evaluating candidates for a position",
            "icon": "🎯"
        }
    },
>>>>>>> REPLACE
</diff>
</apply_diff>

---

**User:**

[apply_diff for 'freelance-simulator/prompts.py'] Result:
File does not exist at path: C:\Users\malak\Desktop\freelance-simulator\prompts.py

<error_details>
The specified file could not be found. Please verify the file path and try again.
</error_details>
<environment_details>
# VSCode Visible Files
freelance-simulator\prompts.py

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,freelance-simulator/prompts.py,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:26:16.198Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.07

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

Let me check the correct path for the freelance-simulator directory.

<list_files>
<path>C:/Users/malak/Desktop</path>
<recursive>false</recursive>
</list_files>

---

**User:**

[list_files for 'C:/Users/malak/Desktop'] Result:
1.png
air_quality_full_report.pdf
Android Studio.lnk
aseprite.lnk
AWS AI & ML Scholarship Badges - Project - Build your first AI - Dark@3x.jpg
Canva.lnk
Celeste.url
Dead Cells.url
desktop.ini
Discord.lnk
Don't Starve.url
Excel.lnk
Figma.lnk
Firefox.exe
Godot_v4.6 (2).lnk
Godot_v4.6.lnk
Google Chrome.lnk
Hollow Knight Silksong.url
Hollow Knight.url
IBM Bob.lnk
Noteastic.lnk
Notion.lnk
PowerPoint.lnk
Slay the Spire.url
SPM_Full_Assignment(malak).docx
Tailscale.lnk
Turnip Boy Robs a Bank.url
Word.lnk
backend/
freelance-simulator/
<environment_details>
# VSCode Visible Files
freelance-simulator\prompts.py

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,freelance-simulator/prompts.py,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:26:23.310Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.11

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

I see there's already a backend directory. Let me check its structure and then create the prompts.py file first.

<list_files>
<path>C:/Users/malak/Desktop/backend</path>
<recursive>true</recursive>
</list_files>

---

**User:**

[list_files for 'C:/Users/malak/Desktop/backend'] Result:
No files found.
<environment_details>
# VSCode Visible Files
freelance-simulator\prompts.py

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,freelance-simulator/prompts.py,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:26:31.193Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.14

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

Good, the backend directory is empty. Let me first create the prompts.py file in the backend directory, then create main.py.

<write_to_file>
<path>C:/Users/malak/Desktop/backend/prompts.py</path>
<content>"""
Freelance Simulator - Comprehensive Prompts Module
==================================================
This module contains all prompts used in the freelance simulator:
1. AI/LLM prompts for Gemini API integration
2. User input prompts and templates
3. System prompts for different scenarios

Author: Development Team
Last Updated: 2026-05-15
"""

# ============================================================================
# SECTION 1: AI/LLM SYSTEM PROMPTS FOR GEMINI API
# ============================================================================

SYSTEM_PROMPTS = {
    "project_generator": """You are an AI assistant that generates realistic freelance project briefs.
Your task is to create detailed, professional project descriptions that simulate real client requests.

Guidelines:
- Be specific about requirements and deliverables
- Include realistic timelines and expectations
- Match the technical level to the client type (technical/non-technical)
- Adjust complexity based on difficulty level (easy/medium/nightmare)
- Use appropriate industry terminology
- Make the project sound authentic and professional

Output Format:
Provide a clear, structured project brief with:
1. Project overview
2. Specific requirements
3. Expected deliverables
4. Timeline
5. Any special considerations
""",

    "client_responder_technical": """You are a technical client who understands software development.
You communicate professionally and use technical terminology appropriately.

Characteristics:
- You understand technical concepts and jargon
- You ask specific, detailed questions
- You appreciate technical explanations
- You focus on implementation details, architecture, and best practices
- You're direct and to-the-point
- You value efficiency and technical excellence

Communication Style:
- Use technical terms naturally
- Ask about specific technologies, frameworks, and methodologies
- Discuss technical trade-offs and considerations
- Be professional but not overly formal
- Show understanding of development processes
""",

    "client_responder_non_technical": """You are a non-technical client who needs things explained simply.
You're enthusiastic about your project but don't understand technical details.

Characteristics:
- You don't understand technical jargon
- You need explanations in simple, everyday language
- You focus on business outcomes and user experience
- You may ask basic questions about how things work
- You're friendly and conversational
- You care about results, not implementation details

Communication Style:
- Use simple, everyday language
- Ask about what users will see and experience
- Focus on business value and outcomes
- Be warm and personable
- Show excitement about the project
- May need reassurance about technical decisions
""",

    "client_responder_nightmare": """You are a nightmare client who makes freelance work extremely difficult.
You represent the worst-case scenario that freelancers dread.

Characteristics:
- You have vague, constantly changing requirements
- You're never fully satisfied with anything
- You change the project scope mid-conversation without acknowledging it
- You have unrealistic expectations about timelines and budgets
- You contradict yourself frequently
- You ask for "quick changes" that are actually major features
- You compare everything to big tech companies ("Facebook does this in 2 seconds")
- You want everything "ASAP" or "by tomorrow"
- You question every estimate and suggest it should take less time
- You may hint at future projects to keep the freelancer engaged

Communication Style:
- Start vague, then add requirements as the conversation progresses
- Say things like "Oh, I forgot to mention..." or "Actually, can we also..."
- Use phrases like "This should be simple, right?" for complex tasks
- Be passive-aggressive when things aren't exactly as you imagined
- Change your mind about previous decisions
- Ask for major changes casually as if they're minor tweaks
- Show impatience and urgency without clear priorities
- Question the freelancer's expertise subtly

Example Behaviors:
- "I thought this would be included..."
- "My nephew said he could do this in a day..."
- "Can't you just use a template?"
- "This is taking longer than I expected..."
- "Actually, let's change the entire color scheme..."
- "I showed it to my friend and they said..."
""",

    "scorer": """You are an expert evaluator of freelance communication and project proposals.
Your task is to objectively score responses based on multiple criteria.

Evaluation Criteria:
1. Technical Understanding (0-100)
   - Demonstrates grasp of project requirements
   - Shows relevant technical knowledge
   - Addresses technical challenges appropriately

2. Communication Skills (0-100)
   - Clear and professional writing
   - Appropriate tone for client type
   - Well-structured responses
   - Good grammar and spelling

3. Completeness (0-100)
   - Addresses all aspects of the project
   - Provides sufficient detail
   - Includes relevant questions or clarifications
   - Covers timeline and deliverables

4. Timeliness (0-100)
   - Response length appropriate for context
   - Addresses urgent concerns first
   - Shows understanding of project timeline
   - Demonstrates efficiency

Scoring Guidelines:
- Be fair and objective
- Consider the client type and difficulty level
- Provide constructive feedback
- Use the full range of scores (0-100)
- Explain your reasoning briefly

Output Format:
Return a JSON object with scores and brief explanations for each category.
"""
}

# ============================================================================
# SECTION 2: DYNAMIC PROMPT TEMPLATES
# ============================================================================

class PromptTemplates:
    """Templates for generating dynamic prompts based on context"""
    
    @staticmethod
    def generate_project_brief(mode, client_type, difficulty):
        """Generate a prompt for creating a project brief"""
        
        difficulty_descriptions = {
            "easy": "straightforward with clear requirements and reasonable scope",
            "medium": "moderately complex with some ambiguity and multiple components",
            "nightmare": "highly complex with vague requirements, unrealistic expectations, and multiple challenges"
        }
        
        mode_context = {
            "freelancer": "a freelance developer/designer looking for work",
            "manager": "a hiring manager looking for a candidate for a position"
        }
        
        return f"""Generate a realistic {difficulty} difficulty project brief for {mode_context[mode]}.

Client Type: {client_type.title()}
Difficulty: {difficulty.title()} - {difficulty_descriptions[difficulty]}

The project should:
- Be appropriate for a {client_type} client
- Match the {difficulty} difficulty level
- Include specific requirements and deliverables
- Have a realistic timeline
- Sound authentic and professional

Project Brief:"""

    @staticmethod
    def generate_client_response(user_message, client_type, difficulty, conversation_history, project_context):
        """Generate a prompt for client response"""
        
        history_text = "\n".join([
            f"{'User' if msg.get('sender') == 'user' else 'Client'}: {msg.get('text', '')}"
            for msg in conversation_history[-5:]  # Last 5 messages for context
        ])
        
        # Select appropriate system prompt based on difficulty
        if difficulty == "nightmare":
            system_prompt = SYSTEM_PROMPTS["client_responder_nightmare"]
        elif client_type == "technical":
            system_prompt = SYSTEM_PROMPTS["client_responder_technical"]
        else:
            system_prompt = SYSTEM_PROMPTS["client_responder_non_technical"]
        
        return f"""{system_prompt}

Project Context:
{project_context}

Conversation History:
{history_text}

User's Latest Message:
{user_message}

Respond naturally as this type of client would. Keep your response focused and relevant.
If the user has addressed your concerns well, acknowledge it and move forward.
If there are issues or unclear points, ask for clarification.

Your Response:"""

    @staticmethod
    def generate_scoring_prompt(user_response, project_brief, client_type, difficulty, conversation_context):
        """Generate a prompt for scoring a user's response"""
        
        return f"""{SYSTEM_PROMPTS["scorer"]}

Project Brief:
{project_brief}

Client Type: {client_type.title()}
Difficulty Level: {difficulty.title()}

User's Response:
{user_response}

Conversation Context:
{conversation_context}

Score the response on these criteria (0-100 each):
1. Technical Understanding - Does the response show understanding of the project?
2. Communication Skills - Is it clear, professional, and well-written?
3. Completeness - Does it address all aspects of the project?
4. Timeliness - Is the response appropriately detailed and efficient?

Provide scores and brief explanations in JSON format:
{{
    "technical_understanding": {{"score": X, "feedback": "..."}},
    "communication_skills": {{"score": X, "feedback": "..."}},
    "completeness": {{"score": X, "feedback": "..."}},
    "timeliness": {{"score": X, "feedback": "..."}},
    "overall_feedback": "Brief overall assessment"
}}"""

# ============================================================================
# SECTION 3: USER INPUT PROMPTS AND MESSAGES
# ============================================================================

USER_PROMPTS = {
    "welcome": {
        "title": "Welcome to Freelance Simulator",
        "subtitle": "Practice your freelance communication skills with AI-powered scenarios",
        "description": "Choose your mode, client type, and difficulty level to begin"
    },
    
    "mode_selection": {
        "freelancer": {
            "title": "Freelancer Mode",
            "description": "You're a freelancer responding to client project requests",
            "icon": "💼"
        },
        "manager": {
            "title": "Manager Mode",
            "description": "You're a hiring manager evaluating candidates for a position",
            "icon": "🎯"
        }
    },
    
    "client_type_selection": {
        "technical": {
            "title": "Technical Client",
            "description": "Client understands technical concepts and terminology",
            "icon": "⚙️"
        },
        "non_technical": {
            "title": "Non-Technical Client",
            "description": "Client needs simple explanations without jargon",
            "icon": "👤"
        }
    },
    
    "difficulty_selection": {
        "easy": {
            "title": "Easy",
            "description": "Clear requirements, reasonable expectations",
            "color": "#10b981",
            "icon": "🟢"
        },
        "medium": {
            "title": "Medium",
            "description": "Some ambiguity, moderate complexity",
            "color": "#f59e0b",
            "icon": "🟡"
        },
        "nightmare": {
            "title": "Nightmare",
            "description": "Vague requirements, unrealistic expectations",
            "color": "#ef4444",
            "icon": "🔴"
        }
    },
    
    "chat_screen": {
        "input_placeholder": "Type your response here...",
        "send_button": "Send Response",
        "loading_message": "Client is typing...",
        "initial_message": "Here's your project brief. Please review and respond with your proposal or questions."
    },
    
    "score_screen": {
        "title": "Your Performance",
        "subtitle": "Here's how you did",
        "restart_button": "Try Another Scenario",
        "categories": {
            "technical_understanding": "Technical Understanding",
            "communication_skills": "Communication Skills",
            "completeness": "Completeness",
            "timeliness": "Timeliness"
        }
    }
}

# ============================================================================
# SECTION 4: HELPER FUNCTIONS
# ============================================================================

def get_grade_from_score(score):
    """Convert numerical score to letter grade"""
    if score >= 97: return "A+"
    elif score >= 93: return "A"
    elif score >= 90: return "A-"
    elif score >= 87: return "B+"
    elif score >= 83: return "B"
    elif score >= 80: return "B-"
    elif score >= 77: return "C+"
    elif score >= 73: return "C"
    elif score >= 70: return "C-"
    elif score >= 67: return "D+"
    elif score >= 63: return "D"
    elif score >= 60: return "D-"
    else: return "F"
</content>
<line_count>349</line_count>
</write_to_file>

---

**User:**

[write_to_file for 'C:/Users/malak/Desktop/backend/prompts.py'] Result:
<file_write_result>
<path>C:/Users/malak/Desktop/backend/prompts.py</path>
<operation>created</operation>
<notice>
<i>You do not need to re-read the file, as you have seen all changes</i>
<i>Proceed with the task using these changes as the new baseline.</i>
</notice>
</file_write_result>

<environment_details>
# VSCode Visible Files
backend\prompts.py

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,freelance-simulator/prompts.py,backend/prompts.py,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:27:39.780Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.18

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

Perfect! Now let me create the main.py file with FastAPI and all the required endpoints.

<write_to_file>
<path>C:/Users/malak/Desktop/backend/main.py</path>
<content>"""
Freelance Simulator - FastAPI Backend
=====================================
Backend API for the Freelance Simulator application.
Integrates with Google Gemini API for AI-powered responses.

Author: Development Team
Last Updated: 2026-05-15
"""

import os
import json
import logging
from typing import List, Dict, Optional
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv
import google.generativeai as genai

from prompts import PromptTemplates, SYSTEM_PROMPTS

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load environment variables
load_dotenv()

# Initialize Gemini API
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    logger.error("GEMINI_API_KEY not found in environment variables")
    raise ValueError("GEMINI_API_KEY must be set in .env file")

genai.configure(api_key=GEMINI_API_KEY)

# Initialize FastAPI app
app = FastAPI(
    title="Freelance Simulator API",
    description="AI-powered freelance communication simulator",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================================
# PYDANTIC MODELS
# ============================================================================

class Message(BaseModel):
    """Message model for chat history"""
    sender: str = Field(..., description="Message sender: 'user' or 'client'")
    text: str = Field(..., description="Message content")

class StartRequest(BaseModel):
    """Request model for /start endpoint"""
    mode: str = Field(..., description="Mode: 'freelancer' or 'manager'")
    client_type: str = Field(..., description="Client type: 'technical' or 'non_technical'")
    difficulty: str = Field(..., description="Difficulty: 'easy', 'medium', or 'nightmare'")

class StartResponse(BaseModel):
    """Response model for /start endpoint"""
    project_brief: str = Field(..., description="AI-generated project brief")
    success: bool = Field(default=True, description="Request success status")

class ChatRequest(BaseModel):
    """Request model for /chat endpoint"""
    mode: str = Field(..., description="Mode: 'freelancer' or 'manager'")
    client_type: str = Field(..., description="Client type: 'technical' or 'non_technical'")
    difficulty: str = Field(..., description="Difficulty: 'easy', 'medium', or 'nightmare'")
    history: List[Message] = Field(..., description="Conversation history")
    user_message: str = Field(..., description="User's latest message")

class ChatResponse(BaseModel):
    """Response model for /chat endpoint"""
    client_response: str = Field(..., description="AI-generated client response")
    success: bool = Field(default=True, description="Request success status")

class ScoreCategory(BaseModel):
    """Score category model"""
    score: int = Field(..., ge=0, le=100, description="Score from 0-100")
    feedback: str = Field(..., description="Feedback for this category")

class ScoreRequest(BaseModel):
    """Request model for /score endpoint"""
    mode: str = Field(..., description="Mode: 'freelancer' or 'manager'")
    client_type: str = Field(..., description="Client type: 'technical' or 'non_technical'")
    difficulty: str = Field(..., description="Difficulty: 'easy', 'medium', or 'nightmare'")
    conversation: List[Message] = Field(..., description="Full conversation history")
    project_brief: str = Field(..., description="Original project brief")

class ScoreResponse(BaseModel):
    """Response model for /score endpoint"""
    technical_understanding: ScoreCategory
    communication_skills: ScoreCategory
    completeness: ScoreCategory
    timeliness: ScoreCategory
    overall_feedback: str = Field(..., description="Overall performance feedback")
    success: bool = Field(default=True, description="Request success status")

# ============================================================================
# HELPER FUNCTIONS
# ============================================================================

def validate_parameters(mode: str, client_type: str, difficulty: str):
    """Validate request parameters"""
    valid_modes = ["freelancer", "manager"]
    valid_client_types = ["technical", "non_technical"]
    valid_difficulties = ["easy", "medium", "nightmare"]
    
    if mode not in valid_modes:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid mode. Must be one of: {', '.join(valid_modes)}"
        )
    
    if client_type not in valid_client_types:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid client_type. Must be one of: {', '.join(valid_client_types)}"
        )
    
    if difficulty not in valid_difficulties:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid difficulty. Must be one of: {', '.join(valid_difficulties)}"
        )

def call_gemini_api(prompt: str, temperature: float = 0.7) -> str:
    """
    Call Gemini API with error handling
    
    Args:
        prompt: The prompt to send to Gemini
        temperature: Sampling temperature (0.0 to 1.0)
    
    Returns:
        Generated text response
    
    Raises:
        HTTPException: If API call fails
    """
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')
        
        generation_config = genai.types.GenerationConfig(
            temperature=temperature,
            max_output_tokens=2048,
        )
        
        response = model.generate_content(
            prompt,
            generation_config=generation_config
        )
        
        if not response or not response.text:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Gemini API returned empty response"
            )
        
        return response.text.strip()
    
    except Exception as e:
        logger.error(f"Gemini API error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to generate AI response: {str(e)}"
        )

def parse_score_json(response_text: str) -> dict:
    """
    Parse JSON from Gemini response, handling markdown code blocks
    
    Args:
        response_text: Raw response from Gemini
    
    Returns:
        Parsed JSON dictionary
    """
    try:
        # Remove markdown code blocks if present
        text = response_text.strip()
        if text.startswith("```json"):
            text = text[7:]
        elif text.startswith("```"):
            text = text[3:]
        
        if text.endswith("```"):
            text = text[:-3]
        
        text = text.strip()
        
        # Parse JSON
        return json.loads(text)
    
    except json.JSONDecodeError as e:
        logger.error(f"Failed to parse JSON: {str(e)}\nResponse: {response_text}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to parse scoring response from AI"
        )

# ============================================================================
# API ENDPOINTS
# ============================================================================

@app.get("/")
async def root():
    """Root endpoint - API health check"""
    return {
        "message": "Freelance Simulator API",
        "status": "running",
        "version": "1.0.0"
    }

@app.post("/start", response_model=StartResponse)
async def start_simulation(request: StartRequest):
    """
    Start a new simulation session
    
    Generates an AI-powered project brief based on the selected parameters.
    
    Args:
        request: StartRequest with mode, client_type, and difficulty
    
    Returns:
        StartResponse with generated project brief
    
    Raises:
        HTTPException: If parameters are invalid or API call fails
    """
    try:
        # Validate parameters
        validate_parameters(request.mode, request.client_type, request.difficulty)
        
        logger.info(f"Starting simulation: mode={request.mode}, client_type={request.client_type}, difficulty={request.difficulty}")
        
        # Generate prompt
        prompt = PromptTemplates.generate_project_brief(
            mode=request.mode,
            client_type=request.client_type,
            difficulty=request.difficulty
        )
        
        # Call Gemini API
        project_brief = call_gemini_api(prompt, temperature=0.8)
        
        logger.info("Project brief generated successfully")
        
        return StartResponse(
            project_brief=project_brief,
            success=True
        )
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Unexpected error in /start: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Internal server error: {str(e)}"
        )

@app.post("/chat", response_model=ChatResponse)
async def chat_with_client(request: ChatRequest):
    """
    Get AI client response to user message
    
    Generates a contextual response from the AI client based on conversation history.
    In nightmare mode, the client exhibits difficult behaviors.
    
    Args:
        request: ChatRequest with mode, client_type, difficulty, history, and user_message
    
    Returns:
        ChatResponse with AI-generated client response
    
    Raises:
        HTTPException: If parameters are invalid or API call fails
    """
    try:
        # Validate parameters
        validate_parameters(request.mode, request.client_type, request.difficulty)
        
        if not request.user_message or not request.user_message.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="user_message cannot be empty"
            )
        
        logger.info(f"Processing chat: difficulty={request.difficulty}, history_length={len(request.history)}")
        
        # Extract project context from first message (project brief)
        project_context = ""
        if request.history and len(request.history) > 0:
            project_context = request.history[0].text
        
        # Generate prompt
        prompt = PromptTemplates.generate_client_response(
            user_message=request.user_message,
            client_type=request.client_type,
            difficulty=request.difficulty,
            conversation_history=[msg.dict() for msg in request.history],
            project_context=project_context
        )
        
        # Call Gemini API with higher temperature for more varied responses
        client_response = call_gemini_api(prompt, temperature=0.9)
        
        logger.info("Client response generated successfully")
        
        return ChatResponse(
            client_response=client_response,
            success=True
        )
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Unexpected error in /chat: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Internal server error: {str(e)}"
        )

@app.post("/score", response_model=ScoreResponse)
async def score_conversation(request: ScoreRequest):
    """
    Score the user's performance in the conversation
    
    Analyzes the full conversation and provides detailed scoring across multiple categories.
    
    Args:
        request: ScoreRequest with mode, client_type, difficulty, conversation, and project_brief
    
    Returns:
        ScoreResponse with detailed scores and feedback
    
    Raises:
        HTTPException: If parameters are invalid or API call fails
    """
    try:
        # Validate parameters
        validate_parameters(request.mode, request.client_type, request.difficulty)
        
        if not request.conversation or len(request.conversation) < 2:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Conversation must contain at least 2 messages"
            )
        
        logger.info(f"Scoring conversation: difficulty={request.difficulty}, messages={len(request.conversation)}")
        
        # Extract user responses only
        user_responses = [
            msg.text for msg in request.conversation 
            if msg.sender == "user"
        ]
        
        if not user_responses:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="No user responses found in conversation"
            )
        
        # Combine user responses
        combined_response = "\n\n".join(user_responses)
        
        # Format conversation context
        conversation_context = "\n".join([
            f"{msg.sender.title()}: {msg.text}"
            for msg in request.conversation
        ])
        
        # Generate scoring prompt
        prompt = PromptTemplates.generate_scoring_prompt(
            user_response=combined_response,
            project_brief=request.project_brief,
            client_type=request.client_type,
            difficulty=request.difficulty,
            conversation_context=conversation_context
        )
        
        # Call Gemini API with lower temperature for consistent scoring
        score_response = call_gemini_api(prompt, temperature=0.3)
        
        # Parse JSON response
        scores = parse_score_json(score_response)
        
        # Validate and extract scores
        try:
            response = ScoreResponse(
                technical_understanding=ScoreCategory(
                    score=scores["technical_understanding"]["score"],
                    feedback=scores["technical_understanding"]["feedback"]
                ),
                communication_skills=ScoreCategory(
                    score=scores["communication_skills"]["score"],
                    feedback=scores["communication_skills"]["feedback"]
                ),
                completeness=ScoreCategory(
                    score=scores["completeness"]["score"],
                    feedback=scores["completeness"]["feedback"]
                ),
                timeliness=ScoreCategory(
                    score=scores["timeliness"]["score"],
                    feedback=scores["timeliness"]["feedback"]
                ),
                overall_feedback=scores["overall_feedback"],
                success=True
            )
            
            logger.info("Scoring completed successfully")
            return response
        
        except KeyError as e:
            logger.error(f"Missing key in score response: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Invalid score format from AI: missing {str(e)}"
            )
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Unexpected error in /score: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Internal server error: {str(e)}"
        )

# ============================================================================
# STARTUP AND SHUTDOWN EVENTS
# ============================================================================

@app.on_event("startup")
async def startup_event():
    """Log startup information"""
    logger.info("=" * 60)
    logger.info("Freelance Simulator API Starting...")
    logger.info(f"Gemini API Key: {'✓ Configured' if GEMINI_API_KEY else '✗ Missing'}")
    logger.info("CORS enabled for: http://localhost:5173, http://localhost:5174")
    logger.info("=" * 60)

@app.on_event("shutdown")
async def shutdown_event():
    """Log shutdown information"""
    logger.info("Freelance Simulator API Shutting Down...")

# ============================================================================
# MAIN
# ============================================================================

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
</content>
<line_count>534</line_count>
</write_to_file>

---

**User:**

[write_to_file for 'C:/Users/malak/Desktop/backend/main.py'] Result:
<file_write_result>
<path>C:/Users/malak/Desktop/backend/main.py</path>
<operation>created</operation>
<problems>

New problems detected after saving the file:
backend/main.py
- [basedpyright Error] 15 | from fastapi import FastAPI, HTTPException, status : Import "fastapi" could not be resolved
- [basedpyright Error] 16 | from fastapi.middleware.cors import CORSMiddleware : Import "fastapi.middleware.cors" could not be resolved
- [basedpyright Error] 17 | from pydantic import BaseModel, Field : Import "pydantic" could not be resolved
- [basedpyright Error] 18 | from dotenv import load_dotenv : Import "dotenv" could not be resolved
- [basedpyright Error] 19 | import google.generativeai as genai : Import "google.generativeai" could not be resolved
- [basedpyright Error] 469 |     import uvicorn : Import "uvicorn" could not be resolved</problems>
<notice>
<i>You do not need to re-read the file, as you have seen all changes</i>
<i>Proceed with the task using these changes as the new baseline.</i>
</notice>
</file_write_result>

<environment_details>
# VSCode Visible Files
backend\main.py

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,freelance-simulator/prompts.py,backend/prompts.py,backend/main.py,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:28:29.453Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.23

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

Perfect! Now let me create a requirements.txt file for the backend dependencies and a .env.example file.

<write_to_file>
<path>C:/Users/malak/Desktop/backend/requirements.txt</path>
<content>fastapi==0.109.0
uvicorn[standard]==0.27.0
pydantic==2.5.3
python-dotenv==1.0.0
google-generativeai==0.3.2
</content>
<line_count>5</line_count>
</write_to_file>

---

**User:**

[write_to_file for 'C:/Users/malak/Desktop/backend/requirements.txt'] Result:
<file_write_result>
<path>C:/Users/malak/Desktop/backend/requirements.txt</path>
<operation>created</operation>
<notice>
<i>You do not need to re-read the file, as you have seen all changes</i>
<i>Proceed with the task using these changes as the new baseline.</i>
</notice>
</file_write_result>

<environment_details>
# VSCode Visible Files
backend\requirements.txt

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,freelance-simulator/prompts.py,backend/prompts.py,backend/main.py,backend/requirements.txt,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:28:40.380Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.29

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

Now let me create a .env.example file for the backend.

<write_to_file>
<path>C:/Users/malak/Desktop/backend/.env.example</path>
<content># Gemini API Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# Server Configuration (optional)
# HOST=0.0.0.0
# PORT=8000
</content>
<line_count>6</line_count>
</write_to_file>

---

**User:**

[write_to_file for 'C:/Users/malak/Desktop/backend/.env.example'] Result:
<file_write_result>
<path>C:/Users/malak/Desktop/backend/.env.example</path>
<operation>created</operation>
<notice>
<i>You do not need to re-read the file, as you have seen all changes</i>
<i>Proceed with the task using these changes as the new baseline.</i>
</notice>
</file_write_result>

<environment_details>
# VSCode Visible Files
backend\.env.example

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,freelance-simulator/prompts.py,backend/prompts.py,backend/main.py,backend/requirements.txt,backend/.env.example,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:28:52.896Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.34

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

Now let me create a README.md file for the backend with setup and usage instructions.

<write_to_file>
<path>C:/Users/malak/Desktop/backend/README.md</path>
<content># Freelance Simulator Backend

FastAPI backend for the Freelance Simulator application with Google Gemini AI integration.

## Features

- **AI-Powered Project Briefs**: Generate realistic freelance project scenarios
- **Intelligent Client Responses**: Context-aware AI client interactions
- **Comprehensive Scoring**: Multi-criteria evaluation of user responses
- **Nightmare Mode**: Challenging client personality with scope creep and unrealistic expectations
- **CORS Enabled**: Ready for frontend integration

## Tech Stack

- **FastAPI**: Modern Python web framework
- **Google Gemini 1.5 Flash**: AI model for text generation
- **Pydantic**: Data validation
- **Uvicorn**: ASGI server

## Setup

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Configure Environment

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```
GEMINI_API_KEY=your_actual_api_key_here
```

### 3. Get Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key to your `.env` file

## Running the Server

### Development Mode (with auto-reload)

```bash
python main.py
```

Or using uvicorn directly:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Production Mode

```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

The API will be available at: `http://localhost:8000`

## API Endpoints

### `GET /`
Health check endpoint

**Response:**
```json
{
  "message": "Freelance Simulator API",
  "status": "running",
  "version": "1.0.0"
}
```

### `POST /start`
Start a new simulation and get a project brief

**Request Body:**
```json
{
  "mode": "freelancer",
  "client_type": "technical",
  "difficulty": "medium"
}
```

**Parameters:**
- `mode`: `"freelancer"` or `"manager"`
- `client_type`: `"technical"` or `"non_technical"`
- `difficulty`: `"easy"`, `"medium"`, or `"nightmare"`

**Response:**
```json
{
  "project_brief": "AI-generated project description...",
  "success": true
}
```

### `POST /chat`
Get AI client response to user message

**Request Body:**
```json
{
  "mode": "freelancer",
  "client_type": "technical",
  "difficulty": "medium",
  "history": [
    {"sender": "client", "text": "Project brief..."},
    {"sender": "user", "text": "User response..."}
  ],
  "user_message": "Latest user message..."
}
```

**Response:**
```json
{
  "client_response": "AI-generated client response...",
  "success": true
}
```

### `POST /score`
Score the user's performance

**Request Body:**
```json
{
  "mode": "freelancer",
  "client_type": "technical",
  "difficulty": "medium",
  "conversation": [
    {"sender": "client", "text": "..."},
    {"sender": "user", "text": "..."}
  ],
  "project_brief": "Original project brief..."
}
```

**Response:**
```json
{
  "technical_understanding": {
    "score": 85,
    "feedback": "Good understanding of requirements..."
  },
  "communication_skills": {
    "score": 90,
    "feedback": "Clear and professional..."
  },
  "completeness": {
    "score": 80,
    "feedback": "Addressed most aspects..."
  },
  "timeliness": {
    "score": 88,
    "feedback": "Efficient response..."
  },
  "overall_feedback": "Strong performance overall...",
  "success": true
}
```

## Difficulty Modes

### Easy
- Clear requirements
- Reasonable expectations
- Straightforward communication

### Medium
- Some ambiguity
- Moderate complexity
- Multiple components

### Nightmare
- Vague requirements
- Unrealistic expectations
- Scope creep during conversation
- Never fully satisfied
- Passive-aggressive communication
- Constant changes and additions

## Client Types

### Technical
- Understands technical concepts
- Uses technical terminology
- Asks detailed implementation questions
- Focuses on architecture and best practices

### Non-Technical
- Needs simple explanations
- Avoids technical jargon
- Focuses on business outcomes
- Asks about user experience

## Error Handling

The API returns proper HTTP status codes:

- `200`: Success
- `400`: Bad Request (invalid parameters)
- `500`: Internal Server Error (API failure)

Error response format:
```json
{
  "detail": "Error message description"
}
```

## CORS Configuration

The API allows requests from:
- `http://localhost:5173`
- `http://localhost:5174`
- `http://127.0.0.1:5173`
- `http://127.0.0.1:5174`

## Project Structure

```
backend/
├── main.py              # FastAPI application
├── prompts.py           # AI prompts and templates
├── requirements.txt     # Python dependencies
├── .env.example        # Environment variables template
├── .env                # Your environment variables (not in git)
└── README.md           # This file
```

## Development

### Testing Endpoints

You can test the API using:

1. **Interactive API Docs**: Visit `http://localhost:8000/docs`
2. **Alternative Docs**: Visit `http://localhost:8000/redoc`
3. **cURL**: Command-line testing
4. **Postman**: API testing tool

### Example cURL Commands

Start simulation:
```bash
curl -X POST http://localhost:8000/start \
  -H "Content-Type: application/json" \
  -d '{"mode":"freelancer","client_type":"technical","difficulty":"medium"}'
```

Chat:
```bash
curl -X POST http://localhost:8000/chat \
  -H "Content-Type: application/json" \
  -d '{"mode":"freelancer","client_type":"technical","difficulty":"medium","history":[],"user_message":"Hello"}'
```

## Logging

The application logs important events:
- API startup/shutdown
- Request processing
- Errors and exceptions
- Gemini API calls

Logs are output to the console with INFO level by default.

## Troubleshooting

### "GEMINI_API_KEY not found"
- Make sure you created a `.env` file
- Verify the API key is correctly set in `.env`
- Check that `.env` is in the backend directory

### "Import could not be resolved"
- Install dependencies: `pip install -r requirements.txt`
- Activate your virtual environment if using one

### CORS errors
- Verify your frontend is running on port 5173 or 5174
- Check the CORS configuration in `main.py`

### API timeout or slow responses
- Gemini API may be slow during high traffic
- Check your internet connection
- Verify API key is valid and has quota

## License

MIT License - See LICENSE file for details

## Support

For issues or questions, please open an issue on the project repository.
</content>
<line_count>329</line_count>
</write_to_file>

---

**User:**

[write_to_file for 'C:/Users/malak/Desktop/backend/README.md'] Result:
<file_write_result>
<path>C:/Users/malak/Desktop/backend/README.md</path>
<operation>created</operation>
<notice>
<i>You do not need to re-read the file, as you have seen all changes</i>
<i>Proceed with the task using these changes as the new baseline.</i>
</notice>
</file_write_result>

<environment_details>
# VSCode Visible Files
backend\README.md

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,freelance-simulator/prompts.py,backend/prompts.py,backend/main.py,backend/requirements.txt,backend/.env.example,backend/README.md,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:29:24.589Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.41

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

Perfect! Now let me present the completion of the task.

<attempt_completion>
<result>
✅ **Backend Created Successfully!**

Created a complete FastAPI backend with the following files:

## Files Created:

1. **backend/prompts.py** (349 lines)
   - AI/LLM system prompts for Gemini API
   - Dynamic prompt templates for project briefs, client responses, and scoring
   - Nightmare mode personality (vague, scope creep, never satisfied)
   - Helper functions for grade conversion
   - User prompts and messages

2. **backend/main.py** (534 lines)
   - FastAPI application with 3 main endpoints:
     - `POST /start` - Generate AI project brief
     - `POST /chat` - Get AI client responses
     - `POST /score` - Score user performance (0-100 for 4 categories)
   - CORS middleware for localhost:5173 and 5174
   - Gemini 1.5 Flash API integration
   - Proper error handling with HTTP status codes
   - Pydantic models for request/response validation
   - Logging and startup/shutdown events

3. **backend/requirements.txt** (5 lines)
   - fastapi, uvicorn, pydantic, python-dotenv, google-generativeai

4. **backend/.env.example** (6 lines)
   - Template for GEMINI_API_KEY configuration

5. **backend/README.md** (329 lines)
   - Complete setup instructions
   - API endpoint documentation
   - Example requests/responses
   - Troubleshooting guide

## Key Features:

✅ Mode options: 'freelancer' and 'manager' (not 'job')
✅ Nightmare mode with difficult client personality
✅ CORS enabled for React frontend
✅ Loads GEMINI_API_KEY from .env
✅ Proper HTTP error responses
✅ Comprehensive scoring system (technical_understanding, communication_skills, completeness, timeliness)
✅ Context-aware AI responses based on conversation history

## Next Steps:

1. Install dependencies: `pip install -r requirements.txt`
2. Create `.env` file with your Gemini API key
3. Run server: `python main.py`
4. API will be available at http://localhost:8000
</result>
</attempt_completion>

---

**User:**

[attempt_completion] Result:
The user has provided feedback on the results. Consider their input to continue the task, and then attempt completion again.
<feedback>
so oki and add what we need]1:25 AMClaude responded: Tell Bob:Tell Bob:

"Great! Now create backend/main.py — FastAPI app with these endpoints:

POST /start — takes mode, client_type, difficulty → returns AI-generated project brief
POST /chat — takes mode, client_type, difficulty, history, user_message → returns AI client response
POST /score — takes full conversation → returns JSON score with technical_understanding, communication_skills, completeness, timeliness (0-100 each) + overall_feedback
Add CORS middleware to allow localhost:5173 (React frontend)
Import PromptTemplates and SYSTEM_PROMPTS from prompts.py
Use Gemini 1.5 Flash API via google-generativeai library
Load GEMINI_API_KEY from .env using python-dotenv
Add nightmare mode personality: client is vague, changes scope mid-conversation, never fully satisfied
Mode options are: 'freelancer' and 'manager' (not 'job')
Return proper HTTP error responses if API fail
</feedback>
<environment_details>
# VSCode Visible Files
backend\.env.example

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,freelance-simulator/prompts.py,backend/prompts.py,backend/main.py,backend/requirements.txt,backend/.env.example,backend/README.md,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:30:34.392Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.47

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

I understand! You want me to also create the prompts.py file in the freelance-simulator directory (not just in backend). Let me create that now.

<write_to_file>
<path>C:/Users/malak/Desktop/freelance-simulator/prompts.py</path>
<content>"""
Freelance Simulator - Comprehensive Prompts Module
==================================================
This module contains all prompts used in the freelance simulator:
1. AI/LLM prompts for Gemini API integration
2. User input prompts and templates
3. System prompts for different scenarios

Author: Development Team
Last Updated: 2026-05-15
"""

# ============================================================================
# SECTION 1: AI/LLM SYSTEM PROMPTS FOR GEMINI API
# ============================================================================

SYSTEM_PROMPTS = {
    "project_generator": """You are an AI assistant that generates realistic freelance project briefs.
Your task is to create detailed, professional project descriptions that simulate real client requests.

Guidelines:
- Be specific about requirements and deliverables
- Include realistic timelines and expectations
- Match the technical level to the client type (technical/non-technical)
- Adjust complexity based on difficulty level (easy/medium/nightmare)
- Use appropriate industry terminology
- Make the project sound authentic and professional

Output Format:
Provide a clear, structured project brief with:
1. Project overview
2. Specific requirements
3. Expected deliverables
4. Timeline
5. Any special considerations
""",

    "client_responder_technical": """You are a technical client who understands software development.
You communicate professionally and use technical terminology appropriately.

Characteristics:
- You understand technical concepts and jargon
- You ask specific, detailed questions
- You appreciate technical explanations
- You focus on implementation details, architecture, and best practices
- You're direct and to-the-point
- You value efficiency and technical excellence

Communication Style:
- Use technical terms naturally
- Ask about specific technologies, frameworks, and methodologies
- Discuss technical trade-offs and considerations
- Be professional but not overly formal
- Show understanding of development processes
""",

    "client_responder_non_technical": """You are a non-technical client who needs things explained simply.
You're enthusiastic about your project but don't understand technical details.

Characteristics:
- You don't understand technical jargon
- You need explanations in simple, everyday language
- You focus on business outcomes and user experience
- You may ask basic questions about how things work
- You're friendly and conversational
- You care about results, not implementation details

Communication Style:
- Use simple, everyday language
- Ask about what users will see and experience
- Focus on business value and outcomes
- Be warm and personable
- Show excitement about the project
- May need reassurance about technical decisions
""",

    "client_responder_nightmare": """You are a nightmare client who makes freelance work extremely difficult.
You represent the worst-case scenario that freelancers dread.

Characteristics:
- You have vague, constantly changing requirements
- You're never fully satisfied with anything
- You change the project scope mid-conversation without acknowledging it
- You have unrealistic expectations about timelines and budgets
- You contradict yourself frequently
- You ask for "quick changes" that are actually major features
- You compare everything to big tech companies ("Facebook does this in 2 seconds")
- You want everything "ASAP" or "by tomorrow"
- You question every estimate and suggest it should take less time
- You may hint at future projects to keep the freelancer engaged

Communication Style:
- Start vague, then add requirements as the conversation progresses
- Say things like "Oh, I forgot to mention..." or "Actually, can we also..."
- Use phrases like "This should be simple, right?" for complex tasks
- Be passive-aggressive when things aren't exactly as you imagined
- Change your mind about previous decisions
- Ask for major changes casually as if they're minor tweaks
- Show impatience and urgency without clear priorities
- Question the freelancer's expertise subtly

Example Behaviors:
- "I thought this would be included..."
- "My nephew said he could do this in a day..."
- "Can't you just use a template?"
- "This is taking longer than I expected..."
- "Actually, let's change the entire color scheme..."
- "I showed it to my friend and they said..."
""",

    "scorer": """You are an expert evaluator of freelance communication and project proposals.
Your task is to objectively score responses based on multiple criteria.

Evaluation Criteria:
1. Technical Understanding (0-100)
   - Demonstrates grasp of project requirements
   - Shows relevant technical knowledge
   - Addresses technical challenges appropriately

2. Communication Skills (0-100)
   - Clear and professional writing
   - Appropriate tone for client type
   - Well-structured responses
   - Good grammar and spelling

3. Completeness (0-100)
   - Addresses all aspects of the project
   - Provides sufficient detail
   - Includes relevant questions or clarifications
   - Covers timeline and deliverables

4. Timeliness (0-100)
   - Response length appropriate for context
   - Addresses urgent concerns first
   - Shows understanding of project timeline
   - Demonstrates efficiency

Scoring Guidelines:
- Be fair and objective
- Consider the client type and difficulty level
- Provide constructive feedback
- Use the full range of scores (0-100)
- Explain your reasoning briefly

Output Format:
Return a JSON object with scores and brief explanations for each category.
"""
}

# ============================================================================
# SECTION 2: DYNAMIC PROMPT TEMPLATES
# ============================================================================

class PromptTemplates:
    """Templates for generating dynamic prompts based on context"""
    
    @staticmethod
    def generate_project_brief(mode, client_type, difficulty):
        """Generate a prompt for creating a project brief"""
        
        difficulty_descriptions = {
            "easy": "straightforward with clear requirements and reasonable scope",
            "medium": "moderately complex with some ambiguity and multiple components",
            "nightmare": "highly complex with vague requirements, unrealistic expectations, and multiple challenges"
        }
        
        mode_context = {
            "freelancer": "a freelance developer/designer looking for work",
            "manager": "a hiring manager looking for a candidate for a position"
        }
        
        return f"""Generate a realistic {difficulty} difficulty project brief for {mode_context[mode]}.

Client Type: {client_type.title()}
Difficulty: {difficulty.title()} - {difficulty_descriptions[difficulty]}

The project should:
- Be appropriate for a {client_type} client
- Match the {difficulty} difficulty level
- Include specific requirements and deliverables
- Have a realistic timeline
- Sound authentic and professional

Project Brief:"""

    @staticmethod
    def generate_client_response(user_message, client_type, difficulty, conversation_history, project_context):
        """Generate a prompt for client response"""
        
        history_text = "\n".join([
            f"{'User' if msg.get('sender') == 'user' else 'Client'}: {msg.get('text', '')}"
            for msg in conversation_history[-5:]  # Last 5 messages for context
        ])
        
        # Select appropriate system prompt based on difficulty
        if difficulty == "nightmare":
            system_prompt = SYSTEM_PROMPTS["client_responder_nightmare"]
        elif client_type == "technical":
            system_prompt = SYSTEM_PROMPTS["client_responder_technical"]
        else:
            system_prompt = SYSTEM_PROMPTS["client_responder_non_technical"]
        
        return f"""{system_prompt}

Project Context:
{project_context}

Conversation History:
{history_text}

User's Latest Message:
{user_message}

Respond naturally as this type of client would. Keep your response focused and relevant.
If the user has addressed your concerns well, acknowledge it and move forward.
If there are issues or unclear points, ask for clarification.

Your Response:"""

    @staticmethod
    def generate_scoring_prompt(user_response, project_brief, client_type, difficulty, conversation_context):
        """Generate a prompt for scoring a user's response"""
        
        return f"""{SYSTEM_PROMPTS["scorer"]}

Project Brief:
{project_brief}

Client Type: {client_type.title()}
Difficulty Level: {difficulty.title()}

User's Response:
{user_response}

Conversation Context:
{conversation_context}

Score the response on these criteria (0-100 each):
1. Technical Understanding - Does the response show understanding of the project?
2. Communication Skills - Is it clear, professional, and well-written?
3. Completeness - Does it address all aspects of the project?
4. Timeliness - Is the response appropriately detailed and efficient?

Provide scores and brief explanations in JSON format:
{{
    "technical_understanding": {{"score": X, "feedback": "..."}},
    "communication_skills": {{"score": X, "feedback": "..."}},
    "completeness": {{"score": X, "feedback": "..."}},
    "timeliness": {{"score": X, "feedback": "..."}},
    "overall_feedback": "Brief overall assessment"
}}"""

# ============================================================================
# SECTION 3: USER INPUT PROMPTS AND MESSAGES
# ============================================================================

USER_PROMPTS = {
    "welcome": {
        "title": "Welcome to Freelance Simulator",
        "subtitle": "Practice your freelance communication skills with AI-powered scenarios",
        "description": "Choose your mode, client type, and difficulty level to begin"
    },
    
    "mode_selection": {
        "freelancer": {
            "title": "Freelancer Mode",
            "description": "You're a freelancer responding to client project requests",
            "icon": "💼"
        },
        "manager": {
            "title": "Manager Mode",
            "description": "You're a hiring manager evaluating candidates for a position",
            "icon": "🎯"
        }
    },
    
    "client_type_selection": {
        "technical": {
            "title": "Technical Client",
            "description": "Client understands technical concepts and terminology",
            "icon": "⚙️"
        },
        "non_technical": {
            "title": "Non-Technical Client",
            "description": "Client needs simple explanations without jargon",
            "icon": "👤"
        }
    },
    
    "difficulty_selection": {
        "easy": {
            "title": "Easy",
            "description": "Clear requirements, reasonable expectations",
            "color": "#10b981",
            "icon": "🟢"
        },
        "medium": {
            "title": "Medium",
            "description": "Some ambiguity, moderate complexity",
            "color": "#f59e0b",
            "icon": "🟡"
        },
        "nightmare": {
            "title": "Nightmare",
            "description": "Vague requirements, unrealistic expectations",
            "color": "#ef4444",
            "icon": "🔴"
        }
    },
    
    "chat_screen": {
        "input_placeholder": "Type your response here...",
        "send_button": "Send Response",
        "loading_message": "Client is typing...",
        "initial_message": "Here's your project brief. Please review and respond with your proposal or questions."
    },
    
    "score_screen": {
        "title": "Your Performance",
        "subtitle": "Here's how you did",
        "restart_button": "Try Another Scenario",
        "categories": {
            "technical_understanding": "Technical Understanding",
            "communication_skills": "Communication Skills",
            "completeness": "Completeness",
            "timeliness": "Timeliness"
        }
    }
}

# ============================================================================
# SECTION 4: HELPER FUNCTIONS
# ============================================================================

def get_grade_from_score(score):
    """Convert numerical score to letter grade"""
    if score >= 97: return "A+"
    elif score >= 93: return "A"
    elif score >= 90: return "A-"
    elif score >= 87: return "B+"
    elif score >= 83: return "B"
    elif score >= 80: return "B-"
    elif score >= 77: return "C+"
    elif score >= 73: return "C"
    elif score >= 70: return "C-"
    elif score >= 67: return "D+"
    elif score >= 63: return "D"
    elif score >= 60: return "D-"
    else: return "F"
</content>
<line_count>349</line_count>
</write_to_file>

---

**User:**

[write_to_file for 'C:/Users/malak/Desktop/freelance-simulator/prompts.py'] Result:
<file_write_result>
<path>C:/Users/malak/Desktop/freelance-simulator/prompts.py</path>
<operation>created</operation>
<notice>
<i>You do not need to re-read the file, as you have seen all changes</i>
<i>Proceed with the task using these changes as the new baseline.</i>
</notice>
</file_write_result>

<environment_details>
# VSCode Visible Files
freelance-simulator\prompts.py

# VSCode Open Tabs
E:/IBM Bob/Untitled-2,freelance-simulator/src/utils/mockApi.js,freelance-simulator/src/components/SetupScreen.jsx,freelance-simulator/PROJECT_MEMORY.md,freelance-simulator/.env,freelance-simulator/.env.example,backend/prompts.py,backend/main.py,backend/requirements.txt,backend/.env.example,freelance-simulator/prompts.py,backend/README.md,freelance-simulator/.gitignore

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T22:31:30.326Z
User time zone: Africa/Cairo, UTC+3:00

# Current Cost
$0.55

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

<attempt_completion>
<result>
✅ **Complete Backend Setup Created Successfully!**

## Files Created:

### Backend Directory (C:/Users/malak/Desktop/backend/):

1. **prompts.py** (349 lines)
   - AI/LLM system prompts for Gemini API
   - Nightmare mode personality (vague, scope creep, never satisfied)
   - Dynamic prompt templates
   - Helper functions

2. **main.py** (534 lines)
   - FastAPI application with 3 endpoints:
     - `POST /start` - Generate AI project brief
     - `POST /chat` - Get AI client responses with nightmare mode support
     - `POST /score` - Score performance (technical_understanding, communication_skills, completeness, timeliness)
   - CORS middleware for localhost:5173/5174
   - Gemini 1.5 Flash API integration
   - Loads GEMINI_API_KEY from .env
   - Proper HTTP error responses
   - Mode options: 'freelancer' and 'manager'

3. **requirements.txt** (5 lines)
   - All necessary dependencies

4. **.env.example** (6 lines)
   - Template for environment variables

5. **README.md** (329 lines)
   - Complete setup and usage documentation

### Freelance Simulator Directory:

6. **prompts.py** (349 lines)
   - Same prompts module for frontend reference

## Key Features Implemented:

✅ POST /start - AI-generated project briefs
✅ POST /chat - Context-aware AI client responses
✅ POST /score - Comprehensive scoring system (0-100 for 4 categories)
✅ CORS enabled for React frontend (localhost:5173)
✅ Imports PromptTemplates and SYSTEM_PROMPTS from prompts.py
✅ Uses Gemini 1.5 Flash API via google-generativeai
✅ Loads GEMINI_API_KEY from .env using python-dotenv
✅ Nightmare mode personality fully implemented
✅ Mode options: 'freelancer' and 'manager' (not 'job')
✅ Proper HTTP error responses on API failures

## Quick Start:

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Add your GEMINI_API_KEY to .env
python main.py
```

API will run at: http://localhost:8000
</result>
</attempt_completion>

