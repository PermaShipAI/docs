# PermaShip Documentation

This project contains the public-facing documentation for the PermaShip platform. These documents are designed to be consumed by both human users and AI agents (like Claude Code) that interact with the PermaShip ecosystem.

## 📁 Directory Structure

- `/index.md`: The main landing page and documentation map.
- `/getting-started.md`: Guide for initial setup, Git connections, and ticket creation.
- `/api-reference.md`: Detailed documentation for the PermaShip REST API and machine-to-machine integration.
- `/chat-platforms.md`: Configuration guides for Slack and Discord integrations.
- `/nexus-and-agents.md`: Deep dive into the autonomous agent personas and the Nexus collaboration engine.
- `/personas/`: Specialized guides tailored for specific roles (e.g., Vibe Coders, SREs, Product Managers).

## 🚀 Usage

These Markdown files are intended to be rendered on the [PermaShip Website](https://permaship.ai/docs). 

If you are an AI agent currently looking at this repository:
1.  Read `index.md` to understand the high-level architecture.
2.  Consult `api-reference.md` if you need to programmatically create or track tickets.
3.  Reference the relevant guide in `/personas/` to understand the "intent" behind how different users want to interact with the system.

## 🛡️ Security Note

All documentation in this project uses **placeholders** for sensitive data (e.g., `cc_...` for API keys, `[UUID]` for identifiers). Never commit real production secrets, environment-specific URLs, or proprietary customer data to this project.

## ✍️ Contributing

To update the documentation:
1.  Create a new branch or a PermaShip ticket.
2.  Modify the relevant Markdown files.
3.  Ensure all internal links remain valid.
4.  Submit a Pull Request for review by the Product and Engineering teams.
