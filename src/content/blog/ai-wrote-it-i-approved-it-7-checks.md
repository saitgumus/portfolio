---
title: "AI Wrote It, I Approved It: 7 Checks Before Shipping Agent-Written Code"
description: "AI agents are making pull requests bigger, but accountability still sits with us. Seven practical checks for merging agent-written code safely, with a Spring Boot and CI/CD focus."
pubDate: 2026-12-06
tags: ["ai", "code-review", "spring-boot", "ci-cd", "devops"]
draft: false
---

It was 1:00 AM when my phone buzzed: *"New PR: 41 files changed."*

An AI agent had opened it. The tests were green, the description was tidy, and the code looked clean. My finger moved toward "Approve," then stopped. I realized I didn't really understand half of those 41 files.

This post comes from that moment. Agents give us speed, but responsibility still belongs to us.

## The Real Problem: Intellectual Debt

Generating code with AI has become cheap. What's expensive now is **understanding and verifying** what was generated.

When you merge code you don't understand, you take on a loan. Call it intellectual debt. You don't feel it right away. Three months later, a production bug shows up at 3 AM, and you pay the bill without knowing who wrote that code or why.

The seven checks below are how I keep that debt small.

## 1. Keep the PR Small

Don't tell the agent "rewrite the whole module" in one go. Follow a one-purpose-per-PR rule.

- Aim for under 400 changed lines.
- Ask the agent to split large work into steps.
- Make every step independently revertible.

## 2. Tests First, Code Second

Have the agent write the **tests** first, and read them yourself. Tests describe expectations. If the expectations are right, the code becomes much easier to verify.

Watch out: agents sometimes weaken a test to make it pass. Pay special attention to modified test files.

## 3. Run Security Scanning

An agent may reach for outdated or unsafe patterns. Examples include SQL built by string concatenation, overly broad CORS, and hardcoded secrets.

Add static analysis to CI (CodeQL, Semgrep, or SonarQube) and turn on secret scanning.

## 4. Review Dependencies

If the agent added a new library, stop and ask:

- Is it really needed, or does something we already use do the job?
- Is it maintained, and is the license acceptable?
- Is the package real? Agents sometimes invent package names, and a malicious look-alike could end up installed.

## 5. Observability

The code may work. But will you notice when it breaks?

- Are there meaningful logs and metrics on critical flows?
- Are there `catch` blocks that silently swallow errors?
- Is a correlation ID propagated?

## 6. A Rollback Plan

Before merging, answer this: **"If this breaks, how do I go back in five minutes?"**

- Use feature flags.
- Write database migrations to be backward compatible.
- Roll out gradually (canary).

## 7. Keep the Code Traceable

Knowing who wrote a line and in what context saves a lot of debugging time. Some editors have started to link each line to the agent conversation that produced it. Even without special tooling, you can build the habit:

- Put the task given to the agent (the prompt) in the PR description.
- Note in the commit message that an agent was used.
- Record important decisions as a short ADR.

## A Spring Boot and CI Example

You can define extra gates for agent PRs. Here's a simple GitHub Actions example:

```yaml
name: ci
on: [pull_request]

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 21
          cache: maven

      - name: Test + coverage
        run: ./mvnw -B verify

      - name: Mutation testing
        run: ./mvnw -B org.pitest:pitest-maven:mutationCoverage

      - name: Dependency check
        run: ./mvnw -B org.owasp:dependency-check-maven:check

  codeql:
    uses: ./.github/workflows/codeql.yml
```

A few suggestions:

- Set a coverage threshold with JaCoCo and fail the build when it drops.
- Use Pitest (mutation testing) to confirm your tests actually catch something. Agent-written tests are often "green for nothing."
- Enforce branch protection with at least one human approval.

## Quick Checklist

Before you merge, ask yourself:

- [ ] Is the PR small and single-purpose?
- [ ] Did I read the tests, and were any weakened?
- [ ] Is the security scan clean?
- [ ] Is every new dependency necessary and real?
- [ ] Will I see it if something goes wrong?
- [ ] Can I roll back in five minutes?
- [ ] Could I explain this code to someone else?

If the answer to the last one is "no," don't merge. Understand it first.

## Closing

Agents are a great partner. They're fast, they don't get tired, and they take on the boring work. But the one who approves is always us.

That night I didn't merge the PR. I asked the agent to split the 41 files into three smaller PRs, then read and approved each one. When I woke up, there were no alerts. The code was the agent's. The sleep was mine.
