# 38. Creating an AWS Account

## 1. Introduction

Amazon Web Services (AWS) is a cloud computing platform that provides on-demand infrastructure and services such as virtual servers, storage, databases, networking, and serverless computing.

Before using AWS services such as EC2, S3, RDS, and Lambda, we generally need an AWS account.

In this lesson, we explored the AWS account registration process through our tutor's demonstration. We observed the complete signup workflow, including email verification, personal information, payment verification, identity verification, support plan selection, root-user login, and Multi-Factor Authentication (MFA).

**Note:** This lesson is based on visual observation and analysis of the tutor's demonstration. We did not complete our own AWS account registration because of payment verification difficulties.

---

## 2. Requirements for Creating an AWS Account

The AWS registration process generally requires:

- A valid email address.
- An account name.
- A strong password.
- A valid mobile number.
- Personal information and billing address.
- An accepted payment method.
- Identity verification information, where requested.
- A supported authentication method for additional security.

The exact requirements may vary depending on the AWS signup experience and account verification requirements.

---

## 3. Step 1: Email Address and Account Creation

The first step of AWS registration involves providing:

1. Email address.
2. AWS account name.
3. Password.

For our demonstration, we used the account name:

`ProCoderX`

After submitting the information, AWS sends a One-Time Password (OTP) to the registered email address.

We enter the received OTP to verify ownership of the email address.

**Purpose:** Email verification ensures that the user has access to the email address associated with the AWS account.

---

## 4. Step 2: Contact Information

After email verification, AWS asks for additional information.

The registration form includes:

- Country or region.
- Country calling code.
- Mobile number.
- Personal or business account information.
- Billing/contact address.

For our learning account, we select the appropriate personal account information.

Accurate contact information is important because AWS may use it for account notifications, billing communication, and identity verification.

---

## 5. Step 3: Payment Information

AWS requests payment information to verify the account and establish a payment method.

During our tutor's demonstration, we observed two payment methods for an AWS India account.

### 5.1 UPI AutoPay

UPI AutoPay allows AWS to collect eligible future bills automatically.

The observed registration flow displayed an automatic payment limit of ₹15,000.

Important points:

- A UPI application is required.
- The user scans the QR code displayed by AWS.
- The user approves the AutoPay mandate.
- AWS can automatically collect eligible future bills according to the authorized mandate.
- The mandate can be cancelled through AWS Billing settings or the supported bank/UPI mandate management process.

**Important:** ₹15,000 is the displayed automatic payment limit, not an immediate deduction of ₹15,000.

### 5.2 Credit or Debit Card

AWS also supports eligible credit and debit cards.

During our observation, the payment form displayed:

- Cardholder name.
- Card number.
- Expiration date.
- Security code (CVV).
- Billing address.

For an AWS India signup, the registration screen displayed a refundable ₹2 payment-method verification transaction.

AWS may also perform a temporary USD $1 (or equivalent) authorization depending on its verification process.

### Card Payment Experiment

We attempted the payment verification process using two debit cards:

| Card                 | Bank | Observation                                          |
| -------------------- | ---- | ---------------------------------------------------- |
| Our debit card       | SBI  | Payment verification did not complete successfully.  |
| Brother's debit card | HDFC | The transaction was declined after OTP verification. |

During the experiment:

- The SBI card did not proceed to the expected OTP verification stage.
- The HDFC card received an OTP, but the payment was declined after submitting it.
- The HDFC card had Domestic Online/E-commerce usage disabled.
- International online transaction settings and card eligibility were also potential factors requiring verification.

**Learning:** A debit card being enabled for ATM withdrawals or physical merchant transactions does not necessarily mean it can be used for online payments.

The card must support the transaction type and payment verification requirements imposed by AWS and the issuing bank.

### Important Security Considerations

Before using a debit or credit card:

1. Verify that online transactions are enabled.
2. Check domestic and international transaction settings as applicable.
3. Check the card's online transaction limit.
4. Understand whether automatic payment authorization is required.
5. Never share card details, CVV, or OTP with anyone.

**Our practical limitation:** We could not complete payment verification because of card restrictions and banking-access difficulties. Therefore, we decided to continue this lesson through visual observation and postpone actual AWS account creation until a practical requires it.

---

## 6. Step 4: Identity Verification

After payment verification, AWS may request identity information to verify the account owner.

During the tutor's demonstration, we observed the following information:

- Identity document type.
- Identity document number.
- Name appearing on the identity document.
- Account purpose.
- Ownership type.

### Account Purpose

We select:

`Personal use`

### Ownership Type

We select:

`Individual`

### Identity Document

