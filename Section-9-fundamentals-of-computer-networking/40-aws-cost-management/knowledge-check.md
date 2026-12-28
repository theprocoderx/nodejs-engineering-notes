# 10. Knowledge Check – Answers

### 1. What is AWS Cost Management?

AWS Cost Management is a collection of tools and features that help users monitor, analyze, manage, and optimize their AWS spending.

It helps users understand cloud costs, track usage, create budgets, and reduce unexpected expenses.

### 2. What is AWS Billing?

AWS Billing provides information about AWS service usage, associated costs, invoices, payments, and billing history.

It helps users understand how much they are spending on AWS services.

### 3. What is AWS Budgets?

AWS Budgets is an AWS cost management tool that allows users to create custom budgets to monitor their AWS costs and usage.

It can send notifications when actual or forecasted spending reaches predefined thresholds.

### 4. What is a cost budget?

A cost budget is a budget that tracks AWS spending against a predefined amount over a specified period.

For example, a user can create a monthly cost budget of $10 to monitor monthly AWS expenses.

### 5. What is the difference between actual cost and forecasted cost?

- **Actual cost:** The recorded cost of AWS usage during a billing period.
- **Forecasted cost:** An estimate of the expected cost based on available usage and billing data.

Actual cost represents recorded spending, whereas forecasted cost estimates future spending.

### 6. What is a budget threshold?

A budget threshold is a predefined spending level or percentage used to trigger a budget notification.

For example, if a monthly budget is $100 and the threshold is 80%, AWS can send an alert when actual spending exceeds $80.

### 7. Does an AWS Budget automatically stop resources when the budget amount is reached?

No. An AWS Budget does not automatically stop resources or prevent additional spending when the budget amount is reached.

It primarily monitors costs and sends notifications. Automated actions can be configured separately where supported, but a budget alone is not a spending cap.

### 8. What is the purpose of a budget alert?

A budget alert notifies users when actual or forecasted spending reaches or exceeds a configured threshold.

It helps users identify unexpected spending and take corrective action.

### 9. What happens when actual spending exceeds a configured threshold?

AWS evaluates the budget against its configured threshold and can send a notification to the verified email recipients or other configured notification destinations.

The alert does not automatically stop the resources generating the cost.

### 10. Why should users verify email addresses added to AWS Budgets?

AWS requires newly added email recipients to verify their email addresses before receiving budget notifications.

Verification helps ensure that notifications are delivered to the intended email addresses.

### 11. What does `0/2 emails verified` mean?

It means that two email addresses have been added as budget notification recipients, but neither has completed the required verification process.

Both addresses are still pending verification.

### 12. Does receiving a verification email mean the email address is verified?

No. Receiving the verification email only means AWS has sent a verification request.

The recipient must successfully complete the verification process before the email address is marked as verified.

### 13. What is the difference between AWS customer identity verification and budget email verification?

These are two separate verification processes.

- **Customer identity verification:** Validates the identity of the AWS account holder using the required identity information and documents.
- **Budget email verification:** Validates an email address so AWS can send budget notifications to that recipient.

Completing one process does not automatically complete the other.

### 14. What is the difference between a budget and a spending limit?

- **Budget:** Monitors AWS spending against a predefined amount and can generate notifications when thresholds are exceeded.
- **Spending limit:** Restricts spending or usage according to an enforced limit.

An AWS Budget is not automatically a hard spending limit. Additional controls are required to restrict resource usage or spending.

### 15. Why can running EC2 instances generate unexpected costs?

EC2 instances can generate costs while running because AWS charges for compute usage according to the instance type, pricing model, and applicable plan conditions.

Additional costs may also arise from attached storage, data transfer, public IPv4 addresses, and other associated resources.

### 16. Why should unused EBS volumes be reviewed?

EBS volumes can continue generating storage charges even after their associated EC2 instances have been stopped or terminated, depending on their configuration.

Users should identify and delete unnecessary volumes after checking that they do not contain required data.

### 17. What is the purpose of releasing an unused Elastic IP address?

Releasing an unused Elastic IP address returns the public IPv4 address to AWS and prevents potential charges associated with retaining it.

Disassociating an Elastic IP address does not release it. The address must be explicitly released when it is no longer needed.

### 18. Why should AWS promotional credits and their expiry dates be monitored?

AWS promotional credits have specific eligibility conditions and expiry dates.

Monitoring them helps users understand how much credit remains, which services are eligible, and when the credits will expire.

Users should not assume that all AWS services or usage are covered by promotional credits.

### 19. Why is it important to monitor actual and forecasted spending?

Monitoring actual and forecasted spending helps users:

- Understand current AWS expenses.
- Identify unexpected cost increases.
- Estimate future spending.
- Detect potentially expensive resource usage.
- Take corrective action before costs increase further.

### 20. What are some best practices for avoiding unexpected AWS costs?

Some important AWS cost management best practices include:

1. Monitor AWS Billing and Cost Management regularly.
2. Create AWS Budgets with appropriate alert thresholds.
3. Verify budget notification email addresses.
4. Review actual and forecasted spending.
5. Stop or terminate unused EC2 instances as appropriate.
6. Review and delete unnecessary EBS volumes.
7. Release unused Elastic IP addresses.
8. Monitor S3 storage and other usage-based services.
9. Understand the pricing of AWS services before using them.
10. Monitor promotional credits and their expiry dates.
11. Review resource usage after completing practical experiments.
12. Delete unnecessary resources while checking their dependencies and retained data.
