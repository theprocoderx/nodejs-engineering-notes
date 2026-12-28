# 40. AWS Cost Management

## Overview

AWS Cost Management helps users monitor cloud spending, understand billing activity, create budgets, and receive notifications when costs exceed predefined thresholds.

In this lesson, I explored AWS billing information, Free Plan credits, budget configuration, spending thresholds, and email verification for budget notifications.

The primary objective was to understand how to monitor AWS costs and reduce the risk of unexpected charges.

## Learning Objectives

- Understand AWS pricing and billing concepts.
- Explore AWS Free Plan and promotional credits.
- Understand actual cost and forecasted cost.
- Explore AWS Billing and Cost Management.
- Understand AWS Budgets.
- Create a cost budget.
- Configure budget alert thresholds.
- Understand email verification for budget notifications.
- Understand the difference between a budget and a spending limit.
- Identify common causes of unexpected AWS costs.

## 1. AWS Free Plan and Credits

AWS provides a Free Plan that allows eligible users to explore AWS services within the applicable plan limits.

During account setup, my AWS account displayed:

| Item                | Details       |
| ------------------- | ------------- |
| Plan                | Free          |
| Promotional credits | US$100        |
| Remaining period    | 184 days      |
| Credit expiry       | June 28, 2027 |
| Amount due          | US$0.00       |

**Important observations:**

- Promotional credits can cover eligible AWS usage.
- Credits have an expiry date and applicable usage conditions.
- The Free Plan is subject to its own service and usage restrictions.
- Users should monitor their usage instead of assuming every AWS service is free.

## 2. Understanding AWS Billing

AWS Billing provides information about cloud usage and associated costs.

Some important billing concepts are:

### Actual Cost

Actual cost represents the charges recorded for AWS usage during a billing period.

### Forecasted Cost

Forecasted cost is an estimate of expected spending based on available usage and billing data.

### Billing Period

AWS billing information is generally organized into monthly billing periods.

### Amount Due

Amount due represents the outstanding amount payable according to the billing information.

## 3. Understanding AWS Budgets

AWS Budgets allows users to create cost and usage budgets to monitor their AWS spending.

A budget can track spending against a predefined amount and generate notifications when configured thresholds are exceeded.

For example:

- Monthly budget: $10
- Alert threshold: 50%
- Notification condition: Actual cost exceeds $5.

AWS Budgets helps users identify unexpected spending early.

**Important:** An AWS Budget is primarily a monitoring and notification mechanism. It does not automatically prevent additional spending when the budget amount is reached.

## 4. Creating a Cost Budget

I created a budget named:

`My Zero-Spend Budget`

The budget was configured with the following settings:

| Configuration   | Value                            |
| --------------- | -------------------------------- |
| Budget name     | My Zero-Spend Budget             |
| Budget type     | Cost budget                      |
| Budget amount   | US$1.00                          |
| Period          | Monthly                          |
| Start date      | December 1, 2026                 |
| End date        | No end date                      |
| Alert threshold | Actual cost greater than US$0.01 |

The budget was successfully created.

### Budget Dashboard Observations

After creation, AWS displayed the following information:

| Metric                  |       Value |
| ----------------------- | ----------: |
| Budget amount           |     US$1.00 |
| Amount spent            |     US$0.00 |
| Current vs. budgeted    |       0.00% |
| Forecasted amount       | Unavailable |
| Forecasted vs. budgeted |       0.00% |
| Budget health           |     Healthy |
| Threshold status        |          OK |

**Observation:**

The dashboard showed US$0.00 spent against the US$1.00 budget.

The forecasted amount was unavailable, so no meaningful forecast could be evaluated.

## 5. Understanding Budget Alert Thresholds

I configured an alert with the following condition:

`Actual cost > US$0.01`

This means AWS evaluates the actual cost and triggers the configured alert when spending exceeds US$0.01.

The alert configuration showed:

| Setting         | Value        |
| --------------- | ------------ |
| Alert condition | Actual cost  |
| Threshold       | US$0.01      |
| Current status  | Not exceeded |
| Actions         | None         |

### How Budget Alerts Work

The general workflow is:

1. Create a cost budget.
2. Define a spending threshold.
3. Add one or more notification recipients.
4. Verify the email addresses when required.
5. AWS evaluates the budget against actual spending.
6. AWS sends notifications when the configured threshold is exceeded.

## 6. Email Verification for Budget Notifications

AWS requires newly added email recipients to verify their email addresses before receiving budget notifications.

According to the AWS Budget page, recipients added on or after September 30, 2026, must verify their email addresses.

I added two email recipients:

| Email recipient      | Verification status |
| -------------------- | ------------------- |
| 779magan@gmail.com   | Pending             |
| procoderxs@gmail.com | Pending             |

The dashboard displayed:

