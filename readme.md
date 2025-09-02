# WhatsApp Clone - Chat Application

A simple WhatsApp-inspired chat application built with Node.js and Express that allows users to send, view, edit, and delete messages.

# Features

View All Chats: See all messages in a WhatsApp-like interface

Create New Messages: Send new messages with sender, receiver, and message content

Edit Messages: Modify existing messages

Delete Messages: Remove messages you no longer want

WhatsApp-inspired UI: Modern interface with WhatsApp's color scheme

# Pages Overview

1. Main Chat View (index.ejs)

Displays all chat messages in a card-based layout

Shows sender, receiver, message content, and timestamp

Includes edit and delete options for each message

Features a "New Chat" button to create new messages

Responsive design that works on mobile and desktop

2. New Message Form (new.ejs)
Clean form to create new chat messages

Fields for sender name, receiver name, and message content

WhatsApp-themed design with appropriate icons

Cancel button to return to the main view

Form validation for all fields

3. Edit Message Form (edit.ejs)

Interface to modify existing messages

Pre-fills the form with the current message content

Clearly displays which user's message is being edited

Save and cancel options

Consistent styling with the rest of the application