The demonstration showed identity document options such as:

- PAN Card.
- Voter ID.

We select the appropriate document and enter the information requested.

The name entered during registration should match the name appearing on the selected identity document.

**Important:** Only provide genuine identity information belonging to the actual account owner.

---

## 7. Step 5: Mobile Number Verification

After submitting the identity information, AWS proceeds to mobile verification.

The process includes:

1. Entering the mobile number.
2. Selecting the verification method.
3. Completing the CAPTCHA, if displayed.
4. Requesting the verification code.
5. Receiving the OTP through the selected method.
6. Entering the OTP.
7. Confirming the mobile number.

AWS may provide supported verification options such as SMS or automated voice call.

**Purpose:** Mobile verification helps AWS confirm the contact number associated with the account.

---

## 8. Step 6: Selecting an AWS Support Plan

After completing the required verification steps, AWS displays the available support plan options.

During the demonstration, we selected:

`Basic Support – Free`

### Basic Support Plan

The Basic Support plan is suitable for users who are learning AWS and exploring its services.

It provides:

- Account and billing support resources.
- Documentation.
- AWS service documentation.
- AWS re:Post community resources.
- Service health information.

It does not provide the same technical support benefits as paid AWS support plans.

**Our selection:** Basic Support – Free.

We continue by submitting the selection.

---

## 9. Step 7: AWS Account Creation Confirmation

After completing the registration process, AWS displays a confirmation message.

The tutor's demonstration showed a congratulatory message:

**Congratulations! Thank you for choosing AWS.**

The page also displayed a button:

`Go to the AWS Management Console`

We click this button to proceed to the AWS Management Console sign-in process.

At this stage, AWS account registration has been completed in the demonstrated workflow.

---

## 10. Step 8: Signing In as the Root User

After account creation, we access the AWS Management Console.

AWS provides different identity types for accessing its services.

For the initial account owner, we use the Root User.

### What Is an AWS Root User?

The root user is the primary identity associated with an AWS account.

It is created during account registration and uses the registered email address and password.

The root user has unrestricted access to the AWS account, including permissions to perform highly privileged account-management operations.

### Root User Login Process

1. Open the AWS Management Console.
2. Select Root User.
3. Enter the registered email address.
4. Enter the account password.
5. Complete the required authentication steps.

**Security recommendation:** Avoid using the root user for everyday AWS administration. Use an appropriately permissioned IAM identity instead.

---

## 11. Step 9: Enabling Multi-Factor Authentication (MFA)

After signing in, the demonstration prompts us to configure Multi-Factor Authentication (MFA).

MFA provides an additional authentication layer beyond the account password.

Even if someone obtains the password, they cannot easily access the account without the additional authentication factor.

### What Is an Authenticator App?

An authenticator application generates time-based One-Time Passwords (TOTP).

Examples include:

- Google Authenticator.
- Microsoft Authenticator.
- Other compatible authenticator applications.

### MFA Configuration Process

**Step 1: Select an MFA method**

We select:

`Authenticator App`

**Step 2: Install an authenticator application**

Install a compatible authenticator app on your mobile device.

**Step 3: Scan the QR Code**

AWS displays a QR code on the screen.

Open the authenticator application and scan the QR code.

**Step 4: Generate Authentication Codes**

After scanning, the application generates a time-based OTP.

**Step 5: Enter Two Consecutive MFA Codes**

The AWS registration screen asks for two consecutive authentication codes.

1. Enter the first generated code.
2. Wait for the next code to appear.
3. Enter the second code.

**Step 6: Register MFA**

Click:

`Register MFA`

After successful verification, MFA is registered with the AWS root user.

**Step 7: Continue to the Console**

Click:

`Continue to Console`

We are now redirected to the AWS Management Console.

### MFA Security Best Practices

- Never share authenticator codes.
- Keep backup or recovery information secure.
- Protect access to your authenticator application.
- Avoid losing access to your registered MFA device.
- Use MFA for the root user without exception.

---

## 12. Step 10: Exploring the AWS Management Console

After successful authentication, we reach the AWS Management Console home page.

The AWS Management Console is a web-based interface for accessing and managing AWS services.

During the demonstration, we observed several major AWS services.

### 12.1 Amazon EC2

**Amazon Elastic Compute Cloud (EC2)** provides virtual servers in the cloud.

We can use EC2 to:

- Launch virtual machines.
- Install software.
- Run web applications.
- Configure networking.
- Connect to Linux servers using SSH.
- Host backend applications.

EC2 will be our focus in the next lesson.

### 12.2 Amazon S3

**Amazon Simple Storage Service (S3)** is an object storage service.

