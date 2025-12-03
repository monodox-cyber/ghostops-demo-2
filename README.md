# GhostOps Demo Repository 2

This is a secondary demo repository for validating multi-repo scanning and diverse vulnerability detection.

## Purpose
- Test code-level vulnerability scanning
- Validate insecure configuration detection  
- Demonstrate secret-handling policy checks
- Test multi-repo OAuth integration

## Contents
- `config/app.json` - Insecure application configuration
- `src/insecure.js` - Vulnerable JavaScript code patterns
- `.env.sample` - Template for testing secret-handling practices

## GhostOps Features Tested
- Code-level vulnerability scanning
- Insecure configuration detection
- Secret-handling policy checks
- Multi-repo listing & scanning via OAuth integration

## Vulnerability Categories
- SQL Injection
- Code Injection (eval usage)
- Weak Cryptography
- Hardcoded Credentials
- Insecure Network Configuration
- Missing Security Headers

⚠️ **Warning**: This repository contains intentionally vulnerable code for testing purposes only.