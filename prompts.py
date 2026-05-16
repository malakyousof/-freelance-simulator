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

# Made with Bob