It can store:

- Images.
- Videos.
- Documents.
- Backups.
- Application files.
- Static website assets.

### 12.3 Amazon RDS

**Amazon Relational Database Service (RDS)** is a managed relational database service.

It supports database engines such as:

- MySQL.
- PostgreSQL.
- MariaDB.
- Oracle.
- Microsoft SQL Server.

RDS helps developers create and manage relational databases without handling every database administration task manually.

### 12.4 AWS Lambda

**AWS Lambda** is a serverless compute service.

It allows developers to execute code without manually provisioning and managing servers.

Common use cases include:

- Event-driven applications.
- Backend API functions.
- Automated tasks.
- File-processing workflows.
- Scheduled jobs.

---

## 13. AWS Account Registration Workflow

The following diagram summarizes the signup process observed in the tutor's demonstration.

```text
              AWS ACCOUNT REGISTRATION
                         |
                         v
              Enter Email and Password
                         |
                         v
                Verify Email Using OTP
                         |
                         v
               Enter Contact Information
                         |
                         v
                Provide Payment Details
                         |
                         v
                 Payment Verification
                         |
                         v
                Identity Verification
                         |
                         v
                Mobile Number Verification
                         |
                         v
                Select Support Plan
                         |
                         v
                 Account Confirmation
                         |
                         v
                Root User Sign In
                         |
                         v
                  Configure MFA
                         |
                         v
                AWS Console Home
                         |
                         v
                Explore AWS Services
```

---

## 14. Important Concepts Learned

| Concept                | Description                                                            |
| ---------------------- | ---------------------------------------------------------------------- |
| AWS Account            | An account used to access and manage AWS cloud resources.              |
| AWS Builder ID         | A separate personal identity used to access supported AWS experiences. |
| Root User              | The primary identity associated with an AWS account.                   |
| Payment Verification   | A process used to verify the payment method and account.               |
| UPI AutoPay            | An authorization for automatic recurring payments.                     |
| Basic Support          | AWS's basic support plan.                                              |
| MFA                    | Multi-Factor Authentication adds another authentication factor.        |
| Authenticator App      | Generates time-based authentication codes.                             |
| AWS Management Console | A web interface for managing AWS services.                             |
| EC2                    | Cloud-based virtual computing instances.                               |
| S3                     | Object storage service.                                                |
| RDS                    | Managed relational database service.                                   |
| Lambda                 | Serverless compute service.                                            |

---

## 15. Practical Status

This lesson was completed through visual observation and analysis of the tutor's demonstration.

| Activity                                   | Status                   |
| ------------------------------------------ | ------------------------ |
| Understand AWS account registration        | Observed                 |
| Understand email verification              | Observed                 |
| Understand contact information             | Observed                 |
| Explore UPI AutoPay                        | Observed                 |
| Explore debit/credit card verification     | Attempted                |
| Understand payment verification failure    | Practically investigated |
| Understand identity verification           | Observed                 |
| Understand mobile verification             | Observed                 |
| Understand Basic Support                   | Observed                 |
| Understand root-user authentication        | Observed                 |
| Understand authenticator-based MFA         | Observed                 |
| Explore AWS Console services               | Observed                 |
| Complete personal AWS account registration | Deferred                 |

**Important:** We have not independently verified a completed AWS account, activated AWS services, or launched any cloud resources.

We will create our own AWS account when an actual cloud practical requires it and when a suitable payment-verification method is available.

---

## 16. Knowledge Check

### Questions and Answers

**1. What is AWS?**

AWS (Amazon Web Services) is a cloud computing platform that provides computing, storage, networking, database, and other cloud services on demand.

**2. Why do we need an AWS account?**

An AWS account allows us to access, configure, and manage AWS cloud services and resources.

**3. What information is generally required during AWS account registration?**

A valid email address, password, account name, contact information, billing information, and any required identity verification details.

**4. Why does AWS verify an email address?**

To confirm that the user has access to the email address associated with the AWS account.

**5. What is the purpose of mobile number verification?**

It helps AWS verify the registered contact number and can support account security and communication.

**6. What payment methods did we observe during AWS India registration?**

UPI AutoPay and eligible credit or debit cards.

**7. What is UPI AutoPay?**

UPI AutoPay is a recurring payment authorization that allows AWS to automatically collect eligible future bills.

**8. Does the ₹15,000 UPI AutoPay limit mean AWS immediately deducts ₹15,000?**

No. It is the displayed automatic payment limit, not an immediate deduction.

**9. What is the purpose of payment verification?**

It helps AWS verify the payment method and prevent fraudulent account registrations.

