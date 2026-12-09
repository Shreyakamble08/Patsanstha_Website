
/* =========================================================
   LOANS DATA
   Product information for the dynamic Loans detail page.
   ========================================================= */

window.LOAN_PRODUCTS = {

    /* =====================================================
       1. PERSONAL LOAN
    ===================================================== */

    "personal-loan": {
        id: "personal-loan",
        name: "Personal Loan",
        icon: "fa-user",
        category: "Personal Finance",

        hero: {
            kicker: "Personal financial assistance",
            title: "Support for life's important moments.",
            description: "Financial assistance for planned and unexpected personal needs, family requirements and important life events.",
            visualTitle: "Personal loan assistance",
            visualSubtitle: "Made simpler.",
            visualDescription: "Explore financial support for your important requirements."
        },

        overview: {
            eyebrow: "Introduction",
            title: "Financial support for your personal needs.",
            description: "A personal loan can help you manage planned expenses or unexpected financial requirements. The society can guide eligible members through the application and assessment process.",
            purpose: "Education, medical expenses, family requirements, household needs and other eligible personal purposes."
        },

        highlights: [
            {
                icon: "fa-hand-holding-dollar",
                title: "Personal requirements",
                description: "Financial support for eligible personal expenses."
            },
            {
                icon: "fa-calendar-check",
                title: "Planned repayment",
                description: "Repayment schedule as approved by the society."
            },
            {
                icon: "fa-clipboard-check",
                title: "Eligibility assessment",
                description: "Assessment based on income and repayment capacity."
            },
            {
                icon: "fa-building-columns",
                title: "Branch assistance",
                description: "Guidance from the society's team during the application process."
            }
        ],

        highlightNote: "Loan approval, amount, repayment period and applicable charges are subject to the society's current policy.",

        features: [
            {
                title: "Key features",
                icon: "fa-list-check",
                items: [
                    "Designed for eligible personal financial requirements.",
                    "Loan assessment based on income and repayment capacity.",
                    "Repayment through monthly instalments as approved.",
                    "Guarantor or security requirements as per society policy."
                ]
            },
            {
                title: "Benefits",
                icon: "fa-star",
                items: [
                    "Helps manage planned and unexpected expenses.",
                    "Supports important family and personal milestones.",
                    "Clear repayment terms communicated during the application process.",
                    "Local assistance and guidance from the society."
                ]
            }
        ],

        eligibility: [
            "Applicants must meet the society's applicable membership requirements.",
            "Applicant should have a demonstrable repayment capacity.",
            "Stable income or another acceptable repayment source may be required.",
            "Guarantors or security may be required as per policy.",
            "Final eligibility is subject to verification and approval."
        ],

        documents: [
            "PAN card or Form 60, where permitted.",
            "Proof of identity and address, such as Aadhaar or another officially valid document.",
            "Recent passport-size photographs.",
            "Salary slips, income certificate or other acceptable income proof.",
            "Recent bank statements, where required.",
            "Guarantor documents, wherever applicable."
        ],

        terms: [
            { label: "Loan amount", value: "To be confirmed by the society" },
            { label: "Interest rate", value: "To be confirmed by the society" },
            { label: "Repayment period", value: "As per approved loan terms" },
            { label: "Repayment method", value: "Monthly instalments, as applicable" },
            { label: "Security / guarantor", value: "As per society policy" }
        ],

        termsNote: "Interest rates, loan limits, repayment periods and other conditions must be confirmed by the society before publication.",

        faqs: [
            {
                question: "Who can apply for a Personal Loan?",
                answer: "Applicants who meet the society's membership, eligibility and repayment-capacity requirements may apply. Final approval is subject to verification and assessment."
            },
            {
                question: "What can a Personal Loan be used for?",
                answer: "It may be considered for eligible personal requirements such as education, medical expenses, family needs and household expenses, subject to society policy."
            },
            {
                question: "What documents are generally required?",
                answer: "Common documents may include PAN or Form 60, identity and address proof, photographs, income proof, bank statements and guarantor documents where applicable."
            },
            {
                question: "How is the loan amount decided?",
                answer: "The amount is determined after considering repayment capacity, income, applicable security requirements and the society's current lending policy."
            },
            {
                question: "What is the current interest rate?",
                answer: "Please contact the society for the currently approved interest rate, repayment period and applicable charges."
            }
        ]
    },


    /* =====================================================
       2. PROPERTY LOAN
    ===================================================== */

    "property-loan": {
        id: "property-loan",
        name: "Property Loan",
        icon: "fa-house",
        category: "Property Finance",

        hero: {
            kicker: "Finance for property requirements",
            title: "Move closer to your property goals.",
            description: "Financial assistance connected with property purchase, construction, repair or eligible borrowing against property.",
            visualTitle: "Property loan assistance",
            visualSubtitle: "Plan with confidence.",
            visualDescription: "Understand the requirements and documentation before applying."
        },

        overview: {
            eyebrow: "Introduction",
            title: "Support for your property-related plans.",
            description: "A Property Loan may help eligible members meet approved property-related financial requirements. Applications are assessed based on the property, repayment capacity and the society's lending policy.",
            purpose: "Property purchase, construction, repair, renovation or eligible borrowing against property, subject to the scheme's terms."
        },

        highlights: [
            {
                icon: "fa-house",
                title: "Property requirements",
                description: "Assistance for eligible property-related needs."
            },
            {
                icon: "fa-file-contract",
                title: "Property assessment",
                description: "Property documents and title verification as applicable."
            },
            {
                icon: "fa-chart-line",
                title: "Repayment assessment",
                description: "Evaluation of income and repayment capacity."
            },
            {
                icon: "fa-building-columns",
                title: "Branch guidance",
                description: "Assistance with the application and documentation process."
            }
        ],

        highlightNote: "Property loans are subject to legal verification, valuation, eligibility and the society's approval.",

        features: [
            {
                title: "Key features",
                icon: "fa-list-check",
                items: [
                    "May support eligible property purchase or construction requirements.",
                    "May be considered for property repair and renovation.",
                    "Property title and legal documents are assessed.",
                    "Loan amount and repayment terms depend on the approved policy."
                ]
            },
            {
                title: "Benefits",
                icon: "fa-star",
                items: [
                    "Supports important property-related financial goals.",
                    "Provides a structured application and assessment process.",
                    "Property-related documentation guidance.",
                    "Direct discussion with the society's lending team."
                ]
            }
        ],

        eligibility: [
            "Applicants must meet applicable society membership requirements.",
            "Applicant should have adequate repayment capacity.",
            "Property should have clear and marketable title, wherever required.",
            "Co-borrower or guarantor may be required as per policy.",
            "Property and legal verification must be satisfactory.",
            "Final approval is subject to the society's assessment."
        ],

        documents: [
            "PAN card or Form 60, where permitted.",
            "Proof of identity and address.",
            "Recent passport-size photographs.",
            "Property title deeds and ownership documents.",
            "Latest 7/12 extract or property card, wherever applicable.",
            "Approved building plan, wherever applicable.",
            "Property valuation and legal search documents, as required.",
            "Income proof and recent bank statements.",
            "Co-borrower or guarantor documents, wherever applicable."
        ],

        terms: [
            { label: "Loan amount", value: "To be confirmed by the society" },
            { label: "Interest rate", value: "To be confirmed by the society" },
            { label: "Repayment period", value: "As per approved loan terms" },
            { label: "Property security", value: "Subject to property and legal assessment" },
            { label: "Valuation and legal charges", value: "As applicable under society policy" }
        ],

        termsNote: "Property loan limits, interest rates, tenure and security conditions must be confirmed by the society.",

        faqs: [
            {
                question: "What property requirements can be considered?",
                answer: "Eligible requirements may include property purchase, construction, repair, renovation or borrowing against property, depending on the society's approved scheme."
            },
            {
                question: "What property documents may be required?",
                answer: "Documents may include title deeds, ownership records, 7/12 extracts or property cards, approved plans, valuation reports and legal search documents, as applicable."
            },
            {
                question: "Is property verification required?",
                answer: "Yes. Property title, ownership, legal status and valuation may be verified as part of the application assessment."
            },
            {
                question: "Can a co-borrower or guarantor be required?",
                answer: "Yes. Co-borrower or guarantor requirements depend on the applicant's profile and the society's lending policy."
            },
            {
                question: "What are the current interest rates and tenure?",
                answer: "Please contact the society for the currently approved interest rates, loan limits, repayment periods and applicable charges."
            }
        ]
    },


    /* =====================================================
       3. BUSINESS LOAN
    ===================================================== */

    "business-loan": {
        id: "business-loan",
        name: "Business Loan",
        icon: "fa-store",
        category: "Business Finance",

        hero: {
            kicker: "Financial support for enterprises",
            title: "Give your business plans room to grow.",
            description: "Support for traders, contractors and small entrepreneurs to manage operations, invest in equipment and grow their work.",
            visualTitle: "Business loan assistance",
            visualSubtitle: "Built around your work.",
            visualDescription: "Explore financial support for eligible business requirements."
        },

        overview: {
            eyebrow: "Introduction",
            title: "Support for your business requirements.",
            description: "A Business Loan may help eligible members meet business-related financial needs. The society considers the nature of the business, financial position and repayment capacity during assessment.",
            purpose: "Working capital, equipment purchases, business expansion and other eligible business requirements."
        },

        highlights: [
            {
                icon: "fa-store",
                title: "Business support",
                description: "Financial assistance for eligible business activities."
            },
            {
                icon: "fa-gears",
                title: "Equipment needs",
                description: "Support for approved equipment and business investments."
            },
            {
                icon: "fa-chart-line",
                title: "Cash-flow assessment",
                description: "Assessment based on business needs and repayment capacity."
            },
            {
                icon: "fa-handshake",
                title: "Direct guidance",
                description: "Discuss your business requirements with the lending team."
            }
        ],

        highlightNote: "Business loan approval and terms depend on business assessment, documentation and the society's current policy.",

        features: [
            {
                title: "Key features",
                icon: "fa-list-check",
                items: [
                    "Assessed according to business requirements and cash flow.",
                    "May support working capital and equipment needs.",
                    "Repayment schedule agreed as per approved terms.",
                    "Security and guarantor requirements as per policy."
                ]
            },
            {
                title: "Benefits",
                icon: "fa-star",
                items: [
                    "Supports local businesses and entrepreneurs.",
                    "Considers the needs of traders and small industries.",
                    "Provides an opportunity to discuss requirements directly with the lending team.",
                    "Helps eligible businesses plan their financial requirements."
                ]
            }
        ],

        eligibility: [
            "Applicants must meet the society's applicable membership requirements.",
            "Applicant should operate or propose to establish an eligible business.",
            "Demonstrable repayment capacity is required.",
            "Valid business registrations and licences may be required, wherever applicable.",
            "Business performance and financial position may be assessed.",
            "Security or guarantor may be required as per policy."
        ],

        documents: [
            "PAN card or Form 60, where permitted.",
            "Proof of identity and address.",
            "Recent passport-size photographs.",
            "Business registration certificates and applicable licences.",
            "Financial statements and income-tax returns, wherever applicable.",
            "Bank statements.",
            "Business quotations, project details or expansion plans.",
            "Guarantor and security-related documents, wherever required."
        ],

        terms: [
            { label: "Loan amount", value: "To be confirmed by the society" },
            { label: "Interest rate", value: "To be confirmed by the society" },
            { label: "Repayment period", value: "As per approved loan terms" },
            { label: "Business assessment", value: "Based on business requirements and financial position" },
            { label: "Security / guarantor", value: "As per society policy" }
        ],

        termsNote: "Business loan limits, rates, repayment periods and security conditions must be confirmed by the society.",

        faqs: [
            {
                question: "Who can apply for a Business Loan?",
                answer: "Eligible members operating an established business or proposing a business may apply, subject to the society's membership, documentation and repayment-capacity requirements."
            },
            {
                question: "What can a Business Loan be used for?",
                answer: "It may be considered for working capital, equipment purchases, business expansion and other eligible business purposes."
            },
            {
                question: "What business documents may be required?",
                answer: "Documents may include business registrations, applicable licences, financial statements, tax returns, bank statements, quotations and project details."
            },
            {
                question: "How is business repayment capacity assessed?",
                answer: "The society may consider business activity, cash flow, financial records, existing obligations and other relevant information."
            },
            {
                question: "Can I enquire before submitting my application?",
                answer: "Yes. You can contact the society to discuss your business requirements and understand the documents and conditions applicable to your application."
            }
        ]
    },


    /* =====================================================
       4. GOLD LOAN
    ===================================================== */

    "gold-loan": {
        id: "gold-loan",
        name: "Gold Loan",
        icon: "fa-coins",
        category: "Secured Finance",

        hero: {
            kicker: "Finance against eligible gold",
            title: "Access funds without selling your gold.",
            description: "Raise funds against eligible gold ornaments while retaining ownership of your jewellery, subject to repayment and the society's terms.",
            visualTitle: "Gold loan assistance",
            visualSubtitle: "Your gold, your financial support.",
            visualDescription: "Understand the valuation and application process."
        },

        overview: {
            eyebrow: "Introduction",
            title: "Financial assistance against your gold.",
            description: "A Gold Loan allows eligible members to apply for financial assistance by pledging eligible gold ornaments as security. Gold purity and weight are assessed before the loan is considered.",
            purpose: "Short-term personal requirements, business needs and other eligible financial purposes."
        },

        highlights: [
            {
                icon: "fa-coins",
                title: "Gold-backed finance",
                description: "Financial assistance against eligible pledged gold."
            },
            {
                icon: "fa-scale-balanced",
                title: "Gold valuation",
                description: "Purity and weight are checked by an authorised appraiser."
            },
            {
                icon: "fa-file-shield",
                title: "Secured facility",
                description: "Gold ornaments are held as security under applicable terms."
            },
            {
                icon: "fa-hand-holding-dollar",
                title: "Short-term needs",
                description: "May help meet eligible personal or business requirements."
            }
        ],

        highlightNote: "Loan value depends on gold purity, weight, applicable regulatory limits and the society's approved policy.",

        features: [
            {
                title: "Key features",
                icon: "fa-list-check",
                items: [
                    "Loan secured against eligible pledged gold ornaments.",
                    "Gold purity and weight assessed by an appraiser.",
                    "Loan value determined as per applicable limits and policy.",
                    "Pledged ornaments returned after full repayment and completion of formalities."
                ]
            },
            {
                title: "Benefits",
                icon: "fa-star",
                items: [
                    "Provides access to funds without selling eligible gold ornaments.",
                    "Gold remains the borrower's property, subject to the pledge arrangement.",
                    "May require fewer income-related documents depending on policy.",
                    "Can support eligible short-term financial requirements."
                ]
            }
        ],

        eligibility: [
            "Applicant must meet applicable society membership requirements.",
            "Applicant should be an adult and the owner of the gold offered as security.",
            "Valid KYC documentation is required.",
            "Gold ornaments must meet the society's acceptance and valuation requirements.",
            "Loan value is subject to applicable regulatory limits and society policy."
        ],

        documents: [
            "PAN card or Form 60, where permitted.",
            "Proof of identity and address.",
            "Recent passport-size photographs.",
            "Declaration of ownership of the gold ornaments, wherever required.",
            "Any additional documents requested during verification."
        ],

        terms: [
            { label: "Loan amount", value: "Based on eligible gold valuation and applicable limits" },
            { label: "Interest rate", value: "To be confirmed by the society" },
            { label: "Repayment period", value: "To be confirmed by the society" },
            { label: "Gold valuation", value: "Based on purity and weight assessment" },
            { label: "Gold release", value: "After full repayment and required formalities" }
        ],

        termsNote: "Gold loan rates, valuation, loan-to-value limits, repayment periods and other conditions must be confirmed by the society.",

        faqs: [
            {
                question: "How is the Gold Loan amount calculated?",
                answer: "The amount depends on the assessed purity and weight of eligible gold ornaments, applicable regulatory limits and the society's approved policy."
            },
            {
                question: "Will I get my gold ornaments back?",
                answer: "The pledged ornaments are returned after the loan and applicable dues are fully repaid and the required release formalities are completed."
            },
            {
                question: "Do I need income proof for a Gold Loan?",
                answer: "Income-related documents may vary depending on the society's policy and the applicant's circumstances. KYC documents are generally required."
            },
            {
                question: "Who can pledge gold ornaments?",
                answer: "Applicants must meet the society's eligibility and KYC requirements and must have the right to pledge the gold offered as security."
            },
            {
                question: "What are the current Gold Loan rates?",
                answer: "Please contact the society for current interest rates, valuation conditions, repayment periods and applicable charges."
            }
        ]
    },


    /* =====================================================
       5. SUVARNA SANCHAY YOJANA
    ===================================================== */

    "suvarna-sanchay": {
        id: "suvarna-sanchay",
        name: "Suvarna Sanchay Yojana",
        icon: "fa-gem",
        category: "Special Scheme",

        hero: {
            kicker: "A special society scheme",
            title: "Discover Suvarna Sanchay Yojana.",
            description: "Suvarna Sanchay Yojana is a scheme offered by the society. Its official description and detailed terms are awaited.",
            visualTitle: "Suvarna Sanchay Yojana",
            visualSubtitle: "Scheme details awaited.",
            visualDescription: "Contact the society for verified scheme information."
        },

        overview: {
            eyebrow: "Introduction",
            title: "Why Suvarna Sanchay Yojana?",
            description: "Suvarna Sanchay Yojana is a scheme offered by the society. Its official description and complete scheme information are awaited.",
            purpose: "[Official purpose of the scheme to be provided]"
        },

        highlights: [
            {
                icon: "fa-gem",
                title: "Special scheme",
                description: "A scheme offered by the society."
            },
            {
                icon: "fa-circle-info",
                title: "Official details awaited",
                description: "Detailed scheme information is yet to be provided."
            },
            {
                icon: "fa-file-lines",
                title: "Terms to be confirmed",
                description: "Contribution, tenure and conditions require confirmation."
            },
            {
                icon: "fa-building-columns",
                title: "Branch guidance",
                description: "Staff can explain the scheme in person."
            }
        ],

        highlightNote: "The official purpose, features, eligibility and financial terms of this scheme must be confirmed by the society before publication.",

        features: [
            {
                title: "Key features",
                icon: "fa-list-check",
                items: [
                    "[Scheme feature to be provided]",
                    "[Contribution or repayment pattern to be provided]",
                    "[Tenure and security conditions to be provided]"
                ]
            },
            {
                title: "Benefits",
                icon: "fa-star",
                items: [
                    "[Verified benefit to be provided]",
                    "Staff can explain the scheme in person."
                ]
            }
        ],

        eligibility: [
            "[Official eligibility to be provided]",
            "KYC completion.",
            "Any additional conditions must be confirmed by the society."
        ],

        documents: [
            "PAN card or Form 60, where permitted.",
            "Proof of identity and address, such as Aadhaar or another officially valid document.",
            "Recent passport-size photographs.",
            "[Scheme-specific documents to be provided]"
        ],

        terms: [
            { label: "Scheme purpose", value: "To be confirmed by the society" },
            { label: "Contribution / amount", value: "To be confirmed by the society" },
            { label: "Interest / return", value: "To be confirmed by the society" },
            { label: "Scheme period", value: "To be confirmed by the society" },
            { label: "Other conditions", value: "Official scheme terms awaited" }
        ],

        termsNote: "All scheme information, eligibility, documents, contribution details and financial terms are pending official confirmation.",

        faqs: [
            {
                question: "What is Suvarna Sanchay Yojana?",
                answer: "Suvarna Sanchay Yojana is a scheme offered by the society. Its official description and detailed information are awaited. Please contact the branch for verified details."
            },
            {
                question: "What are the current rates or returns?",
                answer: "The official rates or returns have not yet been provided. Please confirm the current figures and applicable conditions with the society."
            },
            {
                question: "Who is eligible to participate?",
                answer: "The official eligibility conditions are awaited. The branch will explain the applicable membership and KYC requirements."
            },
            {
                question: "What documents are required?",
                answer: "Basic KYC documents may include PAN or Form 60, identity and address proof and photographs. Scheme-specific documents are yet to be confirmed."
            },
            {
                question: "Can I enquire about the scheme online?",
                answer: "Yes. You can use the enquiry link on this page or contact the branch. Please confirm all official scheme details directly with the society."
            }
        ]
    },


    /* =====================================================
       6. VEHICLE LOAN
    ===================================================== */

    "vehicle-loan": {
        id: "vehicle-loan",
        name: "Vehicle Loan",
        icon: "fa-car",
        category: "Vehicle Finance",

        hero: {
            kicker: "Finance for your next journey",
            title: "Take the next step towards your vehicle.",
            description: "Finance towards a two-wheeler, car or commercial vehicle for eligible personal or business requirements.",
            visualTitle: "Vehicle loan assistance",
            visualSubtitle: "Move forward with confidence.",
            visualDescription: "Explore vehicle finance and the application requirements."
        },

        overview: {
            eyebrow: "Introduction",
            title: "Financial support for your vehicle purchase.",
            description: "A Vehicle Loan may help eligible members purchase a vehicle for personal or business use. Applications are assessed based on the vehicle, repayment capacity and the society's applicable policy.",
            purpose: "Purchase of a two-wheeler, car or commercial vehicle for eligible personal or business use."
        },

        highlights: [
            {
                icon: "fa-car",
                title: "Vehicle purchase",
                description: "Finance towards eligible vehicle purchases."
            },
            {
                icon: "fa-file-contract",
                title: "Vehicle security",
                description: "Vehicle hypothecation as per applicable policy."
            },
            {
                icon: "fa-calendar-check",
                title: "Instalment repayment",
                description: "Repayment through approved instalments."
            },
            {
                icon: "fa-building-columns",
                title: "Local processing",
                description: "Guidance from the society during the application process."
            }
        ],

        highlightNote: "Vehicle loan approval, margin money, repayment terms and security requirements are subject to the society's current policy.",

        features: [
            {
                title: "Key features",
                icon: "fa-list-check",
                items: [
                    "Finance towards an eligible two-wheeler, car or commercial vehicle.",
                    "Vehicle hypothecated to the society as applicable.",
                    "Repayment in instalments as per approved terms.",
                    "Margin money requirements as per society policy."
                ]
            },
            {
                title: "Benefits",
                icon: "fa-star",
                items: [
                    "Helps spread the vehicle purchase cost over time.",
                    "Supports eligible personal and livelihood vehicle requirements.",
                    "Provides a structured application process.",
                    "Local assistance from the society's team."
                ]
            }
        ],

        eligibility: [
            "Applicants must meet applicable society membership requirements.",
            "Applicant should have adequate repayment capacity.",
            "A valid driving licence may be required, wherever applicable.",
            "Guarantors may be required as per society policy.",
            "Vehicle details and quotation may be assessed before approval.",
            "Final eligibility is subject to verification and approval."
        ],

        documents: [
            "PAN card or Form 60, where permitted.",
            "Proof of identity and address.",
            "Recent passport-size photographs.",
            "Vehicle quotation from the dealer.",
            "Income proof and recent bank statements.",
            "Driving licence, wherever applicable.",
            "Guarantor documents, wherever required."
        ],

        terms: [
            { label: "Loan amount", value: "To be confirmed by the society" },
            { label: "Interest rate", value: "To be confirmed by the society" },
            { label: "Repayment period", value: "As per approved loan terms" },
            { label: "Margin money", value: "As per society policy" },
            { label: "Vehicle security", value: "Hypothecation as applicable" }
        ],

        termsNote: "Vehicle loan limits, interest rates, repayment periods, margin money and security conditions must be confirmed by the society.",

        faqs: [
            {
                question: "Which vehicles can be considered for a Vehicle Loan?",
                answer: "Eligible vehicle categories may include two-wheelers, cars and commercial vehicles, subject to the society's approved lending policy."
            },
            {
                question: "Is a driving licence required?",
                answer: "A valid driving licence may be required depending on the vehicle category and applicable requirements."
            },
            {
                question: "What documents should I keep ready?",
                answer: "Common documents may include PAN or Form 60, identity and address proof, photographs, vehicle quotation, income proof, bank statements and driving licence where applicable."
            },
            {
                question: "Is margin money required?",
                answer: "Margin money requirements depend on the vehicle category and the society's current policy. Please confirm the applicable amount with the branch."
            },
            {
                question: "What are the current interest rates and repayment periods?",
                answer: "Please contact the society for the approved interest rates, loan limits, repayment periods and applicable charges."
            }
        ]
    }

};


/* =========================================================
   RELATED LOAN PRODUCTS
   Used for the related-products section.
   ========================================================= */

window.LOAN_RELATED = [
    {
        id: "personal-loan",
        name: "Personal Loan",
        icon: "fa-user",
        description: "Financial assistance for planned and unexpected personal needs."
    },
    {
        id: "business-loan",
        name: "Business Loan",
        icon: "fa-store",
        description: "Support for traders, contractors and small entrepreneurs."
    },
    {
        id: "property-loan",
        name: "Property Loan",
        icon: "fa-house",
        description: "Assistance for eligible property-related requirements."
    },
    {
        id: "vehicle-loan",
        name: "Vehicle Loan",
        icon: "fa-car",
        description: "Finance towards eligible personal or commercial vehicles."
    },
    {
        id: "gold-loan",
        name: "Gold Loan",
        icon: "fa-coins",
        description: "Financial assistance against eligible pledged gold ornaments."
    },
    {
        id: "suvarna-sanchay",
        name: "Suvarna Sanchay Yojana",
        icon: "fa-gem",
        description: "Explore the society's special scheme. Official details are awaited."
    }
];