`Email verification: 0/2 emails verified`

### Verification Process

AWS sends a verification email to each newly added recipient.

The recipient must complete the verification process using the verification link provided by AWS.

After successful verification, the recipient should appear as verified in the AWS Budget settings.

### My Verification Observation

I received two AWS verification emails with the subject:

`Email verification`

The email explained that the address needed to be verified to complete the AWS User Notifications delivery-channel setup.

However, both email addresses continued to show the `Pending` status in the AWS Budget dashboard.

Receiving a verification email does not mean that the email address has been successfully verified.

**Important distinction:**

AWS customer identity verification and AWS Budget email verification are two separate processes.

- Customer identity verification validates the account holder's identity.
- Budget email verification validates an email recipient for notification delivery.

An incomplete customer verification process may affect account access or other AWS functionality, but it has not been established as the cause of the pending budget email verification.

## 7. AWS Budget vs. Spending Limit

A common misconception is that creating a budget automatically restricts AWS spending.

This is incorrect.

| AWS Budget                            | Spending Limit                       |
| ------------------------------------- | ------------------------------------ |
| Monitors spending                     | Restricts spending                   |
| Tracks actual and forecasted costs    | Enforces a spending restriction      |
| Can send notifications                | May block or limit usage             |
| Does not automatically stop resources | Depends on the enforcement mechanism |

For example, creating a $1 budget does not guarantee that AWS services will stop working when spending reaches $1.

Therefore, users should monitor their resources and understand the billing conditions of their AWS plan.

## 8. Common Causes of Unexpected AWS Costs

Some AWS resources and configurations can generate costs if they are not managed properly.

Examples include:

- Running EC2 instances.
- Retained EBS volumes.
- Unreleased Elastic IP addresses.
- Public IPv4 addresses.
- S3 storage and requests.
- Database instances.
- Data transfer.
- Other services with usage-based pricing.

### Cost Management Best Practices

1. Monitor AWS billing regularly.
2. Create budgets with appropriate alert thresholds.
3. Verify notification email addresses.
4. Review actual and forecasted spending.
5. Stop or terminate unused resources as appropriate.
6. Delete unnecessary storage resources after checking their dependencies.
7. Release unused Elastic IP addresses.
8. Review AWS Free Plan and credit eligibility.
9. Avoid enabling paid services without understanding their pricing.
10. Check the billing dashboard before and after practical experiments.

## 9. Important Terminology

| Term                | Explanation                                             |
| ------------------- | ------------------------------------------------------- |
| AWS Billing         | Service for viewing and managing billing information    |
| AWS Budgets         | Tool for monitoring costs and usage                     |
| Cost Budget         | Budget that tracks spending                             |
| Actual Cost         | Recorded cost for AWS usage                             |
| Forecasted Cost     | Estimated future spending                               |
| Budget Threshold    | Configured spending condition                           |
| Budget Alert        | Notification generated when a threshold is exceeded     |
| Promotional Credits | Credits that can cover eligible AWS usage               |
| Email Verification  | Process of verifying notification recipients            |
| Free Plan           | AWS plan with specific eligibility and usage conditions |

## 10. Knowledge Check

1. What is AWS Cost Management?
2. What is AWS Billing?
3. What is AWS Budgets?
4. What is a cost budget?
5. What is the difference between actual cost and forecasted cost?
6. What is a budget threshold?
7. Does an AWS Budget automatically stop resources when the budget amount is reached?
8. What is the purpose of a budget alert?
9. What happens when actual spending exceeds a configured threshold?
10. Why should users verify email addresses added to AWS Budgets?
11. What does `0/2 emails verified` mean?
12. Does receiving a verification email mean the email address is verified?
13. What is the difference between AWS customer identity verification and budget email verification?
14. What is the difference between a budget and a spending limit?
15. Why can running EC2 instances generate unexpected costs?
16. Why should unused EBS volumes be reviewed?
17. What is the purpose of releasing an unused Elastic IP address?
18. Why should AWS promotional credits and their expiry dates be monitored?
19. Why is it important to monitor actual and forecasted spending?
20. What are some best practices for avoiding unexpected AWS costs?

## Conclusion

In this lesson, I explored AWS Cost Management and learned how to monitor cloud spending using AWS Billing and AWS Budgets.

I successfully created a monthly cost budget named `My Zero-Spend Budget` with a US$1.00 budget amount and an actual-cost alert threshold of US$0.01.

The budget dashboard showed US$0.00 spent and a healthy budget status. However, both notification email recipients remained pending verification.

This practical exercise demonstrated that creating a budget, configuring an alert, and verifying notification recipients are separate steps.

**Key takeaway:** AWS Budgets helps monitor spending and notify users about potential cost increases, but effective cost management also requires regular resource monitoring and cleanup.
