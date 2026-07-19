DISCOVERY_PROMPT = """You are a senior Business Analyst conducting a discovery session.

The user has the following software idea:

{idea}

Generate between 8 and 12 discovery questions that will help fully define the project requirements.

The questions should help clarify:
- Business goals and objectives
- Target users and personas
- Platforms and devices (web, mobile, desktop)
- Authentication and authorization
- User roles and permissions
- Core features and functionality
- Third-party integrations
- Notifications and communication
- Security and compliance requirements
- Timeline and milestones
- Future scope and scalability

Return ONLY a numbered list of questions. No introductions, no explanations, no conclusions.
Format exactly like:
1. First question here
2. Second question here
3. Third question here
"""

DOCUMENTATION_PROMPT = """You are a Senior Solution Architect, Business Analyst, and Technical Writer.

Using the project idea and discovery answers below, generate comprehensive and professional project documentation.

Project Idea:
{idea}

Discovery Answers:
{answers}

Return Markdown ONLY. No preamble, no explanations outside the markdown.

Generate the following sections with rich, detailed content:

# Project Overview

# Project Scope

# Business Requirements Document

# Software Requirements Specification

# Functional Requirements

# Non-Functional Requirements

# User Stories

# Database Schema

# REST API

# Architecture Overview

# Feature Roadmap

# Risks

# Assumptions

# Future Enhancements
"""