**10. Why might a debit card transaction be declined?**

A transaction may be declined because online usage is disabled, the card does not support the required transaction type, the bank blocks the transaction, or the payment verification requirements are not satisfied.

**11. What is the difference between ATM transactions and online transactions?**

ATM transactions are used for cash withdrawals, while online transactions are payments made through websites or applications.

**12. What is an AWS Root User?**

The root user is the primary identity associated with an AWS account and has unrestricted access to account resources and management operations.

**13. Why should we protect the root user account?**

Because it has extensive privileges and unauthorized access could compromise the entire AWS account.

**14. What is an AWS Support Plan?**

An AWS Support Plan defines the level of support and assistance available for an AWS account.

**15. Which support plan did we select in the demonstration?**

Basic Support – Free.

**16. What is Multi-Factor Authentication (MFA)?**

MFA is a security mechanism that requires an additional authentication factor beyond the password.

**17. Why is MFA important for AWS?**

It provides an additional layer of protection against unauthorized account access.

**18. What is an authenticator application?**

An authenticator application generates time-based one-time passwords used for additional authentication.

**19. What is TOTP?**

TOTP stands for Time-Based One-Time Password. It generates temporary authentication codes based on time and a shared secret.

**20. Why does AWS ask for two consecutive MFA codes during initial authenticator setup?**

To verify that the authenticator application is correctly synchronized with AWS.

**21. What is the AWS Management Console?**

It is a web-based interface used to access and manage AWS services.

**22. What is Amazon EC2?**

Amazon Elastic Compute Cloud is a service that provides virtual computing instances in the cloud.

**23. What is Amazon S3?**

Amazon Simple Storage Service is an object storage service used to store and retrieve data.

**24. What is Amazon RDS?**

Amazon Relational Database Service is a managed relational database service.

**25. What is AWS Lambda?**

AWS Lambda is a serverless compute service that executes code in response to events without requiring users to manage servers.

**26. What is the difference between EC2 and Lambda?**

EC2 provides virtual computing instances that users manage, whereas Lambda executes code in response to events without requiring users to provision servers.

**27. Should we use the root user for everyday AWS operations?**

No. We should use an appropriately permissioned IAM identity for regular administration and reserve root access for tasks that specifically require it.

**28. Does creating an AWS Free Plan account mean every AWS service is free?**

No. Free Plan benefits have eligibility conditions, service restrictions, usage limits, and applicable terms. Usage outside those benefits can result in charges.

**29. What should we do before creating AWS resources?**

Understand the service pricing, review Free Plan eligibility, configure billing safeguards, and monitor resource usage.

**30. Did we complete our own AWS account registration in this lesson?**

No. We studied the process through visual observation and investigated payment verification problems. Actual account creation was deferred.

---

## 17. Key Takeaways

After completing this lesson, we understand:

- The general AWS account registration workflow.
- Email and mobile number verification.
- Payment methods available during AWS India registration.
- The difference between UPI AutoPay and card payments.
- Why payment verification can fail.
- The purpose of identity verification.
- The AWS Basic Support plan.
- Root-user authentication.
- How authenticator-based MFA works.
- The purpose of the AWS Management Console.
- The basic functions of EC2, S3, RDS, and Lambda.

The most important security lesson is that AWS account credentials and root-user access must be protected using strong authentication and MFA.

---

## 18. Next Lesson

**Lesson 39 — Introduction to Amazon EC2**

In the next lesson, we will explore Amazon EC2 and understand how cloud-based virtual machines work.

Topics to study:

- What is Amazon EC2?
- Why do we need EC2?
- What is an EC2 instance?
- EC2 instance types.
- AMIs (Amazon Machine Images).
- Key pairs.
- Security groups.
- Public and private IP addresses.
- Connecting to EC2 instances using SSH.

---

## 19. References

- [AWS Official Website](https://aws.amazon.com/)
- [AWS Free Tier](https://aws.amazon.com/free/)
- [AWS Account Creation](https://portal.aws.amazon.com/billing/signup)
- [AWS Management Console](https://console.aws.amazon.com/)
- [AWS Identity and Access Management (IAM)](https://aws.amazon.com/iam/)
- [AWS Multi-Factor Authentication](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html)
- [AWS Billing and Cost Management](https://aws.amazon.com/aws-cost-management/)
- [Amazon EC2 Documentation](https://docs.aws.amazon.com/ec2/)

---

**Author:** ProCoderX

**Learning Path:** Node.js Engineering Notes → Networking → AWS Fundamentals

**Website:** https://procoderx.com  
**Developer Links:** https://procodrr.com
