const apiData = {
  Authentication: {
    Login: {
      apis: [
        {
          title: "Login",
          method: "POST",
          url: "/users/login",
          description:
            "This API allows users to authenticate by providing their email and password. Upon successful authentication, a token is returned.",
          parameters: [
            {
              name: "email/mobile",
              type: "string",
              description: "The email address or mobile number of the user",
              required: true,
            },
            {
              name: "password",
              type: "String",
              description: "The password of the user.",
              required: true,
            },
          ],
          exampleRequest: {
            email: `user@example.com OR 6754326789`,
            password: "userpassword123",
          },
          exampleResponseSuccess: {
            token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
            status: 200,
          },
          exampleResponseError: {
            message: "No record found",
            status: 500,
          },
        },
      ],
    },
    checkMobile: {
      apis: [
        {
          title: "Check-Mobile",
          method: "POST",
          url: "/users/check-mobile",
          parameters: [
            {
              name: "mobile",
              type: "string",
              description: "mobile number of the user",
              required: true,
            },
          ],
          exampleRequest: { mobileNumber: "9045900050" },
          exampleResponseSuccess: {
            message: "User details fetched successfully",
            user: "Userdetails",
          },
          exampleResponseError: {
            message: "No record found",
            status: 500,
          },
        },
      ],
    },
  },
  Recharge: {
    prepaid: {
      apis: [
        {
          title: "Prepaid Recharge API",
          method: "POST",
          url: "/common/recharge-master",
          parameters: [
            {
              name: "mobileNumber",
              type: "string",
              description: "Mobile number to recharge.",
              required: true,
            },
            {
              name: "amount",
              type: "number",
              description: "The amount to be recharged.",
              required: true,
            },
            {
              name: "operatorCode",
              type: "String",
              description: "The code of the mobile operator.",
              required: true,
            },
            {
              name: "circle",
              type: "String",
              description: "Circle of the mobile network (region-specific).",
              required: true,
            },
            {
              name: "platform",
              type: "String",
              description:
                "The platform initiating the recharge (e.g., web, mobile app).",
              required: true,
            },
            {
              name: "roffer",
              type: "String",
              description: "Recharge offer details.",
              required: false,
            },
            {
              name: "service",
              type: "String",
              description: "The service type (e.g., prepaid, postpaid).",
              required: false,
            },
          ],
          exampleRequest: {
            mobileNumber: "9876543210",
            amount: 100,
            operatorCode: "OP123",
            circle: "Delhi",
            platform: "web",
            roffer: "Special Offer",
            service: "prepaid",
          },
          exampleResponseSuccess: {
            Status: "Success",
            message: "Recharge successful",
            result: {
              txnid: "TRANX12345",
              amount: 100,
              mobileNumber: "9876543210",
              otherDetails: `{...}`,
            },
          },
          exampleResponsePending: {
            Status: "Pending",
            message:
              "Recharge request received. Recharge is Pending, please wait for some time.",
            result: {
              txnid: "TRANX12345",
              amount: 100,
              mobileNumber: "9876543210",
              otherDetails: `{...}`,
            },
          },
          exampleResponseError: {
            Status: "Failed",
            result: {
              txnid: "TRANX12345",
              amount: 100,
              message: "Recharge failed due to an error.",
              mobileNumber: "9876543210",
            },
          },
        },
      ],
    },
    checkOperatorcircle: {
      apis: [
        {
          title: "Check-Operator-Circle",
          method: "GET",
          url: "/common/checkOperator-circle?mobileno=7000xxxxxx",
          parameters: [
            {
              name: "mobileno",
              type: "string",
              description: "Mobile number",
              required: true,
            },
          ],
          exampleRequest: {},
          exampleResponseSuccess: {
            apiOperater: "11",
            serverOperater: 152,
            CircleCode: "101",
            Name: "MP and Chattisgarh",
          },
        },
      ],
    },
    getPlan: {
      apis: [
        {
          title: "Get Plans",
          method: "GET",
          url: "/common/getPlan?mobileNumber=700027xxxx&circle=101&operatorCode[apiOperater]=11&operatorCode[serverOperater]=152&operatorCode[CircleCode]=101&operatorCode[Name]=MP+and+Chattisgarh",
          parameters: [
            {
              name: "mobileNumber",
              type: "string",
              description: "Mobile number of user.",
              required: true,
            },
            {
              name: "circle",
              type: "number",
              description: "circle of mobile number network.",
              required: true,
            },
            {
              name: "operator",
              type: "object",
              description:
                "operator reponce which you get from Check-Operator-Circle api..",
              required: true,
            },
          ],
          exampleRequest: {},
          exampleResponseSuccess: {
            message: "Operator Plan Successfully",
            Operator: "RELIANCE JIO",
            ERROR: "0",
            STATUS: "0",
            Operator: "Airtel",
            Circle: "RAJASTHAN",
            RDATA: {
              Roffer: ["ROffers"],
              Data: [
                {
                  rs: 361,
                  validity: "30 Day",
                  desc: "Data : 50GB",
                },
              ],
              "Truly Unlimited": [
                {
                  rs: 3599,
                  validity: "365 Days",
                  desc: "Calls : Unlimited local, STD & Roaming | Data : 2GB/Day or Unlimited 5G | SMS : 100 SMS/day | Additional Benenifit : Airtel Xstream App Free Content, Spam Fighting Network, Apollo 24|7, Free hello Tunes on Wynk",
                },
              ],
            },
          },
        },
      ],
    },
  },
  APES1: {
    checkLogin: {
      apis: [
        {
          title: "Daily Login Check",
          method: "POST",
          url: "/apes/check-login",
          description: "This API allows a user check daily 2FA status.",
          parameters: [
            {
              name: "OutletId",
              type: "string",
              description: "The unique ID of the outlet.",
              required: true,
            },
          ],
          exampleRequest: {
            outletId: "OUTLET12345",
          },
          exampleResponseSuccess: {
            status: 200,
            response: "Login Suceess",
          },
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    auth: {
      apis: [
        {
          title: "Daily Login",
          method: "POST",
          url: "/apes/initiate-login",
          description:
            "This API allows a user to log in daily using biometric data and geographical information.",
          parameters: [
            {
              name: "outletId",
              type: "string",
              description: "The unique ID of the outlet.",
              required: true,
            },
            {
              name: "latitude",
              type: "string",
              description: "Latitude of the user's current location.",
              required: true,
            },
            {
              name: "longitude",
              type: "string",
              description: "Longitude of the user's current location.",
              required: true,
            },
            {
              name: "biometricData",
              type: "string",
              description: "Biometric data in XML format for authentication.",
              required: true,
            },
          ],
          exampleRequest: {
            outletId: "OUTLET12345",
            externalRef: "TXN123456789",
            latitude: "28.704060",
            longitude: "77.102493",
            biometricData: "<xml>biometricData</xml>",
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Login successful",
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhar ot etc..",
          },
        },
      ],
    },
    cashWithdrawal: {
      apis: [
        {
          title: "Cash Withdrawal",
          method: "POST",
          url: "/apes/cash-withdrawal",
          description:
            "This API allows users to perform a cash withdrawal by providing their Aadhaar, bank details, and biometric data.",
          parameters: [
            {
              name: "outletId",
              type: "string",
              description: "The unique ID of the outlet.",
              required: true,
            },
            {
              name: "mobile",
              type: "string",
              description: "The mobile number of the user (optional).",
              required: false,
            },
            {
              name: "aadhar",
              type: "string",
              description: "The user's Aadhaar number for identification.",
              required: true,
            },
            {
              name: "amount",
              type: "number",
              description: "The amount to be withdrawn.",
              required: true,
            },
            {
              name: "bankiin",
              type: "string",
              description:
                "The id of bank to identify the bank which you get from banklist api.",
              required: true,
            },
            {
              name: "selectedBiomatric",
              type: "string",
              description:
                "The biometric device selected for authentication (e.g., mantra).",
              required: true,
            },
            {
              name: "reqType",
              type: "string",
              description: "It should be instantPay.",
              required: true,
            },
            {
              name: "opCode",
              type: "String",
              description: "The code of the operator.",
              required: true,
            },
          ],
          exampleRequest: {
            outletId: "OUTLET12345",
            mobile: "",
            aadhar: "123456789012",
            amount: 5000,
            bankiin: "607011",
            selectedBiomatric: "mantra",
            reqType: "instantPay",
            opCode: 501,
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Cash withdrawal successful",
            response: {
              ipayId: "TXN123456789",
              operatorId: "453545545",
              bankAccountBalance: 1001,
              withdrawnAmount: 5000,
            },
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhaar or bank details",
          },
        },
      ],
    },
    balanceEnquiry: {
      apis: [
        {
          title: "Balance Enquiry",
          method: "POST",
          url: "/apes/balance-enquiry",
          description: "This API allows users to perform a Balance Enquiry.",
          parameters: [
            {
              name: "outletId",
              type: "string",
              description: "The unique ID of the outlet.",
              required: true,
            },
            {
              name: "mobile",
              type: "string",
              description: "The mobile number of the user (optional).",
              required: false,
            },
            {
              name: "aadhar",
              type: "string",
              description: "The user's Aadhaar number for identification.",
              required: true,
            },
            {
              name: "bankiin",
              type: "string",
              description:
                "The id of bank to identify the bank which you get from banklist api.",
              required: true,
            },
            {
              name: "selectedBiomatric",
              type: "string",
              description:
                "The biometric device selected for authentication (e.g., mantra).",
              required: true,
            },
            {
              name: "reqType",
              type: "string",
              description: "It should be instantPay.",
              required: true,
            },
            {
              name: "opCode",
              type: "String",
              description: "The code of the operator.",
              required: true,
            },
          ],
          exampleRequest: {
            outletId: "OUTLET12345",
            mobile: "",
            aadhar: "123456789012",
            bankiin: "607011",
            selectedBiomatric: "mantra",
            reqType: "instantPay",
            opCode: 436,
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Balance Enquiry successful",
            response: {
              ipayId: "TXN123456789",
              operatorId: "453545545",
              bankAccountBalance: 1001,
            },
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhaar or bank details etc...",
          },
        },
      ],
    },
    miniStatement: {
      apis: [
        {
          title: "Mini Statement",
          method: "POST",
          url: "/apes/mini-statement",
          description: "This API allows users to perform a miniStatement.",
          parameters: [
            {
              name: "outletId",
              type: "string",
              description: "The unique ID of the outlet.",
              required: true,
            },
            {
              name: "mobile",
              type: "string",
              description: "The mobile number of the user (optional).",
              required: false,
            },
            {
              name: "aadhar",
              type: "string",
              description: "The user's Aadhaar number for identification.",
              required: true,
            },
            {
              name: "bankiin",
              type: "string",
              description:
               "The id of bank to identify the bank which you get from banklist api.",
              required: true,
            },
            {
              name: "selectedBiomatric",
              type: "string",
              description:
                "The biometric device selected for authentication (e.g., mantra).",
              required: true,
            },
            {
              name: "reqType",
              type: "string",
              description: "It should be instantPay.",
              required: true,
            },
            {
              name: "opCode",
              type: "String",
              description: "The code of the operator.",
              required: true,
            },
          ],
          exampleRequest: {
            outletId: "OUTLET12345",
            mobile: "",
            aadhar: "123456789012",
            bankiin: "607011",
            selectedBiomatric: "mantra",
            reqType: "instantPay",
            opCode: 413,
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Mini-Statement successful",
            response: {
              ipayId: "TXN123456789",
              operatorId: "453545545",
              bankAccountBalance: 1001,
              miniStatement: [
                {
                  date: "02/01/2023",
                  txnType: "CR",
                  amount: "1.00",
                  narration: "01015522",
                },
                {
                  date: "18/10/2022",
                  txnType: "DR",
                  amount: "2000.00",
                  narration: "NFI/CASH",
                },
              ],
            },
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhaar or bank details",
          },
        },
      ],
    },
  },
  APES2: {
    checkLogin: {
      apis: [
        {
          title: "Daily Login Check",
          method: "POST",
          url: "/apes/pay-sprint-login-check",
          description: "This API allows a user check daily 2FA status.",
          parameters: [
            {
              name: "merchant_code",
              type: "string",
              description: "The unique ID of the merchant.",
              required: true,
            },
            {
              name: "bank",
              type: "string",
              description: "Bank like bank1 ,bank3 or bank3..",
              required: true,
            },
          ],
          exampleRequest: {
            outletId: "OUTLET12345",
          },
          exampleResponseSuccess: {
            status: 200,
            response: "Login Suceess",
          },
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    auth: {
      apis: [
        {
          title: "Daily Login",
          method: "POST",
          url: "/apes/pay-sprint-auth",
          description:
            "This API allows a user to log in daily using biometric data and geographical information.",
          parameters: [
            {
              name: "merchant_code",
              type: "string",
              description: "The unique ID of the merchant.",
              required: true,
            },
            {
              name: "externalRef",
              type: "string",
              description:
                "Unique external reference for the login request (optional).",
              required: false,
            },
            {
              name: "latitude",
              type: "string",
              description: "Latitude of the user's current location.",
              required: true,
            },
            {
              name: "longitude",
              type: "string",
              description: "Longitude of the user's current location.",
              required: true,
            },
            {
              name: "biometricData",
              type: "string",
              description: "Biometric data in XML format for authentication.",
              required: true,
            },
          ],
          exampleRequest: {
            merchant_code: "user343",
            externalRef: "TXN123456789",
            latitude: "28.704060",
            longitude: "77.102493",
            biometricData: "<xml>biometricData</xml>",
            bank: "bank1,bank2 or bank3",
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Login successful",
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhar ot etc..",
          },
        },
      ],
    },
    cashWithdrawal: {
      apis: [
        {
          title: "Cash Withdrawal",
          method: "POST",
          url: "/apes/cash-withdrawal",
          description:
            "This API allows users to perform a cash withdrawal by providing their Aadhaar, bank details, and biometric data.",
          parameters: [
            {
              name: "outletId",
              type: "string",
              description: "The unique ID of the outlet.",
              required: true,
            },
            {
              name: "mobile",
              type: "string",
              description: "The mobile number of the user (optional).",
              required: false,
            },
            {
              name: "aadhar",
              type: "string",
              description: "The user's Aadhaar number for identification.",
              required: true,
            },
            {
              name: "amount",
              type: "number",
              description: "The amount to be withdrawn.",
              required: true,
            },
            {
              name: "bankiin",
              type: "string",
              description:
                "The bank's IIN (Issuer Identification Number) to identify the bank.",
              required: true,
            },
            {
              name: "selectedBiomatric",
              type: "string",
              description:
                "The biometric device selected for authentication (e.g., mantra).",
              required: true,
            },
            {
              name: "reqType",
              type: "string",
              description: "It should be paySprint.",
              required: true,
            },
            {
              name: "opCode",
              type: "String",
              description: "The code of the operator.",
              required: true,
            },
            ,
            {
              name: "bank",
              type: "String",
              description: "P-pay bank like bank1,bank2 or bank3.",
              required: true,
            },
          ],
          exampleRequest: {
            outletId: "OUTLET12345",
            mobile: "",
            aadhar: "123456789012",
            amount: 5000,
            bankiin: "607011",
            selectedBiomatric: "mantra",
            reqType: "paySprint",
            opCode: 322,
            bank: "bank1,bank2 or bank3",
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Cash withdrawal successful",
            response: {
              ipayId: "TXN123456789",
              operatorId: "453545545",
              bankAccountBalance: 1001,
              withdrawnAmount: 5000,
            },
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhaar or bank details",
          },
        },
      ],
    },
    balanceEnquiry: {
      apis: [
        {
          title: "Balance Enquiry",
          method: "POST",
          url: "/apes/balance-enquiry",
          description: "This API allows users to perform a Balance Enquiry.",
          parameters: [
            {
              name: "outletId",
              type: "string",
              description: "The unique ID of the outlet.",
              required: true,
            },
            {
              name: "mobile",
              type: "string",
              description: "The mobile number of the user (optional).",
              required: false,
            },
            {
              name: "aadhar",
              type: "string",
              description: "The user's Aadhaar number for identification.",
              required: true,
            },
            {
              name: "bankiin",
              type: "string",
              description:
                "The bank's IIN (Issuer Identification Number) to identify the bank.",
              required: true,
            },
            {
              name: "selectedBiomatric",
              type: "string",
              description:
                "The biometric device selected for authentication (e.g., mantra).",
              required: true,
            },
            {
              name: "reqType",
              type: "string",
              description: "It should be paySprint.",
              required: true,
            },
            {
              name: "opCode",
              type: "String",
              description: "The code of the operator.",
              required: true,
            },
            ,
            {
              name: "bank",
              type: "String",
              description: "P-pay bank like bank1,bank2 or bank3.",
              required: true,
            },
          ],
          exampleRequest: {
            outletId: "OUTLET12345",
            mobile: "",
            aadhar: "123456789012",
            bankiin: "607011",
            selectedBiomatric: "mantra",
            reqType: "paySprint",
            opCode: 322,
            bank: "bank1,bank2 or bank3",
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Balance Enquiry successful",
            response: {
              ipayId: "TXN123456789",
              operatorId: "453545545",
              bankAccountBalance: 1001,
            },
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhaar or bank details etc...",
          },
        },
      ],
    },
    miniStatement: {
      apis: [
        {
          title: "Mini Statement",
          method: "POST",
          url: "/apes/mini-statement",
          description: "This API allows users to perform a miniStatement.",
          parameters: [
            {
              name: "outletId",
              type: "string",
              description: "The unique ID of the outlet.",
              required: true,
            },
            {
              name: "mobile",
              type: "string",
              description: "The mobile number of the user (optional).",
              required: false,
            },
            {
              name: "aadhar",
              type: "string",
              description: "The user's Aadhaar number for identification.",
              required: true,
            },
            {
              name: "bankiin",
              type: "string",
              description:
                "The bank's IIN (Issuer Identification Number) to identify the bank.",
              required: true,
            },
            {
              name: "selectedBiomatric",
              type: "string",
              description:
                "The biometric device selected for authentication (e.g., mantra).",
              required: true,
            },
            {
              name: "reqType",
              type: "string",
              description: "It should be paySprint.",
              required: true,
            },
            {
              name: "opCode",
              type: "String",
              description: "The code of the operator.",
              required: true,
            },
            ,
            {
              name: "bank",
              type: "String",
              description: "P-pay bank like bank1,bank2 or bank3.",
              required: true,
            },
          ],
          exampleRequest: {
            outletId: "OUTLET12345",
            mobile: "",
            aadhar: "123456789012",
            bankiin: "607011",
            selectedBiomatric: "mantra",
            reqType: "paySprint",
            opCode: 322,
            bank: "bank1,bank2 or bank3",
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Mini-Statement successful",
            response: {
              ipayId: "TXN123456789",
              operatorId: "453545545",
              bankAccountBalance: 1001,
              miniStatement: [
                {
                  date: "02/01/2023",
                  txnType: "CR",
                  amount: "1.00",
                  narration: "01015522",
                },
                {
                  date: "18/10/2022",
                  txnType: "DR",
                  amount: "2000.00",
                  narration: "NFI/CASH",
                },
              ],
            },
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhaar or bank details",
          },
        },
      ],
    },
  },
  APES3: {
    checkLogin: {
      apis: [
        {
          title: "Daily Login Check",
          method: "POST",
          url: "/apes/cyro-check-authenticate",
          description: "This API allows a user check daily 2FA status.",
          parameters: [
            {
              name: "cpId",
              type: "string",
              description: "The unique ID of the merchant.",
              required: true,
            },
          ],
          exampleRequest: {
            cpId: "OUTLET12345",
          },
          exampleResponseSuccess: {
            status: 200,
            response: "Login Suceess",
          },
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    auth: {
      apis: [
        {
          title: "Daily Login",
          method: "POST",
          url: "/apes/cyro-authenticate",
          description:
            "This API allows a user to log in daily using biometric data and geographical information.",
          parameters: [
            {
              name: "cpId",
              type: "string",
              description: "The unique ID of the outlet.",
              required: true,
            },
            {
              name: "externalRef",
              type: "string",
              description:
                "Unique external reference for the login request (optional).",
              required: false,
            },
            {
              name: "latitude",
              type: "string",
              description: "Latitude of the user's current location.",
              required: true,
            },
            {
              name: "longitude",
              type: "string",
              description: "Longitude of the user's current location.",
              required: true,
            },
            {
              name: "biometricData",
              type: "string",
              description: "Biometric data in XML format for authentication.",
              required: true,
            },
          ],
          exampleRequest: {
            cpId: "OUTLET12345",
            externalRef: "TXN123456789",
            latitude: "28.704060",
            longitude: "77.102493",
            biometricData: "<xml>biometricData</xml>",
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Login successful",
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhar ot etc..",
          },
        },
      ],
    },
    cashWithdrawal: {
      apis: [
        {
          title: "Cash Withdrawal",
          method: "POST",
          url: "/apes/cash-withdrawal",
          description:
            "This API allows users to perform a cash withdrawal by providing their Aadhaar, bank details, and biometric data.",
          parameters: [
            {
              name: "outletId",
              type: "string",
              description: "The unique ID of the outlet.",
              required: true,
            },
            {
              name: "mobile",
              type: "string",
              description: "The mobile number of the user (optional).",
              required: false,
            },
            {
              name: "aadhar",
              type: "string",
              description: "The user's Aadhaar number for identification.",
              required: true,
            },
            {
              name: "amount",
              type: "number",
              description: "The amount to be withdrawn.",
              required: true,
            },
            {
              name: "bankiin",
              type: "string",
              description:
                "The bank's IIN (Issuer Identification Number) to identify the bank.",
              required: true,
            },
            {
              name: "selectedBiomatric",
              type: "string",
              description:
                "The biometric device selected for authentication (e.g., mantra).",
              required: true,
            },
            {
              name: "reqType",
              type: "string",
              description: "It should be crydoPay.",
              required: true,
            },
            {
              name: "opCode",
              type: "String",
              description: "The code of the operator.",
              required: true,
            },
          ],
          exampleRequest: {
            outletId: "OUTLET12345",
            mobile: "",
            aadhar: "123456789012",
            amount: 5000,
            bankiin: "607011",
            selectedBiomatric: "mantra",
            reqType: "crydoPay",
            opCode: 212,
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Cash withdrawal successful",
            response: {
              ipayId: "TXN123456789",
              operatorId: "453545545",
              bankAccountBalance: 1001,
              withdrawnAmount: 5000,
            },
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhaar or bank details",
          },
        },
      ],
    },
    balanceEnquiry: {
      apis: [
        {
          title: "Balance Enquiry",
          method: "POST",
          url: "/apes/balance-enquiry",
          description: "This API allows users to perform a Balance Enquiry.",
          parameters: [
            {
              name: "outletId",
              type: "string",
              description: "The unique ID of the outlet.",
              required: true,
            },
            {
              name: "mobile",
              type: "string",
              description: "The mobile number of the user (optional).",
              required: false,
            },
            {
              name: "aadhar",
              type: "string",
              description: "The user's Aadhaar number for identification.",
              required: true,
            },
            {
              name: "bankiin",
              type: "string",
              description:
                "The bank's IIN (Issuer Identification Number) to identify the bank.",
              required: true,
            },
            {
              name: "selectedBiomatric",
              type: "string",
              description:
                "The biometric device selected for authentication (e.g., mantra).",
              required: true,
            },
            {
              name: "reqType",
              type: "string",
              description: "It should be crydoPay.",
              required: true,
            },
            {
              name: "opCode",
              type: "String",
              description: "The code of the operator.",
              required: true,
            },
          ],
          exampleRequest: {
            outletId: "OUTLET12345",
            mobile: "",
            aadhar: "123456789012",
            bankiin: "607011",
            selectedBiomatric: "mantra",
            reqType: "crydoPay",
            opCode: 101,
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Balance Enquiry successful",
            response: {
              ipayId: "TXN123456789",
              operatorId: "453545545",
              bankAccountBalance: 1001,
            },
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhaar or bank details etc...",
          },
        },
      ],
    },
    miniStatement: {
      apis: [
        {
          title: "Mini Statement",
          method: "POST",
          url: "/apes/mini-statement",
          description: "This API allows users to perform a miniStatement.",
          parameters: [
            {
              name: "outletId",
              type: "string",
              description: "The unique ID of the outlet.",
              required: true,
            },
            {
              name: "mobile",
              type: "string",
              description: "The mobile number of the user (optional).",
              required: false,
            },
            {
              name: "aadhar",
              type: "string",
              description: "The user's Aadhaar number for identification.",
              required: true,
            },
            {
              name: "bankiin",
              type: "string",
              description:
                "The bank's IIN (Issuer Identification Number) to identify the bank.",
              required: true,
            },
            {
              name: "selectedBiomatric",
              type: "string",
              description:
                "The biometric device selected for authentication (e.g., mantra).",
              required: true,
            },
            {
              name: "reqType",
              type: "string",
              description: "It should be crydoPay.",
              required: true,
            },
            {
              name: "opCode",
              type: "String",
              description: "The code of the operator.",
              required: true,
            },
          ],
          exampleRequest: {
            outletId: "OUTLET12345",
            mobile: "",
            aadhar: "123456789012",
            bankiin: "607011",
            selectedBiomatric: "mantra",
            reqType: "crydoPay",
            opCode: 110,
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Mini-Statement successful",
            response: {
              ipayId: "TXN123456789",
              operatorId: "453545545",
              bankAccountBalance: 1001,
              miniStatement: [
                {
                  date: "02/01/2023",
                  txnType: "CR",
                  amount: "1.00",
                  narration: "01015522",
                },
                {
                  date: "18/10/2022",
                  txnType: "DR",
                  amount: "2000.00",
                  narration: "NFI/CASH",
                },
              ],
            },
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhaar or bank details",
          },
        },
      ],
    },
  },
  bankList: {
    bankList: {
      apis: [
        {
          title: "Bank List",
          method: "GET",
          url: "/bank/getBanks",
          description: "This API allows a user check daily 2FA status.",
          parameters: [],
          exampleRequest: {},
          exampleResponseSuccess: {
            banks: [
              {
                id: 1,
                bankId: 109005,
                name: "STATE BANK OF INDIA",
                shortname: "SBI",
                icon: "sbi.svg",
                ifscGlobal: "SBIN0000001",
                ifscAlias: "SBIN",
                bank_Id: "109005",
                iinno: "607094",
              },
            ],
          },
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
  },
  ServicesWithCategories: {
    ServicesWithCategories: {
      apis: [
        {
          title: "Services With Categories",
          method: "GET",
          url: "/service/getServicesWithCategories",
          description: "This API allows a user get Services With Categories.",
          parameters: [],
          exampleRequest: {},
          exampleResponseSuccess: {
            message: "Service details fetched successfully",
            services: [
              {
                AEPS: {
                  serviceName: "AEPS",
                  charge: 0,
                  monthlyCharge: 0,
                  tax: 0,
                  userType: "myuser",
                  apiHit: null,
                  webDeveloper: "",
                  webDeveloperComm: 0,
                  androidDeveloper: "",
                  androidDeveloperComm: 0,
                  description: "AEPS",
                  developedUser: 0,
                  status: true,
                  createdBy: "Goyal Paisa",
                  createdDate: "2024-10-06T09:01:32.998Z",
                  categories: [
                    {
                      name: "Aeps Cpay",
                      categoryCode: 126,
                      categoryImage: null,
                      apiRefrence: null,
                      fund: "436",
                      service: 3,
                      status: "ON",
                      categoryType: "aeps3",
                      createdBy: null,
                      createdDate: "2024-10-06T09:08:14.322Z",
                      operators: [
                        {
                          name: "miniStatement",
                          operatorCode: 115,
                          category: "126",
                          operatorRefrence: "0",
                          amountMinRange: "0",
                          amountMaxRange: "10000",
                          state: "0",
                          priority1: 10,
                          priority2: null,
                          priority3: null,
                          checkApi: null,
                          resendApi: null,
                          planapi: null,
                          operatorImage: null,
                          status: "ON",
                          createdBy: "Goyal Paisa",
                          createdDate: "2024-10-07T10:07:03.214Z",
                        },
                      ],
                    },
                  ],
                },
              },
            ],
          },
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
  },
  Operators: {
    allOperators: {
      apis: [
        {
          title: "All Operators",
          method: "GET",
          url: "/operator",
          description: "This API allows a user get all operators.",
          parameters: [],
          exampleRequest: {},
          exampleResponseSuccess: {
            opraters: [
              {
                id: 1,
                name: "Vi",
                operatorCode: 290,
                category: "407",
                operatorRefrence: "290",
                amountMinRange: "0",
                amountMaxRange: "10000",
                state: "0",
                priority1: 6,
                priority2: null,
                priority3: null,
                checkApi: null,
                resendApi: null,
                planapi: 7,
                operatorImage: "vi.jpg",
                status: "ON",
                createdBy: "Goyal Paisa",
                createdDate: "2024-10-06T09:51:09.009Z",
              },
            ],
          },
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    OperatorsbyID: {
      apis: [
        {
          title: "Operators category wise",
          method: "POST",
          url: "/operator/getopraterbyid",
          description: "This API allows a user get operators category wise.",
          parameters: [
            {
              name: "id",
              type: "string/number",
              description: "The category code of current category.",
              required: true,
            },
          ],
          exampleRequest: {
            id: "443",
          },
          exampleResponseSuccess: {
            message: "Operators details fetched successfully",
            opraters: [
              {
                id: 1,
                name: "Vi",
                operatorCode: 290,
                category: "407",
                operatorRefrence: "290",
                amountMinRange: "0",
                amountMaxRange: "10000",
                state: "0",
                priority1: 6,
                priority2: null,
                priority3: null,
                checkApi: null,
                resendApi: null,
                planapi: 7,
                operatorImage: "vi.jpg",
                status: "ON",
                createdBy: "Goyal Paisa",
                createdDate: "2024-10-06T09:51:09.009Z",
              },
            ],
          },
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
  },
  RiskManagement: {
    Risk: {
      apis: [
        {
          title: "Login",
          method: "POST",
          url: "/risk/byid/RT10001",
          description:
            "This API allows users to fetch the risk details of any user.",
          parameters: [
            {
              name: "id",
              type: "string",
              description: "The userUniqueId of user.",
              required: true,
            },
          ],
          exampleRequest: {},
          exampleResponseSuccess: {
            message: "Risk details fetched successfully",
            service: [
              {
                service: 3,
                serviceName: "AEPS",
                id: 12,
                serviceId: 3,
                userId: "RT10002",
                status: 1,
                purchaseStatus: 1,
                registrationStatus: 0,
                kycStatus: 1,
                apesStatus: 1,
                apes_value: null,
                categorys:
                  '[{"id":8,"registrationStatus":true,"outletId":"fne403"},{"id":6,"registrationStatus":true,"outletId":""}]',
                dailyLimit: "10000",
                weeklyLimit: "10000",
                monthlyLimit: "10000",
                perMinLimit: null,
                perMaxLimit: 10000,
                startTime: null,
                endTime: null,
                createdDate: "2024-10-20T09:16:54.484Z",
                createdBy: null,
                dailyTxn: null,
                weeklyTxn: null,
                monthlyTxn: null,
              },
            ],
          },
          exampleResponseError: {
            message: "No record found",
            status: 500,
          },
        },
      ],
    },
  },
  Settelment: {
    addAccount: {
      apis: [
        {
          title: "Add user bank account.",
          method: "POST",
          url: "/useraccounts/adduserbankaccount",
          description: "This API allows users add bank account for settelment.",
          parameters: [
            {
              name: "accountNo",
              type: "string",
              description: "Account number of user.",
              required: true,
            },
            {
              name: "beneficaryName",
              type: "string",
              description: "Name of the user.",
              required: true,
            },
            {
              name: "branchIfsc",
              type: "string",
              description:
                "branch Ifsc of Account number (get from bank list api).",
              required: true,
            },
            {
              name: "bankName",
              type: "string",
              description: "Id of selected bank (get from bank list api).",
              required: true,
            },
          ],
          exampleRequest: {
            accountNo: "323254545232",
            beneficaryName: "xyz",
            branchIfsc: "CBIN00080",
            bankName: 11,
          },
          exampleResponseSuccess: {
            message: "Account create successfully.",
            account: `...accountDetails`,
          },
          exampleResponseError: {
            message: "Error message",
            status: 500,
          },
        },
      ],
    },
    verifyName: {
      apis: [
        {
          title: "Verify Bank Account.",
          method: "POST",
          url: "/common/portal-instantBankVerify",
          description:
            "This API allows users to get bank account holder by inputting bank account number and IFSC.",
          parameters: [
            {
              name: "accountNumber",
              type: "string",
              description: "Account Number of the user.",
              required: true,
            },
            {
              name: "branchIfsc",
              type: "string",
              description:
                "branch Ifsc of Account number (get from bank list api).",
              required: true,
            },
          ],
          exampleRequest: {
            accountNumber: "3282639929",
            bankIfsc: "CBIN0281107",
          },
          exampleResponseSuccess: { name: "MASTER MAYANK GIRI GOSWAMI" },
          exampleResponseError: {
            message: "Error message",
            status: 500,
          },
        },
      ],
    },
    getUserBankAccountsByid: {
      apis: [
        {
          title: "Get users bank accounts.",
          method: "GET",
          url: "/useraccounts/getaccountsbyid",
          description:
            "This API allows users get the added bank accounts of user.",
          parameters: [],
          exampleRequest: {},
          exampleResponseSuccess: {
            message: "Users bank accounts fetched successfully.",
            accounts: [
              {
                id: 14,
                userId: "AP1003x",
                bankName: "CENTRAL BANK OF INDIA",
                branchIfsc: "CBIN0281107",
                accountNo: 3282635454,
                beneficaryName: "MASTER MAYXXXXXXXXXX",
                active: true,
                status: "Approved",
                type: "Relative",
                LimitSettlement: null,
                LiveSettlement: null,
                list_date: "2024-10-20T16:25:40.000Z",
              },
            ],
          },
          exampleResponseError: {
            message: "Error message",
            status: 500,
          },
        },
      ],
    },
    createRequest: {
      apis: [
        {
          title: "Create Settelment Request",
          method: "POST",
          url: "/settelment/create-request",
          description:
            "This API allows users to create a payout/settelment request.",
          parameters: [
            {
              name: "bankName",
              type: "string",
              description: "Bank name of the user.",
              required: true,
            },
            {
              name: "beneficaryName",
              type: "string",
              description: "Beneficary name of the user.",
              required: true,
            },
            {
              name: "accountNo",
              type: "Number",
              description: "Account number of the user.",
              required: true,
            },
            {
              name: "mode",
              type: "string",
              description: "Transfer mode (IMPS,NEFT or RTGS).",
              required: true,
            },
          ],
          exampleRequest: {
            amount: 10,
            bankName: "CENTRAL BANK OF INDIA",
            beneficaryName: "MASTER MAYXXXXXXXXXX",
            branchIfsc: "CBIN0281107",
            accountNo: 32826356454,
            mode: "IMPS",
          },
          exampleResponseSuccess: {
            message: "settlement Pending/success",
            wallet: "350.20",
          },
          exampleResponseError: {
            message: "error message/ settlement failed",
            status: 500,
          },
        },
      ],
    },
    wallettowallet: {
      apis: [
        {
          title: "Wallet 2 wallet transfer.",
          method: "POST",
          url: "/settelment/wallet2wallet",
          description:
            "This API allows Wallet 2 wallet transfer (Call get name api before to validate receiver username.) .",
          parameters: [
            {
              name: "amount",
              type: "Number/String",
              description: "Amount to be transferred.",
              required: true,
            },
            {
              name: "mobileNumber",
              type: "string",
              description: "mobile number of receiver user.",
              required: true,
            },
          ],
          exampleRequest: {
            amount: 10,
            mobileNumber: "7869498XXX",
          },
          exampleResponseSuccess: {
            message: "Wallet transfer successful",
            wallet: 340.2,
          },
          exampleResponseError: {
            message: "error message",
            status: 500,
          },
        },
      ],
    },
    validateNumber: {
      apis: [
        {
          title: "Wallet 2 wallet transfer.",
          method: "GET",
          url: "/users/getusernamebynumber/[mobileNumber]",
          description: "This API allows validate username .",
          parameters: [
            {
              name: "mobileNumber",
              type: "string",
              description: "mobile number of receiver user.",
              required: true,
            },
          ],
          exampleRequest: {},
          exampleResponseSuccess: {
            message: "User details fetched successfully",
            user: {
              fullName: "User Name",
            },
          },
          exampleResponseError: {
            message: "error message",
            status: 500,
          },
        },
      ],
    },
  },
  Wallet: {
    WalletBalance: {
      apis: [
        {
          title: "Get Wallet Balance",
          method: "GET",
          url: "/users/walletbalance",
          description:
            "This API allows users to fetch the wallet balance.",
          parameters: [],
          exampleRequest: {},
          exampleResponseSuccess: {
            wallet: 1104.45
          },
          exampleResponseError: {
            message: "Error Message",
            status: 500,
          },
        },
      ],
    },
  },
  DMT1: {
    checkremmiter: {
      apis: [
        {
          title: "Check Remitter Profile",
          method: "POST",
          url: "/pay-sprint/check_remitter_profile",
          description: "This API allows a user to check remitter profile.",
          notes: ["Make sure remitter name should match with aadhar card holder name other ekyc will not be successful and remitter will not be able to do transactions",
            "Maximum time allowed between ekyc and remitter registration is only valid for 30 min."
          ],
          parameters: [
            {
              name: "mobile",
              type: "string",
              description: "The mobile no of the remitter.",
              required: true,
            },
          ],
          exampleRequest: {
            mobile: "7000271188"
          },
          exampleResponseSuccess: [{
            status: 200,
            message: "Remitter account details fetched.",
            limit: "25000.00",
            mobile: "99713xxxx",
            beneficiaries: [],
          }, {
            status: "kyc",
            message: 'Please do remitter e-kyc.',
          }, {
            status: "new",
            message: "E-KYC done register remitter. OTP sent.",
            mobile: "8888899999",
            stateresp: "7654334",
            ekyc_id: "654323"
          }],
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    ekyc: {
      apis: [
        {
          title: "Remitter E-KYC",
          method: "POST",
          url: "/money/pay-sprint-remitterkyc",
          description: "This API allows a user to perform remitter E-KYC.",
          notes: ["Kindly use wadh value '18f4CEiXeXcfGXvgWA/blxD+w2pw7hfQPY45JMytkPw=' during scanning the remitter finger"
          ],
          parameters: [
            {
              name: "mobile",
              type: "string",
              description: "The mobile number of remmiter.",
              required: true,
            },
            {
              name: "latitude",
              type: "string",
              description: "Latitude of the merchant shop current location.",
              required: true,
            },
            {
              name: "longitude",
              type: "string",
              description: "Longitude of the merchant shop current location.",
              required: true,
            },
            {
              name: "biometricData",
              type: "string",
              description: "Biometric data in XML format for authentication.",
              required: true,
            },
            {
              name: "aadhaar_number",
              type: "string",
              description: "The Aadhaar number of the remitter.",
              required: true,
            },
            {
              name: "accessmode",
              type: "string",
              description: "Access mode",
              required: "Required for Android application to get ekyc success.",
            }
          ],
          exampleRequest: {
            mobile: "9876543210",
            externalRef: "TXN123456789",
            latitude: "28.704060",
            longitude: "77.102493",
            biometricData: "<xml>biometricData</xml>",
            name: "John Doe",
            aadhaar_number: "123412341234",
          },
          exampleResponseSuccess: {
            status: 200,
            "message": "Kyc completed and OTP has been sent to remitter mobile number.",
            "mobile": "9971355854",
            "ekyc_id": "240457",
            "stateresp": "465185569"
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhaar or other error occurred.",
          },
        },
      ],
    },
    Register: {
      apis: [
        {
          title: "Register Remitter",
          method: "POST",
          url: "/money/create-remitter",
          description: "This API allows users to perform a remitter registration.",
          parameters: [

            {
              name: "mobile",
              type: "string",
              description: "The mobile number of the user.",
              required: true,
            },
            {
              name: "ekyc_id",
              type: "string",
              description: "The ID received from the E-KYC response.",
              required: true,
            },
            {
              name: "stateresp",
              type: "string",
              description: "The stateresp received from the E-KYC response.",
              required: true,
            },
            {
              name: "otp",
              type: "string",
              description: "The OTP for verification.",
              required: true,
            },
          ],
          exampleRequest: {

            mobile: "9876543210",
            ekyc_id: "EKYC12345",
            stateresp: "active",
            otp: "123456",
          },
          exampleResponseSuccess: {
            status: 200,
            "message": "Remitter Successfully Registered",
            "mobile": "8888899999",
            "limit": 25000
          },
          exampleResponseError: {
            status: 500,
            message: "Invalid Aadhaar, OTP, or any other error message.",
          },
        },
      ],
    }
    ,
    addBene: {
      apis: [
        {
          title: "Register Beneficiary",
          method: "POST",
          url: "/pay-sprint/create_beneficiary",
          description: "This API allows users to create or add a beneficiary.",
          parameters: [
            {
              name: "mobile",
              type: "string",
              description: "The mobile number of the user.",
              required: true,
            },
            {
              name: "firstName",
              type: "string",
              description: "The first name of the beneficiary.",
              required: true,
            },
            {
              name: "ifsc",
              type: "string",
              description: "The IFSC code of the beneficiary's bank branch.",
              required: true,
            },
            {
              name: "accountNumber",
              type: "string",
              description: "The beneficiary's bank account number.",
              required: true,
            },
            {
              name: "bankid",
              type: "number",
              description: "The ID of the beneficiary's bank (default is 1). get from bankList api.",
              required: true,
            },
          ],
          exampleRequest: {
            mobile: "9876543210",
            benename: "John Doe",
            ifsc: "SBIN0001234",
            accountNumber: "123456789012",
            bankid: 1,
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Beneficiary added successfully",
            "bene_id": "900XXXX",
            "bankname": "HDFC BANK",
            "name": "XYZ ABCD",
            "accno": "5XXXXXXXXXXX2",
            "ifsc": "HDFC000XXX5",
          },
          exampleResponseError: {
            status: 500,
            message: "Error Message.",
          },
        },
      ],
    },
    deleteBene: {
      apis: [
        {
          title: "Delete Beneficiary",
          method: "POST",
          url: "/pay-sprint/delete_beneficiary",
          description: "This API allows users to delete a beneficiary.",
          parameters: [
            {
              name: "remitterMobile",
              type: "string",
              description: "The remitter mobile number.",
              required: true,
            },
            {
              name: "beneficiaryId",
              type: "string",
              description: "The beneficiaryId (bene_id got from beneficries).",
              required: true,
            },
            {
              name: "OutletId",
              type: "string",
              description: "The unique ID of the outlet",
              required: true,
            }
          ],
          exampleRequest: {
            outletId: "OUTLET12345",
            remitterMobile: "7000xxxxx",
            beneficiaryId: "123456789012",
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Beneficiary record deleted successfully.",

          },
          exampleResponseError: {
            status: 500,
            message: "Error message.",
          },
        },
      ],
    },
    trxOtp: {
      apis: [
        {
          title: "Transaction send otp",
          method: "POST",
          url: "/money/pay-sprint-validotp",
          description: "This API allows users to generate otp for transecion.",
          parameters: [
            {
              name: "mobile",
              type: "string",
              description: "The mobile number of the remmiter.",
              required: true,
            },
            {
              name: "beneficiaryId",
              type: "string",
              description: "The  beneficiary id (got from remmiter profile beneficiaries aka bene_id).",
              required: true,
            },
            {
              name: "transferAmount",
              type: "string",
              description: "The transfer amount value.",
              required: true,
            },
            {
              name: "transferMode",
              type: "string",
              description: "The mode of transfer(IMPS/NEFT) defa.",
              required: true,
            }
          ],
          exampleRequest: {
            mobile: "9876543210",
            beneficiaryId: "fdf5498f49f",
            transferAmount: "100",
            transferMode: "IMPS",
          },
          exampleResponseSuccess: {
            status: 200,
            "message": "OTP has been send to the remitter mobile number.",
            "stateresp": "465220179"
          },
          exampleResponseError: {
            status: 500,
            message: "Error Message.",
          },
        },
      ],
    },
    Transaction: {
      apis: [
        {
          title: "Transaction",
          method: "POST",
          url: "/money/fund-transfer",
          description: "This API allows users fund transfer.",
          parameters: [
            {
              name: "mobile",
              type: "string",
              description: "The mobile number of the remmiter.",
              required: true,
            },
            {
              name: "beneficiaryId",
              type: "string",
              description: "The beneficiaryId (bene_id got from add bene beneficiary api.).",
              required: true,
            },
            {
              name: "transferAmount",
              type: "string",
              description: "The transfer amount value.",
              required: true,
            },
            {
              name: "transferMode",
              type: "string",
              description: "The mode of transfer.",
              required: true,
            },
            {
              name: "stateresp",
              type: "number",
              description: "Stateresp which you got from Transaction send otp.",
              required: true,
            },
            {
              name: "otp",
              type: "number",
              description: "otp recevied on user mobile number..",
              required: true,
            },
            {
              name: "reqType",
              type: "string",
              description: "paysprint constent for this request.",
              required: true,
            }
          ],
          exampleRequest: {
            mobile: "7000xxxxx",
            beneficiaryId: "18f89gf9g",
            transferAmount: "1000",
            transferMode: "NEFT",
            stateresp: "94888fd8",
            otp: 112233,
            reqType: "paysprint"
          },
          exampleResponseSuccess: {
            status: 200,
            message: "Money transfered successfully",
            "utr": "XXXXXXXXXXX",
            "benename": "BENE NAME",
            "remarks": "Transaction Successful - BENE NAME",
            "message": "Transaction Successful.",
            "remitter": "9515979805",
            "account_number": "48580100004968",
            "balance": 2135786.5
          },
          exampleResponseError: {
            status: 500,
            message: "Error Message.",
          },
        },
      ],
    }
  },
  user: {
    addUser: {
      apis: [
        {
          title: "Add New User",
          method: "POST",
          url: "/users",
          description: "This API allows a user to create a new user.",
          notes: ["ekycStatus should be true if aadhar verification is successfull."],
          parameters: [
           
          ],
          exampleRequest: {
      
              "aadharNo": "4931-7354-XXXX",
              "phoneNumber": "8218573836",
              "fullName": "Mayank",
              "emailAddress": "ddddddddddd@gmail.com",
              "panNo": null,
              "dob": "2018-10-31T18:30:00.000Z",
              "ekycStatus": null,
              "userType": "retailer",
              "sponsorId": "DS10002",
              "referralId": null,
              "address": "Sanjay Colony",
              "state": "Uttar Pradesh",
              "city": "indore",
              "fatherName": null,
              "fatherPhoneNumber": null,
              "whatsappNo": null,
              "pinCode": "461992",
              "additional1": null,
              "additional2": null,
              "additional3": null,
              "shopName": "test",
              "shopAddress": null,
              "shopPinCode": null,
              "shopCity": null,
              "shopState": null,
              "locationLatitude": null,
              "locationLongitude": null,
              "nearLandmark": null,
              "businessNature": null,
              "nearBank": null,
              "businessType": null,
              "friendMobile": null,
              "gstNo": null,
              "adharUdyog": null,
              "shopOwnership": null,
              "optional1": null,
              "optional2": null,
              "optional3": null,
              "optional4": null,
              "selfVideo": null,
              "documentVideo": null,
              "shopPhotoFront": null,
              "shopPhotoInside": null,
              "optional5": null,
              "optional6": null,
              "optional7": null,
              "bankName": null,
              "bankAccount": null,
              "accHolderName": null,
              "bankIfscCode": null,
             
          
          },
          exampleResponseSuccess: [{
            status: 200,
            message: "User created successfully.",
            limit: "25000.00",
            mobile: "99713xxxx",
            beneficiaries: [],
          }],
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    getAllUsers: {
      apis: [
        {
          title: "Get All Users",
          method: "GET",
          url: "/user/users",
          description: "This API allows a fetch users.",
          parameters: [
           
          ],
          exampleRequest: {
      
             
          
          },
          exampleResponseSuccess: [{
            status: 200,
            "message": "Users details fetched successfully",
            
            users: [],
          }],
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    getAllUsersofuser: {
      apis: [
        {
          title: "Get downlist",
          method: "GET",
          url: "users/getusers",
          description: "This API allows a fetch users of given user.",
          parameters: [
            {
              name: "id",
              type: "string",
              description: "The userId of the user.",
              required: true,
            },
          ],
          exampleRequest: {
    
            
              "id": "DS10001"
         
          
          },
          exampleResponseSuccess: [{
            status: 200,
            "message": "Users details fetched successfully",
            
            users: [],
          }],
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    updateUser: {
      apis: [
        {
          title: "Add New User",
          method: "PATCH",
          url: "/users/updateuser",
          description: "This API allows a user to create a new user.",
          notes: ["ekycStatus should be true if aadhar verification is successfull."],
          parameters: [
           
          ],
          exampleRequest: {
      
            
              "userData": {
                  "aadharNo": "4931-7354-9747",
                  "phoneNumber": "8218573836",
                  "fullName": "Mayank",
                  "emailAddress": "ddddddddddd@gmail.com",
                  "panNo": null,
                  "profile": null,
                  "dob": "2018-10-31T18:30:00.000Z",
                  "ekycStatus": null,
                  "userType": "retailer",
                  "sponsorId": "DS10002",
                  "referralId": null,
                  "commission": "shubham",
                  "riskService": null,
                  "address": "Sanjay Colony",
                  "state": "Uttar Pradesh",
                  "city": "indore",
                  "fatherName": null,
                  "fatherPhoneNumber": null,
                  "whatsappNo": null,
                  "pinCode": "461992",
                  "additional1": null,
                  "additional2": null,
                  "additional3": null,
                  "shopName": "test",
                  "shopAddress": null,
                  "shopPinCode": null,
                  "shopCity": null,
                  "shopState": null,
                  "locationLatitude": null,
                  "locationLongitude": null,
                  "nearLandmark": null,
                  "businessNature": null,
                  "nearBank": null,
                  "businessType": null,
                  "friendMobile": null,
                  "gstNo": null,
                  "adharUdyog": null,
                  "shopOwnership": null,
                  "optional1": null,
                  "optional2": null,
                  "optional3": null,
                  "optional4": null,
                  "selfVideo": null,
                  "documentVideo": null,
                  "shopPhotoFront": null,
                  "shopPhotoInside": null,
                  "optional5": null,
                  "optional6": null,
                  "optional7": null,
                  "bankName": null,
                  "bankAccount": null,
                  "accHolderName": null,
                  "bankIfscCode": null,
                  "lienAmount": null,
                  "cappingAmount": null,
                  "autoRefill": null,
                  "creditLimit": null,
                  "instantAutoCredit": null,
                  "minBalanceAlert": null,
                  "minBalanceAutoRefill": null
              },
              "userId": "RT10009"
      
          },
          exampleResponseSuccess: [{
            status: 200,
            message: "User updated successfully.",
           
          }],
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    getUserKyc: {
      apis: [
        {
          title: "Get user kyc details",
          method: "GET",
          url: "/users-kyc?userId=${userId}",
          description: "This API allows a user to Get user kyc details of a user.",
          notes: [`
    aadharCard
    panCard
    gstRegistrations
    cancelCheque
    passport
    voterId
    photograph
    drivingLicense
    shopPhotos
    selfVideo
  `, "Use these keys for document update"],
          parameters: [
            {
              name: "userId",
              type: "string",
              description: "The userId of the user.",
              required: true,
            },
          ],
          exampleRequest: {
            userId: "RT10009"
      
          },
          exampleResponseSuccess: [{
            
              "message": "User kyc get successfully",
              "userKycDetails": [
                  {
                      "id": 15,
                      "userId": "RT10009",
                      "kycJson": "[{\"doctype\":\"aadharCard\",\"status\":\"Pending\"}]",
                      "kycStatus": null,
                      "createdBy": null,
                      "createdDate": null
                  }
              ]
          
           
          }],
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    getUserKycDocFiles: {
      apis: [
        {
          title: "Get User Kyc Doc Files",
          method: "GET",
          url: "/users-kyc/files/${userId}",
          description: "This API allows a user to create a new user.",
          notes: ["ekycStatus should be true if aadhar verification is successfull."],
          parameters: [
            {
              name: "userId",
              type: "string",
              description: "The userId of the user.",
              required: true,
            },
          ],
          exampleRequest: {
           
          },
          exampleResponseSuccess: [{
            
            
              "aadharCard": [
                  "http://localhost:3001/uploads/RT10009/aadharCard/âPngtreeâuser vector avatar_4830521.png"
              ]
          
          
           
          }],
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    uploadUserKycDocFiles: {
      apis: [
        {
          title: "Upload User Kyc Doc Files",
          method: "POST",
          url: "/users-kyc/upload/${userId}/${key of document}",
          description: "This API allows a user to create a new user.",
          notes: ["Use key which we have given in getUserKyc docs to upload."],
          parameters: [
            {
              name: "userId",
              type: "string",
              description: "The userId of the user.",
              required: true,
            }
          ],
          exampleRequest: {
           files : `(binary)`
          },
          exampleResponseSuccess: [{
            
            
              "aadharCard": [
                  "http://localhost:3001/uploads/RT10009/aadharCard/âPngtreeâuser vector avatar_4830521.png"
              ]
          
          
           
          }],
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    updateStatusUserKycDocFiles: {
      apis: [
        {
          title: "Update status of User Kyc Doc Files",
          method: "POST",
          url: "/users-kyc",
          description: "This API allows a update staus and add comment in uploaded docs.",
          notes: ["Use key which we have given in getUserKyc docs to upload."],
          parameters: [
            {
              name: "userId",
              type: "string",
              description: "The userId of the user.",
              required: true,
            },
            {
              name: "kycJson",
              type: "object/json",
              description: "The kycJson of the user doc.",
              required: true,
            }
          ],
          exampleRequest: {
            
              "userId": "RT10009",
              "kycJson": [
                  {
                      "doctype": "aadharCard",
                      "status": "approved",
                      "comment": "done"
                  }
              ]
          
          },
          exampleResponseSuccess: [{
            
              "message": "User KYC added successfully",
              
          
          
           
          }],
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    AadharGenerateOTP:  {
      apis: [
        {
          title: "Aadhaar Verification API",
          method: "POST",
          url: "/users/aadhar/generate-otp",
          description: "This API allows a user to generate-otp for aadhaar validation.",
          parameters: [
            {
              name: "aadharNo",
              type: "string",
              description: "The aadhar number of the user.",
              required: true,
            },
          ],
          exampleRequest: { 
              "aadharNo": "4931-7354-XXXX",
          },
          exampleResponseSuccess: [
            {
              "data": {
                "otp_sent": true,
                "if_number": true,
                "valid_aadhaar": true
              },
              "status_code": 200,
              "message": "OTP Sent.",
              "status": "success",
              "request_id": 58
            }
          ],
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
    AadharValidateOTP:  {
      apis: [
        {
          title: "Aadhaar Validate OTP API",
          method: "POST",
          url: "/users/aadhar/validate-otp",
          description: "This API allows a user to validate-otp for aadhaar validation.",
          parameters: [
            {
              name: "reqID",
              type: "string",
              description: "The request_id which you got from generate otp api.",
              required: true,
            },{
              name: "otp",
              type: "string",
              description: "The otp which user got on aadhaar register mobile number.",
              required: true,
            },{
              name: "userId",
              type: "string",
              description: "The userId of the user.",
              required: true,
            }
          ],
          exampleRequest: { 
              "reqID": "435675",
              "otp": "656565",
              "userId" : "RT10001"
          },
          exampleResponseSuccess: [
            {
              "data": {
                "full_name": "MONA LISA",
                "aadhaar_number": "XXXXXXXX1234",
                "dob": "1990-01-01",
                "gender": "F",
                "address": {
                  "country": "India",
                  "dist": "Mumbai",
                  "state": "Mumbai",
                  "po": "Moti Marad",
                  "loc": "",
                  "vtc": "Matrix Park",
                  "subdist": "Matrix Park",
                  "street": "Matrix Park",
                  "house": "211",
                  "landmark": ""
                },
                "face_status": false,
                "face_score": -1,
                "zip": "400001",
                "profile_image": "profile_image",
                "has_image": true,
                "email_hash": "",
                "mobile_hash": "9876543120",
                "raw_xml": "",
                "zip_data": "",
                "care_of": null,
                "share_code": "4764",
                "mobile_verified": false,
                "reference_id": "reference_id",
                "aadhaar_pdf": null
              },
              "status_code": 200,
              "message": null,
              "status": "success",
              "request_id": 100001
            }
          ],
          exampleResponseError: {
            status: 500,
            message: "Error message",
          },
        },
      ],
    },
  },

};

export default apiData;
