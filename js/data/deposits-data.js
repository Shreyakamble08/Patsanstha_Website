
/*
|--------------------------------------------------------------------------
| DEPOSIT PRODUCTS DATA
|--------------------------------------------------------------------------
| All five deposit products are stored here.
| The page layout will be created separately in js/pages/deposits.js.
|--------------------------------------------------------------------------
*/

window.DEPOSIT_PRODUCTS = {

    /* =========================================================
       1. SAVINGS ACCOUNT
    ========================================================= */
    "savings-account": {
        id: "savings-account",
        name: "Savings Account",
        icon: "fa-piggy-bank",
        category: "Everyday banking",

        hero: {
            kicker: "Everyday banking · Everyday confidence",
            title: "A simple way to save with purpose.",
            description: "A Savings Account helps you keep everyday money organised while building a consistent habit of saving for the things that matter.",
            visualTitle: "Save a little.",
            visualSubtitle: "Grow a lot.",
            visualDescription: "Make a regular saving habit part of your everyday life."
        },

        overview: {
            eyebrow: "A foundation for everyday banking",
            title: "Keep your everyday money organised.",
            description: "A Savings Account offers a convenient way to manage everyday money while maintaining a balance for planned and unexpected needs.",
            purpose: "Everyday banking, personal savings and building a consistent saving habit."
        },

        highlights: [
            { label: "Minimum balance", value: "₹1,000" },
            { label: "Initial deposit", value: "₹500" },
            { label: "Interest credit", value: "Quarterly" }
        ],

        features: [
            {
                title: "Key features",
                icon: "fa-list-check",
                items: [
                    "A convenient account for everyday banking.",
                    "Keep personal savings organised.",
                    "Deposit and withdraw money as per account rules.",
                    "Interest credited as per applicable terms."
                ]
            },
            {
                title: "Member benefits",
                icon: "fa-handshake",
                items: [
                    "Build a regular saving habit.",
                    "Keep money available for planned needs.",
                    "Get assistance from the branch team.",
                    "Understand account conditions before opening."
                ]
            }
        ],

        eligibility: [
            "Individuals, singly or jointly.",
            "Minors through a guardian, where permitted.",
            "Membership as required by the society's bye-laws."
        ],

        documents: [
            "PAN card or Form 60, where permitted.",
            "Proof of identity and address, such as Aadhaar or another officially valid document.",
            "Recent passport-size photographs.",
            "Nominee details, if nomination is requested."
        ],

        terms: [
            { label: "Minimum balance", value: "₹1,000" },
            { label: "Initial deposit", value: "₹500" },
            { label: "Interest rate", value: "3.00% per annum" },
            { label: "Interest credit frequency", value: "Quarterly" },
            { label: "Withdrawal conditions", value: "As per applicable account rules" },
            { label: "Service charges", value: "As per the society's service charge schedule" }
        ],

        termsNote: "Please check the latest account conditions and applicable rates with the branch before opening your Savings Account.",

        faqs: [
            {
                question: "What is the current interest rate for a Savings Account?",
                answer: "Interest rates may be revised from time to time. Please contact the branch or refer to the latest approved rate notice for the current rate."
            },
            {
                question: "Do I need to become a member to open an account?",
                answer: "Membership requirements depend on the society's bye-laws and account rules. The branch team can explain the applicable process."
            },
            {
                question: "Can I start my enquiry online?",
                answer: "Yes. Use the enquiry link on this page to share your interest. The society's team can guide you through the next steps and any in-person formalities."
            },
            {
                question: "Which documents should I bring to the branch?",
                answer: "Please refer to the document checklist above. Confirm the latest KYC requirements with the branch before visiting."
            }
        ]
    },


    /* =========================================================
       2. CURRENT ACCOUNT
    ========================================================= */
    "current-account": {
        id: "current-account",
        name: "Current Account",
        icon: "fa-briefcase",
        category: "Business banking",

        hero: {
            kicker: "Banking built around your business",
            title: "Keep your business moving.",
            description: "Manage regular receipts and payments with an account designed for businesses, traders and professionals.",
            visualTitle: "Business banking.",
            visualSubtitle: "Made practical.",
            visualDescription: "Keep your business transactions organised."
        },

        overview: {
            eyebrow: "Introduction",
            title: "A practical account for everyday business.",
            description: "A Current Account is intended for businesses and individuals who regularly receive and make payments. It helps keep business transactions organised and makes everyday financial management more convenient.",
            purpose: "Regular business receipts, payments and transaction management."
        },

        highlights: [
            { label: "Account purpose", value: "Business" },
            { label: "Transaction pattern", value: "Frequent" },
            { label: "Account records", value: "Statements" }
        ],

        features: [
            {
                title: "Key features",
                icon: "fa-list-check",
                items: [
                    "Suited to frequent transactions.",
                    "Account statements for bookkeeping.",
                    "Available to different business structures.",
                    "Transaction records for easier tracking."
                ]
            },
            {
                title: "Member benefits",
                icon: "fa-handshake",
                items: [
                    "Separates business and personal money.",
                    "Clear transaction records.",
                    "Local branch support.",
                    "Convenient day-to-day account management."
                ]
            }
        ],

        eligibility: [
            "Businesses and eligible individuals who require regular transaction facilities.",
            "Different business structures, subject to the society's account rules.",
            "Membership may be required under the society's bye-laws."
        ],

        documents: [
            "PAN card or Form 60, where permitted.",
            "Identity and address proof of the applicant or authorised signatory.",
            "Recent passport-size photographs.",
            "Business registration or constitution documents, as applicable.",
            "Business address and authorised signatory details, where applicable."
        ],

        terms: [
            { label: "Minimum balance", value: "As per account category" },
            { label: "Initial deposit", value: "As per applicable account rules" },
            { label: "Interest", value: "Confirm the applicable policy with the society" },
            { label: "Non-maintenance charges", value: "Refer to the approved service charge schedule" },
            { label: "Account closure charges", value: "As per the society's approved terms" }
        ],

        termsNote: "The original Current Account page identifies its displayed amounts, limits and charges as dummy values for layout demonstration. Confirm officially approved account terms with the society before publishing.",

        faqs: [
            {
                question: "What is a Current Account used for?",
                answer: "A Current Account is generally used by businesses, traders and professionals for regular deposits, withdrawals and day-to-day business transactions."
            },
            {
                question: "Does a Current Account earn interest?",
                answer: "Current Accounts generally do not offer interest on the account balance. Please confirm the applicable policy with the society."
            },
            {
                question: "Do I need to become a member?",
                answer: "Membership may be required depending on the society's bye-laws and account eligibility criteria. The branch can guide you through the membership process."
            },
            {
                question: "What is the minimum balance required?",
                answer: "The minimum balance depends on the account category and the society's approved terms. Please check the current requirements before opening an account."
            },
            {
                question: "Can I start my enquiry online?",
                answer: "Yes. You can submit an enquiry through our contact page or call the branch. Final verification and account-opening formalities are completed as required by the society."
            }
        ]
    },


    /* =========================================================
       3. FIXED DEPOSIT
    ========================================================= */
    "fixed-deposit": {
        id: "fixed-deposit",
        name: "Fixed Deposit",
        icon: "fa-vault",
        category: "Planned savings",

        hero: {
            kicker: "A planned approach to saving",
            title: "Give your savings a clear direction.",
            description: "Set aside a lump sum for a selected period and earn interest at the applicable rate, helping you plan for future needs.",
            visualTitle: "Fixed Deposit",
            visualSubtitle: "Save with purpose.",
            visualDescription: "A planned step towards your financial goals."
        },

        overview: {
            eyebrow: "A planned approach to saving",
            title: "Make your savings work towards a goal.",
            description: "Grow your savings with a Fixed Deposit. Invest a lump sum for a selected period and earn interest at the applicable rate, helping you plan confidently for future needs.",
            purpose: "Build a financial cushion for future expenses, family milestones, education or other important goals."
        },

        highlights: [
            { label: "Minimum deposit", value: "₹5,000*" },
            { label: "Deposit tenure", value: "6–60 months*" },
            { label: "Sample interest", value: "7.00% p.a.*" }
        ],

        highlightNote: "Illustrative figures only. Actual terms are subject to approval.",

        features: [
            {
                title: "Key features",
                icon: "fa-list-check",
                items: [
                    "Minimum deposit starting from ₹5,000*.",
                    "Flexible tenure from 6 to 60 months*.",
                    "Illustrative interest rate of 7.00% p.a.*.",
                    "Deposit receipt and maturity details."
                ]
            },
            {
                title: "Benefits",
                icon: "fa-chart-line",
                items: [
                    "Plan savings for a defined period.",
                    "Know the applicable interest terms upfront.",
                    "Choose a deposit period based on your goals.",
                    "Nomination facility, subject to rules."
                ]
            }
        ],

        eligibility: [
            "Individuals, singly or jointly.",
            "Minors through a guardian, where permitted.",
            "Membership as required by the society's bye-laws."
        ],

        documents: [
            "PAN card or Form 60, where permitted.",
            "Identity and address proof, such as Aadhaar.",
            "Recent passport-size photographs.",
            "Nominee details, where applicable."
        ],

        terms: [
            { label: "Minimum deposit", value: "₹5,000 (Illustrative)" },
            { label: "Available tenure", value: "6–60 months (Illustrative)" },
            { label: "Interest rate", value: "7.00% p.a. (Sample only)" },
            { label: "Maturity", value: "As per the selected deposit tenure and applicable terms" },
            { label: "Premature withdrawal", value: "As per society rules" },
            { label: "Nomination", value: "Subject to applicable rules" }
        ],

        termsNote: "Illustrative figures only. Confirm the current interest rates, deposit amount, tenure and withdrawal conditions with the society before applying.",

        faqs: [
            {
                question: "What is a Fixed Deposit?",
                answer: "A Fixed Deposit allows you to place a lump sum for a selected period and earn interest at the applicable rate."
            },
            {
                question: "What is the current interest rate?",
                answer: "Interest rates may change from time to time. Please confirm the current applicable rate with the branch before placing your deposit."
            },
            {
                question: "Can I choose the deposit tenure?",
                answer: "You can choose from the deposit periods offered under the scheme, subject to the society's applicable terms."
            },
            {
                question: "Is nomination available?",
                answer: "Nomination may be available subject to applicable rules and completion of the required nomination formalities."
            },
            {
                question: "Can I start my enquiry online?",
                answer: "Yes. You can submit an enquiry through this page. The branch will guide you through the next steps and required formalities."
            }
        ]
    },


    /* =========================================================
       4. RECURRING DEPOSIT
    ========================================================= */
    "recurring-deposit": {
        id: "recurring-deposit",
        name: "Recurring Deposit",
        icon: "fa-calendar-check",
        category: "Monthly savings",

        hero: {
            kicker: "A habit worth building",
            title: "Make monthly saving part of your plan.",
            description: "Build savings gradually by setting aside a planned amount at regular intervals towards a future goal.",
            visualTitle: "Monthly savings.",
            visualSubtitle: "One step at a time.",
            visualDescription: "Make a regular saving habit part of your plans."
        },

        overview: {
            eyebrow: "A habit worth building",
            title: "Make monthly saving part of your plan.",
            description: "A Recurring Deposit helps you save a fixed amount at regular intervals for a chosen period. It offers a structured way to work towards planned expenses and personal milestones.",
            purpose: "Goal-based monthly saving for education, family needs, future purchases and other plans."
        },

        highlights: [
            { label: "Monthly instalment", value: "₹500*" },
            { label: "Sample tenure", value: "12–60 months*" },
            { label: "Sample rate", value: "6.50% p.a.*" }
        ],

        highlightNote: "Illustrative figures only. Actual amounts, tenure and rates must be confirmed.",

        features: [
            {
                title: "Key features",
                icon: "fa-list-check",
                items: [
                    "Save a fixed amount at regular intervals.",
                    "Choose from instalment amounts offered under the scheme.",
                    "Plan towards future expenses and personal milestones.",
                    "Maintain a record of regular instalments."
                ]
            },
            {
                title: "Benefits",
                icon: "fa-bullseye",
                items: [
                    "Build a disciplined monthly saving habit.",
                    "Work towards planned financial goals.",
                    "Spread savings across regular instalments.",
                    "Get guidance on scheme terms from the branch."
                ]
            }
        ],

        eligibility: [
            "Individuals, singly or jointly.",
            "Minors through a guardian, as permitted.",
            "Membership as required by society bye-laws."
        ],

        documents: [
            "PAN card or Form 60, where permitted.",
            "Identity and address proof, such as Aadhaar.",
            "Recent passport-size photographs.",
            "Nominee details, where applicable."
        ],

        terms: [
            { label: "Minimum instalment", value: "₹500 (Illustrative)" },
            { label: "Available tenure", value: "12–60 months (Illustrative)" },
            { label: "Interest rate", value: "6.50% p.a. (Sample only)" },
            { label: "Instalment frequency", value: "Monthly" },
            { label: "Premature closure", value: "As per society rules" },
            { label: "Late payment charges", value: "To be confirmed" }
        ],

        termsNote: "The details shown are placeholders. Please confirm the current scheme terms with the branch before applying.",

        faqs: [
            {
                question: "What are the current rates for Recurring Deposit?",
                answer: "Interest rates may change from time to time. Please confirm the current applicable rate with the branch before opening your deposit."
            },
            {
                question: "Do I need to be a member?",
                answer: "Membership may be required under the society's bye-laws. The branch can explain the applicable membership requirements."
            },
            {
                question: "Can I choose my monthly instalment?",
                answer: "You can select from the instalment amounts offered under the scheme, subject to the society's terms."
            },
            {
                question: "What happens if an instalment is delayed?",
                answer: "Delayed instalments may attract charges or other conditions as per the applicable scheme rules. Please check with the branch."
            },
            {
                question: "Can I start my enquiry online?",
                answer: "Yes. You can submit an enquiry through the website. Final formalities are completed with the society."
            }
        ]
    },


    /* =========================================================
       5. DAILY DEPOSIT
    ========================================================= */
    "daily-deposit": {
        id: "daily-deposit",
        name: "Daily Deposit",
        icon: "fa-coins",
        category: "Frequent deposits",

        hero: {
            kicker: "Everyday savings · Meaningful progress",
            title: "Save a little from what you earn each day.",
            description: "Build a regular savings habit with a deposit designed around your everyday income.",
            visualTitle: "Daily savings.",
            visualSubtitle: "Small steps add up.",
            visualDescription: "Make saving part of your everyday routine."
        },

        overview: {
            eyebrow: "A habit worth building",
            title: "Turn everyday earnings into regular savings.",
            description: "A Daily Deposit gives you a structured way to set aside a small part of your daily income. It can be useful for shopkeepers, vendors, small business owners and people with regular daily earnings.",
            purpose: "Save a part of your daily income and gradually build a useful amount for future needs."
        },

        highlights: [
            { label: "Daily contribution", value: "₹100*" },
            { label: "Sample tenure", value: "12 months*" },
            { label: "Collection", value: "As offered" }
        ],

        highlightNote: "Illustrative figures only. Actual amounts, tenure and rates must be confirmed.",

        features: [
            {
                title: "Key features",
                icon: "fa-list-check",
                items: [
                    "Frequent small deposits.",
                    "Collection arrangement as offered by the society.",
                    "Record of every deposit.",
                    "A saving pattern suited to daily income."
                ]
            },
            {
                title: "Benefits",
                icon: "fa-hand-holding-dollar",
                items: [
                    "Build a regular saving habit.",
                    "Set aside a small part of daily earnings.",
                    "Work towards future financial needs.",
                    "Get guidance about collection arrangements."
                ]
            }
        ],

        eligibility: [
            "Individuals and eligible applicants, subject to society rules.",
            "Shopkeepers, vendors and small business owners.",
            "Membership as required by the society's bye-laws."
        ],

        documents: [
            "PAN card or Form 60, where permitted.",
            "Identity and address proof, such as Aadhaar.",
            "Recent passport-size photographs.",
            "Business or occupation details."
        ],

        terms: [
            { label: "Minimum deposit", value: "To be confirmed" },
            { label: "Deposit frequency", value: "Daily / as per scheme rules" },
            { label: "Tenure", value: "To be confirmed" },
            { label: "Interest rate", value: "To be confirmed" },
            { label: "Collection arrangement", value: "As offered by the society" }
        ],

        termsNote: "The details shown here are placeholders. Please confirm the current scheme terms and collection arrangement with the branch.",

        faqs: [
            {
                question: "Who can consider a Daily Deposit?",
                answer: "The scheme may be useful for shopkeepers, vendors, small business owners and people with regular daily earnings, subject to the society's eligibility rules."
            },
            {
                question: "How often can I make deposits?",
                answer: "Deposits are intended to be made frequently, as per the scheme rules and collection arrangement offered by the society."
            },
            {
                question: "Is a daily collection facility available?",
                answer: "Collection arrangements depend on the services offered by the society. Please confirm the available arrangement with the branch."
            },
            {
                question: "What is the minimum deposit amount?",
                answer: "The minimum deposit amount must be confirmed with the branch before opening the account."
            },
            {
                question: "Can I start my enquiry online?",
                answer: "Yes. You can submit an enquiry through the website. The society's team can explain the scheme and guide you through the next steps."
            }
        ]
    }

};


/*
|--------------------------------------------------------------------------
| COMMON RELATED DEPOSIT LINKS
|--------------------------------------------------------------------------
| These are used by the related-products section of the detail layout.
|--------------------------------------------------------------------------
*/

window.DEPOSIT_RELATED = [
    {
        id: "savings-account",
        name: "Savings Account",
        icon: "fa-piggy-bank",
        description: "A simple account for everyday banking and building a saving habit."
    },
    {
        id: "current-account",
        name: "Current Account",
        icon: "fa-briefcase",
        description: "An account designed for frequent transactions and business needs."
    },
    {
        id: "fixed-deposit",
        name: "Fixed Deposit",
        icon: "fa-vault",
        description: "Set aside a lump sum for a selected period."
    },
    {
        id: "recurring-deposit",
        name: "Recurring Deposit",
        icon: "fa-calendar-check",
        description: "Build savings through planned, regular instalments."
    },
    {
        id: "daily-deposit",
        name: "Daily Deposit",
        icon: "fa-coins",
        description: "Build a regular saving habit through small daily contributions."
    }
];
