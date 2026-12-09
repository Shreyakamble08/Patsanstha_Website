
/* =========================================================
   SERVICES DATA
   Individual content for each dynamic service page.
   Unconfirmed institutional details are clearly marked.
========================================================= */

window.SERVICE_PRODUCTS = {

    /* =====================================================
       1. MOBILE BANKING
    ===================================================== */

    "mobile-banking": {
        id: "mobile-banking",
        name: "Mobile Banking",
        icon: "fa-mobile-screen",
        category: "Digital Banking",

        hero: {
            eyebrow: "Banking, within reach",
            title: "Your banking journey, made more convenient.",
            description:
                "Explore mobile banking assistance and learn how to access the services currently supported by our institution.",
            visualLabel: "Banking on the move",
            visualDescription: "Simple. Convenient. Secure."
        },

        introduction: {
            eyebrow: "Banking goes mobile",
            title: "A more convenient way to stay connected.",
            description:
                "Mobile banking can help members access selected banking services through a supported mobile device. Contact your branch to understand the facilities currently available and how to get started.",
            points: [
                "Understand the available mobile banking facilities.",
                "Get assistance with registration and activation.",
                "Learn the recommended security practices."
            ]
        },

        appFeatures: {
            eyebrow: "Explore the possibilities",
            title: "Mobile banking facilities",
            description:
                "The following facilities are examples only. Actual availability must be confirmed by the institution.",
            items: [
                {
                    icon: "fa-wallet",
                    title: "Account information",
                    description: "Availability of balance enquiry and account information facilities to be confirmed."
                },
                {
                    icon: "fa-bell",
                    title: "Account alerts",
                    description: "Availability of transaction alerts and account notifications to be confirmed."
                },
                {
                    icon: "fa-money-bill-transfer",
                    title: "Fund transfers",
                    description: "Supported fund transfer facilities and transaction limits to be confirmed."
                },
                {
                    icon: "fa-clock-rotate-left",
                    title: "Transaction history",
                    description: "Availability of account statements or transaction history to be confirmed."
                }
            ]
        },

        activation: {
            eyebrow: "Getting started",
            title: "Start with the right guidance.",
            description:
                "Visit or contact your branch to understand the registration requirements.",
            steps: [
                {
                    number: "01",
                    title: "Contact your branch",
                    description: "Ask whether mobile banking is currently available for your account."
                },
                {
                    number: "02",
                    title: "Complete verification",
                    description: "Follow the institution's KYC and registration requirements."
                },
                {
                    number: "03",
                    title: "Get activation guidance",
                    description: "Follow the instructions provided by authorised staff."
                }
            ]
        },

        security: {
            eyebrow: "Your security matters",
            title: "Keep your banking information protected.",
            description:
                "Always follow safe banking practices when using digital banking services.",
            points: [
                "Never share your OTP, ATM PIN, UPI PIN or password.",
                "Do not click unknown banking links or suspicious messages.",
                "Use your own trusted device and keep it updated.",
                "Contact your branch immediately if you notice suspicious activity."
            ]
        },

        faqs: [
            {
                question: "How can I register for mobile banking?",
                answer: "Please contact your branch to confirm the registration process and eligibility requirements."
            },
            {
                question: "Which mobile banking facilities are available?",
                answer: "The available facilities depend on the institution's current digital banking services. Please confirm with your branch."
            },
            {
                question: "Will bank staff ask for my OTP or PIN?",
                answer: "Never share your OTP, PIN or password with anyone, including someone claiming to be bank staff."
            },
            {
                question: "Are there any charges?",
                answer: "Please confirm the applicable service charges, if any, with your branch."
            }
        ],

        cta: {
            title: "Need help getting started?",
            description: "Speak with our team to understand mobile banking availability and registration."
        }
    },


    /* =====================================================
       2. MONEY TRANSFER
    ===================================================== */

    "money-transfer": {
        id: "money-transfer",
        name: "Money Transfer",
        icon: "fa-money-bill-transfer",
        category: "Banking Transactions",

        hero: {
            eyebrow: "Move money with confidence",
            title: "Sending money starts with the right guidance.",
            description:
                "Understand the available money transfer facilities, requirements and important transaction information.",
            visualLabel: "Sender to receiver",
            visualDescription: "Clear information at every step."
        },

        introduction: {
            eyebrow: "Transfer with clarity",
            title: "Understand your transfer options.",
            description:
                "Money transfer facilities help customers send funds to eligible bank accounts. Contact your branch to confirm the transfer methods currently supported by the institution.",
            points: [
                "Understand the available transfer methods.",
                "Check the information required before initiating a transfer.",
                "Confirm applicable limits, timings and charges."
            ]
        },

        transferMethods: {
            eyebrow: "Available facilities",
            title: "Choose the appropriate transfer method.",
            description:
                "The methods below are common banking transfer options, not a confirmation that every method is currently offered by the institution.",
            items: [
                {
                    icon: "fa-building-columns",
                    title: "NEFT",
                    description: "Ask the branch whether National Electronic Funds Transfer is supported."
                },
                {
                    icon: "fa-bolt",
                    title: "IMPS",
                    description: "Ask the branch whether Immediate Payment Service is supported."
                },
                {
                    icon: "fa-mobile-screen-button",
                    title: "UPI",
                    description: "Ask whether UPI-based transfers are available through the institution."
                },
                {
                    icon: "fa-money-bill-transfer",
                    title: "Other transfer services",
                    description: "Confirm any additional transfer facilities directly with the branch."
                }
            ]
        },

        transferJourney: {
            eyebrow: "How it works",
            title: "A clear process from sender to receiver.",
            description:
                "The exact process depends on the transfer facility selected and the institution's operating procedure.",
            steps: [
                {
                    number: "01",
                    title: "Check availability",
                    description: "Confirm the supported transfer method, limits and operating timings."
                },
                {
                    number: "02",
                    title: "Provide details",
                    description: "Keep the beneficiary and account information required for the selected method ready."
                },
                {
                    number: "03",
                    title: "Verify the transaction",
                    description: "Carefully review the recipient details and transaction amount before authorisation."
                },
                {
                    number: "04",
                    title: "Keep the reference",
                    description: "Retain the transaction receipt or reference number for future enquiries."
                }
            ]
        },

        requirements: {
            eyebrow: "Before you transfer",
            title: "Keep the necessary information ready.",
            points: [
                "Beneficiary name, as required by the transfer method.",
                "Correct bank account number, where applicable.",
                "Bank branch and IFSC details, where applicable.",
                "Transfer amount and required authorisation.",
                "Any additional documents requested by the branch."
            ],
            note: "The exact information required depends on the selected transfer facility."
        },

        safety: {
            eyebrow: "Transact safely",
            title: "Always verify before you send.",
            description:
                "A few careful checks can help protect you from common payment mistakes and fraud.",
            points: [
                "Verify the beneficiary details before confirming a transaction.",
                "Never share your OTP, PIN, password or confidential banking details.",
                "Do not transfer money based on unknown calls or suspicious messages.",
                "Keep your transaction receipt or reference number."
            ]
        },

        faqs: [
            {
                question: "Which money transfer methods are available?",
                answer: "Please contact your branch to confirm whether NEFT, IMPS, UPI or other transfer facilities are currently supported."
            },
            {
                question: "What details are needed for a transfer?",
                answer: "Requirements vary by transfer method. Beneficiary and bank account details may be required."
            },
            {
                question: "What are the transfer limits and timings?",
                answer: "Limits, processing timings and availability depend on the supported facility. Confirm the current details with your branch."
            },
            {
                question: "Where can I check transfer charges?",
                answer: "Please refer to the institution's current service charge schedule or contact your branch."
            }
        ],

        cta: {
            title: "Planning to transfer funds?",
            description: "Contact our team to understand the available transfer methods and their requirements."
        }
    },


    /* =====================================================
       3. DOORSTEP BANKING
    ===================================================== */

    "doorstep-banking": {
        id: "doorstep-banking",
        name: "Doorstep Banking",
        icon: "fa-house-user",
        category: "Personalised Banking Assistance",

        hero: {
            eyebrow: "Banking, closer to you",
            title: "Banking assistance that comes closer to home.",
            description:
                "Discover whether selected banking services can be accessed through authorised doorstep assistance.",
            visualLabel: "Closer to your home",
            visualDescription: "Convenience with care and security."
        },

        introduction: {
            eyebrow: "A more personal approach",
            title: "Making banking assistance more accessible.",
            description:
                "Doorstep banking may allow eligible members to access selected banking assistance at their home or business. Service availability, eligibility and coverage must be confirmed with the institution.",
            points: [
                "Understand whether doorstep assistance is available in your area.",
                "Check which services can be requested.",
                "Learn how authorised representatives are verified."
            ]
        },

        doorstepServices: {
            eyebrow: "Available assistance",
            title: "What can be requested?",
            description:
                "The following are possible doorstep banking services. Only institution-approved services should be displayed as available.",
            items: [
                {
                    icon: "fa-file-lines",
                    title: "Banking documentation",
                    description: "Assistance with selected banking forms or documentation, subject to availability."
                },
                {
                    icon: "fa-handshake",
                    title: "Member assistance",
                    description: "Guidance for eligible members who require additional banking support."
                },
                {
                    icon: "fa-money-bill-wave",
                    title: "Cash-related services",
                    description: "Availability of cash collection or delivery must be confirmed with the institution."
                },
                {
                    icon: "fa-clipboard-check",
                    title: "Service requests",
                    description: "Assistance with selected service requests, subject to institutional policy."
                }
            ]
        },

        visitJourney: {
            eyebrow: "The visit process",
            title: "Know what to expect.",
            description:
                "The following is a general enquiry process. Actual doorstep service procedures may differ.",
            steps: [
                {
                    number: "01",
                    title: "Make an enquiry",
                    description: "Contact your branch to ask whether doorstep banking is available in your location."
                },
                {
                    number: "02",
                    title: "Confirm the request",
                    description: "Understand the services offered, eligibility, charges and appointment process."
                },
                {
                    number: "03",
                    title: "Verify the representative",
                    description: "Confirm the identity and authorisation of the visiting representative through official channels."
                },
                {
                    number: "04",
                    title: "Complete the service",
                    description: "Follow the authorised procedure and request an acknowledgement where applicable."
                }
            ]
        },

        availability: {
            eyebrow: "Service information",
            title: "Check availability before requesting a visit.",
            points: [
                {
                    label: "Service coverage",
                    value: "Areas covered are to be confirmed."
                },
                {
                    label: "Visit timings",
                    value: "Available appointment timings are to be confirmed."
                },
                {
                    label: "Service charges",
                    value: "Applicable charges are to be confirmed."
                },
                {
                    label: "Eligible services",
                    value: "The list of supported doorstep services is to be confirmed."
                }
            ]
        },

        safety: {
            eyebrow: "Your safety comes first",
            title: "Verify every visit. Protect your banking details.",
            description:
                "Always verify the identity of a person visiting on behalf of the institution before sharing documents or proceeding with a service.",
            points: [
                "Verify the representative through your official branch contact.",
                "Never share your OTP, PIN or password.",
                "Do not hand over cash or documents without confirming the authorised procedure.",
                "Ask for an official acknowledgement for applicable transactions or requests."
            ]
        },

        faqs: [
            {
                question: "Is doorstep banking available in my area?",
                answer: "Please contact your branch to confirm service coverage and eligibility."
            },
            {
                question: "Which services can be requested at home?",
                answer: "The list of available doorstep services must be confirmed directly with the institution."
            },
            {
                question: "How can I verify a visiting representative?",
                answer: "Contact your official branch number to verify the representative before proceeding."
            },
            {
                question: "Are there charges for doorstep banking?",
                answer: "Please confirm applicable service charges and visit conditions with your branch."
            }
        ],

        cta: {
            title: "Would you like to know more?",
            description: "Speak with our team to check doorstep banking availability and service conditions."
        }
    }

};


/* =========================================================
   RELATED SERVICES
========================================================= */

window.SERVICE_RELATED = [
    {
        id: "mobile-banking",
        name: "Mobile Banking",
        icon: "fa-mobile-screen",
        description: "Explore mobile banking assistance and available digital facilities."
    },
    {
        id: "money-transfer",
        name: "Money Transfer",
        icon: "fa-money-bill-transfer",
        description: "Understand available fund transfer options and requirements."
    },
    {
        id: "doorstep-banking",
        name: "Doorstep Banking",
        icon: "fa-house-user",
        description: "Learn about doorstep assistance and service availability."
    }
];
