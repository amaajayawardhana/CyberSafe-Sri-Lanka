export type LearningStage = 'normal' | 'easy' | 'hard'
export type BilingualText = { en: string; si: string }
export type LearningQuestion = {
  id: string
  skill: string
  stage: LearningStage
  num: number
  prompt: BilingualText
  options: BilingualText[]
  answer: number
  concept: string
  explanation: BilingualText
}

// 270 original bilingual practice items from the supplied draft pack. These are practice items, not validated research tests.
export const questionBank: LearningQuestion[] = [
  {
    "id": "PH-N-01",
    "skill": "PH",
    "stage": "normal",
    "num": 1,
    "prompt": {
      "en": "What is phishing?",
      "si": "ෆිෂිං(Phishing) කියන්නේ මො කක්ද?"
    },
    "options": [
      {
        "en": "A trick to steal information through deceptive messages",
        "si": "රැවටිලිකාර පණිවිඩ මගින් තො රතුරුසො රකම් කිරීමට කරන උත්සාහයක්"
      },
      {
        "en": "A phone charging method",
        "si": "දුරකථනය ආරෝ පණය කරන ක්‍රමයක්"
      },
      {
        "en": "A secure way to send money",
        "si": "මුදල් ආරක්ෂිතව යවන ක්‍රමයක්"
      }
    ],
    "answer": 0,
    "concept": "Phishing Definition",
    "explanation": {
      "en": "Phishing uses deceptive messages or sites to trick people into sharing information or taking unsafe actions.",
      "si": "ෆිෂිංවලදීරැවටිලිකාර පණිවිඩ හෝ වෙබ් අඩවිභාවිත කර තො රතුරුලබාගැනීමට හෝ අනාරක්ෂිත ක්‍රියාකිරීමට පො ළඹවයි."
    }
  },
  {
    "id": "PH-N-02",
    "skill": "PH",
    "stage": "normal",
    "num": 2,
    "prompt": {
      "en": "An SMS says: “Your bank account closes in 10 minutes. Tap here.” What should you do?",
      "si": "විනාඩි 10 කින් ඔබේ බැංකුගිණුම වසාදමනවා. ” මෙතැන ඔබන්න කියලා SMS එකක් ආවො ත් කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Tap immediately",
        "si": "වහාම ලින්ක් එක ඔබන්න"
      },
      {
        "en": "Check through your bank’s official app or known number",
        "si": "බැංකුවේ නිල ඇප් එකෙ න් හෝ ඔබ දන්නානිල අංකයෙන් තහවුරුකරගන්න"
      },
      {
        "en": "Send the SMS to your friends",
        "si": "පණිවිඩය මිතුරන්ට යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Pressure",
    "explanation": {
      "en": "Urgent threats can be a scam. Use a contact route you already trust.",
      "si": "ඉක්මන් තීරණයක් ගැනීමට බල කරන පණිවිඩ වංචාවක් විය හැක. ඔබ දන්නානිල ක්‍රමයකින් තහවුරුකරගන්න."
    }
  },
  {
    "id": "PH-N-03",
    "skill": "PH",
    "stage": "normal",
    "num": 3,
    "prompt": {
      "en": "Which detail is safest NOT to share in a message?",
      "si": "පණිවිඩයක් මගින් බෙදානො ගත යුතුවඩාත් වැදගත් තො රතුර කුමක්ද?"
    },
    "options": [
      {
        "en": "Your favourite colour",
        "si": "ඔබ කැමතිවර්ණය"
      },
      {
        "en": "Your bank OTP code",
        "si": "බැංකු OTP කේ තය"
      },
      {
        "en": "Today’s weather",
        "si": "අද කාලගුණය"
      }
    ],
    "answer": 1,
    "concept": "Secrets",
    "explanation": {
      "en": "One-time passwords can authorise account access or transactions; never give them to a message sender.",
      "si": "කේ තයක් ගිණුමකට ඇතුළුවීමට හෝ ගනුදෙනුවකට භාවිත විය හැක. එය පණිවිඩයක් එවූකෙ නෙ කුට නො දෙන්න."
    }
  },
  {
    "id": "PH-N-04",
    "skill": "PH",
    "stage": "normal",
    "num": 4,
    "prompt": {
      "en": "Can scammers imitate the name of a real bank in a message?",
      "si": "වංචාකරුවන්ට ඇත්ත බැංකුවක නමක් පණිවිඩයක පෙන්වන්න පුළුවන්ද?"
    },
    "options": [
      {
        "en": "Yes",
        "si": "ඔව්"
      },
      {
        "en": "No",
        "si": "බැහැ"
      },
      {
        "en": "Only on Sundays",
        "si": "ඉරිදාදවස්වල විතරයි"
      }
    ],
    "answer": 0,
    "concept": "Impersonation",
    "explanation": {
      "en": "A familiar sender name or logo is not proof that the message is genuine.",
      "si": "හුරුපුරුදුයවන්නාගේ නමක් හෝ ලාංඡනයක් තිබුණාකියලාපණිවිඩය ඇත්ත එකක් බව තහවුරුවෙන්නේ නැහැ."
    }
  },
  {
    "id": "PH-N-05",
    "skill": "PH",
    "stage": "normal",
    "num": 5,
    "prompt": {
      "en": "You get a parcel-delivery message you were not expecting. What is safest?",
      "si": "ඔබ බලාපො රො ත්තුනො වූපාර්ස ල් පණිවිඩයක් ආවො ත් වඩාත් ආරක්ෂිත ක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Enter card details through the message link",
        "si": "පණිවිඩයේ ලින්ක් එකෙ න් කාඩ්පත් තො රතුරුදෙන්න"
      },
      {
        "en": "Pay a small fee immediately",
        "si": "වහාම සුළුමුදලක් ගෙවන්න"
      },
      {
        "en": "Check the delivery through a trusted official service",
        "si": "විශ්වාසදායක නිල සේවාවෙන් බෙදාහැරීම තහවුරුකරගන්න"
      }
    ],
    "answer": 2,
    "concept": "Links",
    "explanation": {
      "en": "Unexpected parcel links may lead to fake payment pages.",
      "si": "නො සිතූපාර්ස ල් ලින්ක් ව් ‍යාජ ගෙවීම් පිටුවෙත ගෙන යාහැක."
    }
  },
  {
    "id": "PH-N-06",
    "skill": "PH",
    "stage": "normal",
    "num": 6,
    "prompt": {
      "en": "Which message is a warning sign?",
      "si": "පහත පණිවිඩ අතර සැකයට හේතුවක් වන්නේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Reply with your password to avoid suspension.",
        "si": "ගිණුම අත්හිටුවීම වැළැක්වීමට මුරපදය එවන්න."
      },
      {
        "en": "Your appointment is confirmed.",
        "si": "ඔබේ හමුවීම තහවුරුකර ඇත."
      },
      {
        "en": "Your bus arrives at 5 pm.",
        "si": "බස් රථය පස්වරු 5 ට එනවා."
      }
    ],
    "answer": 0,
    "concept": "Secrets",
    "explanation": {
      "en": "Requests for passwords combined with threats are strong phishing warning signs.",
      "si": "මුරපද ඉල්ලමින් බිය ගන්වන පණිවිඩ ෆිෂිංවිය හැකිප්‍රබල ලකුණකි."
    }
  },
  {
    "id": "PH-N-07",
    "skill": "PH",
    "stage": "normal",
    "num": 7,
    "prompt": {
      "en": "A stranger sends a link promising a free phone. What should you do?",
      "si": "නො දන්නාකෙ නෙ ක් නො මිලේ දුරකථනයක් දෙනවාකියලාලින්ක් එකක් එවුවො ත් කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Share it quickly",
        "si": "ඉක්මනින් අනිත් අයට යවන්න"
      },
      {
        "en": "Treat it as suspicious and avoid the link",
        "si": "සැක සහිත බව සලකාලින්ක් එකෙ න් වළකින්න"
      },
      {
        "en": "Enter your bank PIN",
        "si": "බැංකු PIN අංකය ඇතුළත් කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Pressure",
    "explanation": {
      "en": "Unexpected prizes often use curiosity to lure people to harmful pages.",
      "si": "නො සිතූතෑගිපො රො න්දුමගින් මිනිසුන් අහිතකර පිටුවලට ගෙන යාහැක."
    }
  },
  {
    "id": "PH-N-08",
    "skill": "PH",
    "stage": "normal",
    "num": 8,
    "prompt": {
      "en": "Where might a phishing attempt arrive?",
      "si": "ෆිෂිංඋත්සාහයක් ලැබිය හැක්කේ කො තැනින්ද?"
    },
    "options": [
      {
        "en": "Only through email",
        "si": "ඊමේල් මගින් පමණයි"
      },
      {
        "en": "Only through posters",
        "si": "පෝ ස්ටර් මගින් පමණයි"
      },
      {
        "en": "By SMS, email, social media or calls ,",
        "si": "SMS ඊමේල්, සමාජ මාධ්‍ය හෝ ඇමතුම් මගින්"
      }
    ],
    "answer": 2,
    "concept": "Phishing Definition",
    "explanation": {
      "en": "Phishing is not limited to email; it can use several communication channels.",
      "si": "ෆිෂිංඊමේල්වලට පමණක් සීමානො වේ විවිධ සන්නිවේදන ක්‍රම භාවිත විය හැක."
    }
  },
  {
    "id": "PH-N-09",
    "skill": "PH",
    "stage": "normal",
    "num": 9,
    "prompt": {
      "en": "A message says “Act NOW or lose your money!” What is the main tactic?",
      "si": "දැන්ම ක්‍රියානො කළො ත් ඔබේ මුදල් නැතිවෙනවා!” කියන පණිවිඩයේ ප්‍රධාන උපක්‍රමය කුමක්ද?"
    },
    "options": [
      {
        "en": "Creating urgency and fear",
        "si": "හදිසිය සහ බිය ඇතිකිරීම"
      },
      {
        "en": "Providing a weather forecast",
        "si": "කාලගුණ තො රතුරුලබාදීම"
      },
      {
        "en": "Teaching account security",
        "si": "ගිණුම් ආරක්ෂාව උගන්වීම"
      }
    ],
    "answer": 0,
    "concept": "Pressure",
    "explanation": {
      "en": "Scammers often create pressure so people act without checking.",
      "si": "වංචාකරුවන් බො හෝ විට පරීක්ෂානො කර ක්‍රියාකිරීමට මිනිසුන්ට පීඩනයක් ඇතිකරයි."
    }
  },
  {
    "id": "PH-N-10",
    "skill": "PH",
    "stage": "normal",
    "num": 10,
    "prompt": {
      "en": "What is the safest way to check a suspicious bank message?",
      "si": "සැක සහිත බැංකුපණිවිඩයක් පරීක්ෂාකිරීමට ආරක්ෂිතම ක්‍රමය කුමක්ද?"
    },
    "options": [
      {
        "en": "Call the number inside the message",
        "si": "පණිවිඩයේ ඇතිඅංකයට කතාකරන්න"
      },
      {
        "en": "Use the bank’s official website or an independently known number",
        "si": "බැංකුවේ නිල වෙබ් අඩවිය හෝ කලින්ම දන්නානිල අංකයක් භාවිත කරන්න"
      },
      {
        "en": "Reply with your card number",
        "si": "කාඩ්පත් අංකය පිළිතුරක් ලෙස යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Verification",
    "explanation": {
      "en": "Independent verification avoids contact details controlled by a scammer.",
      "si": "ස්වාධීනව තහවුරුකරගැනීමෙන් වංචාකරුවාදීඇතිසම්බන්ධතාවිස්තර භාවිත කිරීම වැළකේ"
    }
  },
  {
    "id": "PH-N-11",
    "skill": "PH",
    "stage": "normal",
    "num": 11,
    "prompt": {
      "en": "Does correct spelling prove a message is safe?",
      "si": "පණිවිඩයක අක්ෂර වින් ‍යාසය නිවැරදිනම් එය ආරක්ෂිත බව තහවුරුවෙනවාද?"
    },
    "options": [
      {
        "en": "Yes, always",
        "si": "ඔව්, හැමවිටම"
      },
      {
        "en": "Only if it has a logo",
        "si": "ලාංඡනයක් තිබුණො ත් පමණයි"
      },
      {
        "en": "No, polished messages can also be scams",
        "si": "නැහැ, ඉතාහො ඳින් ලියූපණිවිඩත් වංචාවිය හැක"
      }
    ],
    "answer": 2,
    "concept": "Impersonation",
    "explanation": {
      "en": "Modern phishing can look professional and contain no obvious spelling errors.",
      "si": "අද ෆිෂිංපණිවිඩ ඉතාවෘත්තීය ලෙස පෙනිය හැකිඅතර වැරදිඅක්ෂර නො තිබිය හැක."
    }
  },
  {
    "id": "PH-N-12",
    "skill": "PH",
    "stage": "normal",
    "num": 12,
    "prompt": {
      "en": "You receive an unexpected attachment from an unknown sender. What should you do?",
      "si": "නො දන්නායවන්නෙ කුගෙන් බලාපො රො ත්තුනො වූඇමුණුමක් ලැබුණො ත් කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Avoid opening it until you verify the sender and purpose",
        "si": "යවන්නාසහ හේතුව තහවුරුකරන තෙ ක් එය නො අරින්න"
      },
      {
        "en": "Open it quickly",
        "si": "ඉක්මනින් අරින්න"
      },
      {
        "en": "Send it to everyone",
        "si": "හැමෝ ටම යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Links",
    "explanation": {
      "en": "Unexpected attachments may contain harmful content. Verify independently first.",
      "si": "නො සිතූඇමුණුම් තුළ හානිකර දේතිබිය හැක. මුලින් ස්වාධීනව තහවුරුකරගන්න."
    }
  },
  {
    "id": "PH-N-13",
    "skill": "PH",
    "stage": "normal",
    "num": 13,
    "prompt": {
      "en": "A social-media message asks you to log in through an unfamiliar link. What is safer?",
      "si": "සමාජ මාධ්‍ය පණිවිඩයක් නො හුරුලින්ක් එකකින් පිවිසෙන්න කියනවානම් ආරක්ෂිත ක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Use the link without checking",
        "si": "පරීක්ෂානො කර ලින්ක් එක භාවිත කරන්න"
      },
      {
        "en": "Open the official app directly instead",
        "si": "ඒ වෙනුවට නිල ඇප් එක සෘජුව අරින්න"
      },
      {
        "en": "Send your password to the sender",
        "si": "යවන්නාට මුරපදය යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Links",
    "explanation": {
      "en": "Opening the official app avoids being redirected to a fake sign-in page.",
      "si": "නිල ඇප් එක සෘජුව භාවිත කිරීමෙන් ව් ‍යාජ පිවිසුම් පිටුවකට යාමේ අවදානම අඩුවේ"
    }
  },
  {
    "id": "PH-N-14",
    "skill": "PH",
    "stage": "normal",
    "num": 14,
    "prompt": {
      "en": "You accidentally clicked a suspicious link but entered no information. What is sensible?",
      "si": "අහම්බෙන් සැක සහිත ලින්ක් එකක් ඔබාතිබුණත් කිසිදුතො රතුරක් ඇතුළත් නො කළේ නම් කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Ignore any further warning signs",
        "si": "ඉදිරියේ අනතුරුලකුණුනො සලකාහරින්න"
      },
      {
        "en": "Immediately share your passwords",
        "si": "වහාම මුරපද බෙදාදෙන්න"
      },
      {
        "en": "Close the page, avoid downloads and check device safety",
        "si": "පිටුව වසා, බාගැනීම් වලින් වැළකී, උපාංගයේ ආරක්ෂාව පරීක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Recovery",
    "explanation": {
      "en": "Leaving the site and checking for unexpected downloads is safer; seek trusted help if concerned.",
      "si": "එම පිටුවෙන් ඉවත්ව නො සිතූබාගැනීම් පරීක්ෂාකිරීම වඩාත් ආරක්ෂිතයි. සැකයක් ඇත්නම් විශ්වාසදායක උදව් ලබාගන්න."
    }
  },
  {
    "id": "PH-N-15",
    "skill": "PH",
    "stage": "normal",
    "num": 15,
    "prompt": {
      "en": "What should you do with a suspicious message after checking it?",
      "si": "සැක සහිත පණිවිඩයක් හඳුනාගත් පසුකළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Report it through an appropriate official channel, then delete it",
        "si": "සුදුසුනිල ක්‍රමයකින් වාර්තාකර පසුව මකාදමන්න"
      },
      {
        "en": "Send it to all contacts",
        "si": "සියලුසම්බන්ධතාවෙත යවන්න"
      },
      {
        "en": "Reply with your address",
        "si": "ඔබේ ලිපිනය පිළිතුරක් ලෙස යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Recovery",
    "explanation": {
      "en": "Reporting can help protect others; avoid forwarding scam links to contacts.",
      "si": "වාර්තාකිරීම අනෙ ක් අය ආරක්ෂාකිරීමට උපකාරීවිය හැක. වංචාලින්ක් මිතුරන්ට යවන්න එපා."
    }
  },
  {
    "id": "PH-E-01",
    "skill": "PH",
    "stage": "easy",
    "num": 1,
    "prompt": {
      "en": "A message says “Tell me your password.” Is that safe?",
      "si": "ඔබේ මුරපදය කියන්න කියන පණිවිඩයක් ආරක්ෂිතද?"
    },
    "options": [
      {
        "en": "Yes",
        "si": "ඔව්"
      },
      {
        "en": "No",
        "si": "නැහැ"
      },
      {
        "en": "Only at night",
        "si": "රාත්‍රියේ පමණයි"
      }
    ],
    "answer": 1,
    "concept": "Secrets",
    "explanation": {
      "en": "Never send a password because a message asks for it.",
      "si": "පණිවිඩයකින් ඉල්ලූපමණින් මුරපදයක් යවන්න එපා."
    }
  },
  {
    "id": "PH-E-02",
    "skill": "PH",
    "stage": "easy",
    "num": 2,
    "prompt": {
      "en": "Which button should you choose when an unknown link looks suspicious?",
      "si": "නො දන්නාලින්ක් එකක් සැක සහිත නම් කුමක් කළ යුතුද?"
    },
    "options": [
      {
        "en": "Do not open it",
        "si": "එය නො අරින්න"
      },
      {
        "en": "Open it twice",
        "si": "එය දෙවරක් අරින්න"
      },
      {
        "en": "Share it",
        "si": "අනිත් අයට යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Links",
    "explanation": {
      "en": "Avoiding a suspicious link is safer than testing it by clicking.",
      "si": "සැක සහිත ලින්ක් එකක් පරීක්ෂාකිරීමට එය ඔබනවාට වඩාඑයින් වළකින එක ආරක්ෂිතයි."
    }
  },
  {
    "id": "PH-E-03",
    "skill": "PH",
    "stage": "easy",
    "num": 3,
    "prompt": {
      "en": "Someone asks for your OTP in a chat. What do you do?",
      "si": "චැට් එකකින් කෙ නෙ ක් ඔබේ OTP කේ තය ඉල්ලුවො ත් කුමක් කරනවාද?"
    },
    "options": [
      {
        "en": "Send it",
        "si": "එය යවන්න"
      },
      {
        "en": "Post it publicly",
        "si": "එය ප්‍රසිද්ධ කරන්න"
      },
      {
        "en": "Keep it private",
        "si": "එය රහසිගතව තබාගන්න"
      }
    ],
    "answer": 2,
    "concept": "Secrets",
    "explanation": {
      "en": "OTP codes are for you, not the person contacting you.",
      "si": "කේ ත ඔබේ භාවිතය සඳහායි; ඔබට සම්බන්ධ වූකෙ නෙ කුට දීමට නො වේ"
    }
  },
  {
    "id": "PH-E-04",
    "skill": "PH",
    "stage": "easy",
    "num": 4,
    "prompt": {
      "en": "Who should you call to check a fake-looking bank SMS?",
      "si": "ව් ‍යාජ ලෙස පෙනෙ න බැංකු SMS එකක් තහවුරුකිරීමට අමතන්නේ කාටද?"
    },
    "options": [
      {
        "en": "A random caller",
        "si": "නො දන්නාඇමතුම්කරුට"
      },
      {
        "en": "Your bank using its official number",
        "si": "බැංකුවේ නිල අංකයට"
      },
      {
        "en": "The link sender",
        "si": "ලින්ක් එක එවූකෙ නාට"
      }
    ],
    "answer": 1,
    "concept": "Verification",
    "explanation": {
      "en": "Use an official number you found independently.",
      "si": "ඔබ ස්වාධීනව සො යාගත් නිල අංකයක් භාවිත කරන්න."
    }
  },
  {
    "id": "PH-E-05",
    "skill": "PH",
    "stage": "easy",
    "num": 5,
    "prompt": {
      "en": "Which message deserves extra care?",
      "si": "වඩාත් පරිස්සමෙන් බලන්න ඕන පණිවිඩය කුමක්ද?"
    },
    "options": [
      {
        "en": "Pay now or your account is blocked!",
        "si": "දැන්ම ගෙවන්න, නැත්නම් ගිණුම අවහිර කරනවා!"
      },
      {
        "en": "Happy birthday!” from your friend",
        "si": "මිතුරෙකුගෙන් සුබ උපන්දිනයක්!"
      },
      {
        "en": "Class starts at 9.” from your teacher",
        "si": "ගුරුවරයාගෙන් පන්තිය 9ට."
      }
    ],
    "answer": 0,
    "concept": "Pressure",
    "explanation": {
      "en": "Threats and forced urgency are common scam tactics.",
      "si": "තර්ජ න සහ හදිසිය වංචාවල බහුල උපක්‍රම වේ"
    }
  },
  {
    "id": "PH-E-06",
    "skill": "PH",
    "stage": "easy",
    "num": 6,
    "prompt": {
      "en": "If you did not order a parcel, should you pay through an SMS link?",
      "si": "ඔබ පාර්ස ලයක් ඇණවුම් නො කළානම් SMS ලින්ක් එකකින් මුදල් ගෙවිය යුතුද?"
    },
    "options": [
      {
        "en": "Yes, immediately",
        "si": "ඔව්, වහාම"
      },
      {
        "en": "Only if it says urgent",
        "si": "හදිසි කියලාතිබුණො ත් පමණයි"
      },
      {
        "en": "No, verify first",
        "si": "නැහැ, මුලින් තහවුරුකරගන්න"
      }
    ],
    "answer": 2,
    "concept": "Links",
    "explanation": {
      "en": "A surprise payment request should be checked through a trusted service.",
      "si": "නො සිතූගෙවීම් ඉල්ලීමක් විශ්වාසදායක සේවාවකින් පරීක්ෂාකරන්න."
    }
  },
  {
    "id": "PH-E-07",
    "skill": "PH",
    "stage": "easy",
    "num": 7,
    "prompt": {
      "en": "A message asks you to open an unknown file. What is safer?",
      "si": "නො දන්නාගො නුවක් අරින්න කියලාපණිවිඩයක් ආවො ත් ආරක්ෂිත දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Do not open it until verified",
        "si": "තහවුරුකරන තෙ ක් නො අරින්න"
      },
      {
        "en": "Open it immediately",
        "si": "වහාම අරින්න"
      },
      {
        "en": "Download it for friends",
        "si": "මිතුරන්ට බාගත කර දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Links",
    "explanation": {
      "en": "Unknown attachments may be risky even when they look harmless.",
      "si": "අහිතකර නො වූලෙස පෙනුණත් නො දන්නාඇමුණුම් අවදානම් විය හැක."
    }
  },
  {
    "id": "PH-E-08",
    "skill": "PH",
    "stage": "easy",
    "num": 8,
    "prompt": {
      "en": "What should you look for when a message asks for private information?",
      "si": "පණිවිඩයක් පෞ ද්ගලික තො රතුරුඉල්ලන විට කුමක් කළ යුතුද?"
    },
    "options": [
      {
        "en": "Give everything requested",
        "si": "ඉල්ලන සියල්ල දෙන්න"
      },
      {
        "en": "Pause and check through an official channel",
        "si": "නැවතීනිල ක්‍රමයකින් තහවුරුකරන්න"
      },
      {
        "en": "Ask the sender for a prize",
        "si": "යවන්නාගෙන් තෑග්ගක් ඉල්ලන්න"
      }
    ],
    "answer": 1,
    "concept": "Verification",
    "explanation": {
      "en": "A pause and independent check can prevent a scam.",
      "si": "නැවතීස්වාධීනව පරීක්ෂාකිරීම වංචාවක් වැළැක්විය හැක."
    }
  },
  {
    "id": "PH-E-09",
    "skill": "PH",
    "stage": "easy",
    "num": 9,
    "prompt": {
      "en": "An online friend sends a “free gift” link. What is safer?",
      "si": "අන්තර් ජාල මිතුරෙක් නො මිලේ තෑග්ගක් ලින්ක් එකක් එවුවො ත් ආරක්ෂිත ක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Enter card details",
        "si": "කාඩ්පත් තො රතුරුඇතුළත් කරන්න"
      },
      {
        "en": "Forward it to family",
        "si": "පවුලේ අයට යවන්න"
      },
      {
        "en": "Check with the friend another way before opening",
        "si": "අරින්න පෙර වෙනත් ක්‍රමයකින් මිතුරාගෙන් තහවුරුකරගන්න"
      }
    ],
    "answer": 2,
    "concept": "Impersonation",
    "explanation": {
      "en": "Even familiar accounts can be compromised or used to spread scams.",
      "si": "හුරුපුරුදුගිණුම් පවාඅන් අයගේ පාලනයට පත්ව වංචායැවීමට භාවිත විය හැක."
    }
  },
  {
    "id": "PH-E-10",
    "skill": "PH",
    "stage": "easy",
    "num": 10,
    "prompt": {
      "en": "Which item is a secret you should protect?",
      "si": "ආරක්ෂාකළ යුතුරහස් තො රතුර කුමක්ද?"
    },
    "options": [
      {
        "en": "Your account password",
        "si": "ඔබේ ගිණුමේ මුරපදය"
      },
      {
        "en": "Your favourite fruit",
        "si": "ඔබ කැමතිපලතුර"
      },
      {
        "en": "Your shoe colour",
        "si": "ඔබේ සපත්තුවේ වර්ණය"
      }
    ],
    "answer": 0,
    "concept": "Secrets",
    "explanation": {
      "en": "Passwords protect access to your accounts.",
      "si": "මුරපද ඔබේ ගිණුම්වලට ප්‍රවේශය ආරක්ෂාකරයි."
    }
  },
  {
    "id": "PH-E-11",
    "skill": "PH",
    "stage": "easy",
    "num": 11,
    "prompt": {
      "en": "Can a scam appear as an email AND an SMS?",
      "si": "වංචාවක් ඊමේල් එකකත් SMS එකකත් එන්න පුළුවන්ද?"
    },
    "options": [
      {
        "en": "No, email only",
        "si": "බැහැ, ඊමේල් මගින් පමණයි"
      },
      {
        "en": "Yes",
        "si": "ඔව්"
      },
      {
        "en": "No, SMS only",
        "si": "බැහැ, SMS මගින් පමණයි"
      }
    ],
    "answer": 1,
    "concept": "Phishing Definition",
    "explanation": {
      "en": "Scammers can use many different ways to contact people.",
      "si": "වංචාකරුවන්ට පුද්ගලයන් සම්බන්ධ කරගැනීමට ක්‍රම ගණනාවක් භාවිත කළ හැක."
    }
  },
  {
    "id": "PH-E-12",
    "skill": "PH",
    "stage": "easy",
    "num": 12,
    "prompt": {
      "en": "A message says it is from your bank but asks for your PIN. Should you reply?",
      "si": "බැංකුවෙන් යැයිකියන පණිවිඩයක් PIN අංකය ඉල්ලනවානම් පිළිතුරුදිය යුතුද?"
    },
    "options": [
      {
        "en": "Yes",
        "si": "ඔව්"
      },
      {
        "en": "Only if it has a logo",
        "si": "ලාංඡනයක් තිබුණො ත් පමණයි"
      },
      {
        "en": "No",
        "si": "නැහැ"
      }
    ],
    "answer": 2,
    "concept": "Secrets",
    "explanation": {
      "en": "A logo does not make requests for secret account information safe.",
      "si": "ලාංඡනයක් තිබුණාකියලාරහස් ගිණුම් තො රතුරුඉල්ලීම ආරක්ෂිත වෙන්නේ නැහැ."
    }
  },
  {
    "id": "PH-E-13",
    "skill": "PH",
    "stage": "easy",
    "num": 13,
    "prompt": {
      "en": "What does “verify independently” mean?",
      "si": "ස්වාධීනව තහවුරුකරගන්න කියන්නේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Contact the organisation using details you found yourself",
        "si": "ඔබම සො යාගත් නිල විස්තර මගින් ආයතනය අමතන්න"
      },
      {
        "en": "Reply to the suspicious message",
        "si": "සැක සහිත පණිවිඩයට පිළිතුරුදෙන්න"
      },
      {
        "en": "Trust the message logo",
        "si": "පණිවිඩයේ ලාංඡනය විශ්වාස කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Verification",
    "explanation": {
      "en": "Independent checking means not relying on the suspicious message itself.",
      "si": "ස්වාධීන පරීක්ෂාව යනුසැක සහිත පණිවිඩයේ තො රතුරුමතම විශ්වාස නො කිරීමයි."
    }
  },
  {
    "id": "PH-E-14",
    "skill": "PH",
    "stage": "easy",
    "num": 14,
    "prompt": {
      "en": "What is a safe first reaction to a scary message?",
      "si": "බිය ගන්වන පණිවිඩයක් ආවම මුලින් කළ යුතුආරක්ෂිත ක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Panic and send money",
        "si": "කලබල වීමුදල් යවන්න"
      },
      {
        "en": "Stop, think and check",
        "si": "නැවතී, සිතා, පරීක්ෂාකරන්න"
      },
      {
        "en": "Share your OTP OTP",
        "si": "කේ තය යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Pressure",
    "explanation": {
      "en": "Scammers rely on panic. Slow down and check.",
      "si": "වංචාකරුවන් කලබලයට යො මුකරවයි. ඉක්මන් නො වීපරීක්ෂාකරන්න."
    }
  },
  {
    "id": "PH-E-15",
    "skill": "PH",
    "stage": "easy",
    "num": 15,
    "prompt": {
      "en": "After spotting a scam message, which action is best?",
      "si": "වංචාපණිවිඩයක් හඳුනාගත් පසුහො ඳම ක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Ask for more scam links",
        "si": "තවත් වංචාලින්ක් ඉල්ලන්න"
      },
      {
        "en": "Forward it to everyone",
        "si": "හැමෝ ටම යවන්න"
      },
      {
        "en": "Report it using a suitable trusted channel",
        "si": "සුදුසුවිශ්වාසදායක ක්‍රමයකින් වාර්තාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Recovery",
    "explanation": {
      "en": "Reporting suspicious messages can help stop further harm.",
      "si": "සැක සහිත පණිවිඩ වාර්තාකිරීම තවත් හානිවැළැක්වීමට උපකාර විය හැක."
    }
  },
  {
    "id": "PH-H-01",
    "skill": "PH",
    "stage": "hard",
    "num": 1,
    "prompt": {
      "en": "You get a bank SMS inside an old genuine message thread asking you to confirm a transfer by link. What is the safest conclusion?",
      "si": "කලින් ලැබුණුසැබෑබැංකු SMS තිබූඑකම පණිවිඩ පෙළ තුළ මාරුකිරීමක් තහවුරුකරන්න ලින්ක් එකක් ආවො ත් ආරක්ෂිතම නිගමනය කුමක්ද?"
    },
    "options": [
      {
        "en": "Same thread proves it is genuine",
        "si": "එකම පණිවිඩ පෙළේ නිසාඑය නියමයි"
      },
      {
        "en": "Sender displays can be spoofed; verify in the official app",
        "si": "යවන්නාගේ නම ව් ‍යාජව පෙන්විය හැකිනිසානිල ඇප් එකෙ න් තහවුරුකරන්න"
      },
      {
        "en": "Anyone in the thread is an employee",
        "si": "එම පණිවිඩ පෙළේ කෙ නෙ ක් බැංකුසේවකයෙකි"
      }
    ],
    "answer": 1,
    "concept": "Impersonation",
    "explanation": {
      "en": "A familiar thread can still include spoofed messages; check independently.",
      "si": "හුරුපුරුදුපණිවිඩ පෙළකත් ව් ‍යාජ පණිවිඩ තිබිය හැක. ස්වාධීනව පරීක්ෂාකරන්න."
    }
  },
  {
    "id": "PH-H-02",
    "skill": "PH",
    "stage": "hard",
    "num": 2,
    "prompt": {
      "en": "A page has HTTPS and a lock icon, but its address is unrelated to your bank. What should you think?",
      "si": "වෙබ් පිටුවක HTTPS සහ අගුළුසලකුණ තිබුණත් ලිපිනය ඔබේ බැංකුවට අදාළ නැත්නම් කුමක් සිතිය යුතුද?"
    },
    "options": [
      {
        "en": "HTTPS proves it belongs to the bank HTTPS",
        "si": "තිබෙන නිසාඑය බැංකුවේම පිටුවකි"
      },
      {
        "en": "The page must be safe because it loads",
        "si": "පිටුව ඇරෙන නිසාඑය ආරක්ෂිතයි"
      },
      {
        "en": "Encryption alone does not prove the site is genuine",
        "si": "සම්බන්ධතාව ආරක්ෂිතව සංකේ තනය වීතිබීමෙන්ම වෙබ් අඩවිය සැබෑබව තහවුරුනො වේ"
      }
    ],
    "answer": 2,
    "concept": "Links",
    "explanation": {
      "en": "HTTPS protects connection traffic but does not prove who operates a site.",
      "si": "මගින් සම්බන්ධතාවේ දත්ත ආරක්ෂාකළත් අඩවිය පවත්වාගෙන යන්නේ කවුද යන්න තහවුරුනො වේ"
    }
  },
  {
    "id": "PH-H-03",
    "skill": "PH",
    "stage": "hard",
    "num": 3,
    "prompt": {
      "en": "An email from a familiar colleague unexpectedly asks you to buy vouchers. What is best?",
      "si": "හුරුපුරුදුසේවාසගයෙකුගේ ඊමේල් එකකින් හදිසියේ තෑගිවවුචර් මිලදීගන්න කියනවානම් හො ඳම ක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Verify through a separate known channel",
        "si": "කලින් දන්නාවෙනත් සන්නිවේදන ක්‍රමයකින් තහවුරුකරන්න"
      },
      {
        "en": "Buy them because the name is familiar",
        "si": "නම හුරුපුරුදුනිසාමිලදීගන්න"
      },
      {
        "en": "Send your card details by email",
        "si": "කාඩ්පත් විස්තර ඊමේල් කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Impersonation",
    "explanation": {
      "en": "Accounts can be compromised and sender names imitated; confirm unusual requests separately.",
      "si": "ගිණුම් අනවසරයෙන් භාවිත විය හැකිඅතර නම් අනුකරණය කළ හැක. අසාමාන්‍ය ඉල්ලීම් වෙනම තහවුරුකරන්න."
    }
  },
  {
    "id": "PH-H-04",
    "skill": "PH",
    "stage": "hard",
    "num": 4,
    "prompt": {
      "en": "A QR code in an unexpected “payment due” email promises to open an invoice. What is safest?",
      "si": "නො සිතූ ගෙවීමක් ඉතිරි ඊමේල් එකක QR කේ තයක් ස්කෑන් කළාම බිල්පත පෙන්වන බව කියනවානම් ආරක්ෂිතම ක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Scan because QR codes are always safe QR",
        "si": "කේ ත හැමවිටම ආරක්ෂිත නිසාස්කෑන් කරන්න"
      },
      {
        "en": "Check the alleged bill through the provider’s official app or site",
        "si": "සේවාසපයන්නාගේ නිල ඇප් එකෙ න් හෝ අඩවියෙන් බිල්පත පරීක්ෂාකරන්න"
      },
      {
        "en": "Forward the QR code to a friend to test",
        "si": "පරීක්ෂාකිරීමට මිතුරෙකුට යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Links",
    "explanation": {
      "en": "QR codes can conceal destinations, so independently verify unexpected payment demands.",
      "si": "කේ තවල ගමනාන්තය සඟවාතිබිය හැක. නො සිතූගෙවීම් ඉල්ලීම් ස්වාධීනව තහවුරු කරන්න."
    }
  },
  {
    "id": "PH-H-05",
    "skill": "PH",
    "stage": "hard",
    "num": 5,
    "prompt": {
      "en": "A caller knows your name and part of your address, then asks for an OTP. What should you do?",
      "si": "ඇමතුම්කරුට ඔබේ නම සහ ලිපිනයේ කො ටසක් දැන සිටියත් OTP කේ තය ඉල්ලනවානම් කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Share it because they know personal details",
        "si": "පෞ ද්ගලික විස්තර දන්නානිසාකේ තය දෙන්න"
      },
      {
        "en": "Ask the caller to repeat your name",
        "si": "නම නැවත කියන්න කියන්න"
      },
      {
        "en": "Do not share; end the call and verify through an official number",
        "si": "කේ තය නො දීඇමතුම නවතානිල අංකයකින් තහවුරුකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Secrets",
    "explanation": {
      "en": "Public or leaked personal details do not prove a caller is legitimate.",
      "si": "ප්‍රසිද්ධ හෝ හෙළිවූපෞ ද්ගලික විස්තර දන්නාපමණින් ඇමතුම්කරුනියමයිකියලාතහවුරු නො වේ"
    }
  },
  {
    "id": "PH-H-06",
    "skill": "PH",
    "stage": "hard",
    "num": 6,
    "prompt": {
      "en": "You open a suspected fake sign-in page but do not enter anything. Which action is most suitable?",
      "si": "සැක සහිත ව් ‍යාජ පිවිසුම් පිටුවක් විවෘත කළත් කිසිවක් ඇතුළත් නො කළානම් වඩාත් සුදුසුක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Close it, avoid downloads and monitor for unusual activity",
        "si": "එය වසා, බාගැනීම් වලින් වැළකී, අසාමාන්‍ය ක්‍රියාකාරකම් ගැන අවධානයෙන් සිටින්න"
      },
      {
        "en": "Enter fake bank details to test it",
        "si": "පරීක්ෂාවට ව් ‍යාජ බැංකුවිස්තර ඇතුළත් කරන්න"
      },
      {
        "en": "Share its link with family",
        "si": "පවුලේ අයට ලින්ක් එක යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Recovery",
    "explanation": {
      "en": "Avoid further interaction and check for unexpected downloads; ask trusted support if concerned.",
      "si": "තවදුරටත් සම්බන්ධ නො වීනො සිතූබාගැනීම් පරීක්ෂාකරන්න. අවශ්‍ය නම් විශ්වාසදායක උදව් ලබාගන්න."
    }
  },
  {
    "id": "PH-H-07",
    "skill": "PH",
    "stage": "hard",
    "num": 7,
    "prompt": {
      "en": "You entered your password into a page you now believe was fake. What is the best immediate response?",
      "si": "දැන් ව් ‍යාජ බව සැක කරන පිටුවකට මුරපදය ඇතුළත් කර ඇත්නම් වහාම කළ යුතුහො ඳම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Wait to see if something happens",
        "si": "යමක් වෙනතුරුබලාසිටින්න"
      },
      {
        "en": "Change that password via the real service and review account security",
        "si": "සැබෑසේවාවෙන් මුරපදය වෙනස් කර ගිණුමේ ආරක්ෂාව පරීක්ෂාකරන්න"
      },
      {
        "en": "Reply to the scammer",
        "si": "වංචාකරුට පිළිතුරුදෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Recovery",
    "explanation": {
      "en": "Use the genuine service to change the exposed password; secure reused accounts and enable MFA where available.",
      "si": "සැබෑසේවාව භාවිත කර හෙළිවූමුරපදය වෙනස් කරන්න. එම මුරපදය වෙනත් තැන්වලත් භාවිත කර ඇත්නම් ඒවාත් ආරක්ෂාකරන්න."
    }
  },
  {
    "id": "PH-H-08",
    "skill": "PH",
    "stage": "hard",
    "num": 8,
    "prompt": {
      "en": "A message contains a real recent order number but asks you to pay via a new link. What should you infer?",
      "si": "පණිවිඩයක ඔබේ සැබෑමෑත ඇණවුම් අංකය තිබුණත් නව ලින්ක් එකකින් ගෙවන්න කියනවානම් කුමක් කළ යුතුද?"
    },
    "options": [
      {
        "en": "The order number proves authenticity",
        "si": "ඇණවුම් අංකය තිබෙන නිසාඑය සැබෑයි"
      },
      {
        "en": "The small fee means it is harmless",
        "si": "මුදල සුළුනිසාගැටලුවක් නැහැ"
      },
      {
        "en": "Accurate details do not prove legitimacy; check the official order page",
        "si": "නිවැරදිවිස්තර තිබුණත් එය සැබෑබව තහවුරුනො වේ ; නිල ඇණවුම් පිටුවෙන් පරීක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Verification",
    "explanation": {
      "en": "Scammers may know real details; verify payment requests independently.",
      "si": "වංචාකරුවන්ට සැබෑවිස්තර දැන සිටිය හැක. ගෙවීම් ඉල්ලීම් ස්වාධීනව තහවුරුකරන්න."
    }
  },
  {
    "id": "PH-H-09",
    "skill": "PH",
    "stage": "hard",
    "num": 9,
    "prompt": {
      "en": "An email displays “support@trustedbank.lk” as the sender name, but the actual sending address is unrelated. What matters?",
      "si": "ඊමේල් එකේ නම ලෙස . ” support@trustedbank lk පෙන්වුවත් සැබෑයැවූලිපිනය වෙනත් අදාළ නැතිඑකක් නම් වැදගත් දේකුමක්ද?"
    },
    "options": [
      {
        "en": "The display name can be misleading; verify outside the message",
        "si": "පෙන්වන නම රැවටිලිකාර විය හැකිනිසාපණිවිඩයෙන් පිටත තහවුරුකරන්න"
      },
      {
        "en": "The display name alone proves identity",
        "si": "පෙන්වන නම පමණක්ම අනන්‍ය තාව තහවුරුකරයි"
      },
      {
        "en": "All email messages are scams",
        "si": "සියලුඊමේල් වංචාවේ"
      }
    ],
    "answer": 0,
    "concept": "Impersonation",
    "explanation": {
      "en": "Display names can be forged; genuine-looking details are not enough.",
      "si": "පෙන්වන නම් ව් ‍යාජව සැකසිය හැක; ඇත්ත වගේ පෙනෙ න විස්තර පමණක් ප්‍රමාණවත් නැහැ."
    }
  },
  {
    "id": "PH-H-10",
    "skill": "PH",
    "stage": "hard",
    "num": 10,
    "prompt": {
      "en": "A friend sends a shortened link with “Is this you in the photo?” What is safest?",
      "si": "මිතුරෙකු මේ පින්තූරේ ඉන්නේ ඔයාද?” කියලාකෙ ටිකළ ලින්ක් එකක් එවුවො ත් ආරක්ෂිතම ක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Click because a friend sent it",
        "si": "මිතුරාඑවූනිසාඔබන්න"
      },
      {
        "en": "Ask the friend through another trusted route before opening",
        "si": "අරින්න පෙර වෙනත් විශ්වාසදායක ක්‍රමයකින් මිතුරාගෙන් විමසන්න"
      },
      {
        "en": "Enter your social-media password",
        "si": "සමාජ මාධ්‍ය මුරපදය ඇතුළත් කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Links",
    "explanation": {
      "en": "Familiar accounts can be hijacked, and shortened links may hide destinations.",
      "si": "හුරුපුරුදුගිණුම් අනවසරයෙන් පාලනය විය හැකිඅතර කෙ ටිලින්ක්වල ගමනාන්තය නො පෙනිය හැක."
    }
  },
  {
    "id": "PH-H-11",
    "skill": "PH",
    "stage": "hard",
    "num": 11,
    "prompt": {
      "en": "A suspicious email includes an “Unsubscribe” link. What is safest?",
      "si": "සැක සහිත ඊමේල් එකක ” Unsubscribe ලින්ක් එකක් තිබුණො ත් ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Click it to stop all scams",
        "si": "සියලුවංචානවත්වන්න එය ඔබන්න"
      },
      {
        "en": "Reply with your email address",
        "si": "ඔබේ ඊමේල් ලිපිනයෙන් පිළිතුරුදෙන්න"
      },
      {
        "en": "Use your mail provider’s report/block features instead",
        "si": "ඒ වෙනුවට ඊමේල් සේවාවේ වාර්තාකිරීමේ හෝ අවහිර කිරීමේ පහසුකම් භාවිත කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Links",
    "explanation": {
      "en": "Do not interact with links inside messages you suspect are fraudulent.",
      "si": "වංචායැයිසැක කරන පණිවිඩ තුළ ඇතිලින්ක් සමඟ සම්බන්ධ නො වන්න."
    }
  },
  {
    "id": "PH-H-12",
    "skill": "PH",
    "stage": "hard",
    "num": 12,
    "prompt": {
      "en": "A fake helpdesk caller asks you to install an app to “fix” your bank login. What should you do?",
      "si": "බැංකුගිණුම හදාදෙන්න කියලාව් ‍යාජ උපකාරක ඇමතුම්කරුඇප් එකක් ස්ථාපනය කරන්න කියනවානම් කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Refuse and contact official support yourself",
        "si": "ප්‍රතික්ෂේප කර ඔබම නිල සහාය අමතන්න"
      },
      {
        "en": "Install whatever is requested",
        "si": "ඉල්ලන ඕනෑම ඇප් එකක් ස්ථාපනය කරන්න"
      },
      {
        "en": "Give them remote access immediately",
        "si": "වහාම දුරස්ථ ප්‍රවේශය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Impersonation",
    "explanation": {
      "en": "Unsolicited remote-access requests are dangerous; contact your institution independently.",
      "si": "නො සිතූදුරස්ථ ප්‍රවේශ ඉල්ලීම් අවදානම් වේ ඔබම ආයතනයේ නිල සහාය අමතන්න."
    }
  },
  {
    "id": "PH-H-13",
    "skill": "PH",
    "stage": "hard",
    "num": 13,
    "prompt": {
      "en": "A suspicious message arrives in polished Sinhala without spelling errors. How should you judge it?",
      "si": "අක්ෂර වැරදිනැතිහො ඳ සිංහලෙන් ලියූසැක සහිත පණිවිඩයක් ලැබුණො ත් එය විනිශ්චය කරන්නේ කො හො මද?"
    },
    "options": [
      {
        "en": "Good Sinhala proves it is genuine",
        "si": "හො ඳ සිංහල නිසාඑය සැබෑයි"
      },
      {
        "en": "Look at the request and independently verify the sender",
        "si": "ඉල්ලීම ගැන සලකායවන්නාස්වාධීනව තහවුරුකරන්න"
      },
      {
        "en": "Ignore the message only because it is Sinhala",
        "si": "සිංහල නිසාම නො සලකාහරින්න"
      }
    ],
    "answer": 1,
    "concept": "Impersonation",
    "explanation": {
      "en": "Fraudulent messages can be professionally written in any language.",
      "si": "වංචාපණිවිඩ ඕනෑම භාෂාවකින් ඉතාහො ඳින් ලියාතිබිය හැක."
    }
  },
  {
    "id": "PH-H-14",
    "skill": "PH",
    "stage": "hard",
    "num": 14,
    "prompt": {
      "en": "A scholarship email asks you to send a photo of your ID and banking PIN today. What is the best approach?",
      "si": "ශිෂ්‍යත්ව ඊමේල් එකක් අදම හැඳුනුම්පතේ ඡායාරූපයක් සහ බැංකු PIN අංකය එවන්න කියනවානම් හො ඳම ප්‍රවේශය කුමක්ද?"
    },
    "options": [
      {
        "en": "Send both because scholarships are helpful",
        "si": "ශිෂ්‍යත්වය වැදගත් නිසාදෙකම යවන්න"
      },
      {
        "en": "Send only the PIN PIN",
        "si": "අංකය පමණක් යවන්න"
      },
      {
        "en": "Do not provide secrets; verify the offer through the official institution",
        "si": "රහස් තො රතුරුනො දීඅදාළ ආයතනයේ නිල ක්‍රමයකින් තහවුරුකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Secrets",
    "explanation": {
      "en": "Offers that pressure you to share highly sensitive details should be independently checked.",
      "si": "අතිශය සංවේදීතො රතුරුඉක්මනින් ඉල්ලන දීමනාස්වාධීනව පරීක්ෂාකළ යුතුයි."
    }
  },
  {
    "id": "PH-H-15",
    "skill": "PH",
    "stage": "hard",
    "num": 15,
    "prompt": {
      "en": "A mobile-wallet notice says a payment failed and gives a callback number. You were expecting a payment. What is safest?",
      "si": "ඔබ ගෙවීමක් බලාපො රො ත්තුවූඅතර ගෙවීම අසාර්ථ කයි කියලානැවත අමතන්න අංකයක් දෙන පණිවිඩයක් ආවො ත් ආරක්ෂිතම ක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Call the number in the notice immediately",
        "si": "පණිවිඩයේ අංකයට වහාම අමතන්න"
      },
      {
        "en": "Check the transaction in the official wallet app, then use official support",
        "si": "නිල වො ලට් ඇප් එකෙ න් ගනුදෙනුව පරීක්ෂාකර අවශ්‍ය නම් නිල සහාය අමතන්න"
      },
      {
        "en": "Share your password to confirm it",
        "si": "තහවුරුකිරීමට මුරපදය යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Verification",
    "explanation": {
      "en": "A relevant event can make a scam convincing; use independently trusted account channels.",
      "si": "ඔබ බලාපො රො ත්තුවූසිදුවීමක් යො දාවංචාවක් විශ්වාසදායක ලෙස පෙන්විය හැක. ඔබ දන්නානිල ක්‍රම පමණක් භාවිත කරන්න. අන්තර් ජාල වංචා අමාලිඅන්තර් ජාලයේ ඉතාඅඩුමිලට දුරකථනයක් දකිනවා. එතරම් අඩුමිලක් ඇත්තද කියලා අපිබලමු. විකුණුම්කරුවේදිකාවෙන් පිටත පෞ ද්ගලික ගිණුමකට මුදල් යවන්න කියනවා. ඉක්මන් කරන්නත් බල කරනවා. මේවාසැක ලකුණු. රැකියාවකට කලින් ගාස්තුවක්, අවදානමක් නැතිලාභයක් හෝ මිතුරෙකුගේ නමින් හදිසිමුදල් ඉල්ලීමක් වුණත් පරිස්සම් වෙන්න. අමාලිමුලින් විකුණුම්කරුතහවුරුකරනවා. ඇය ආරක්ෂිත ගෙවීම් ක්‍රමය භාවිත කරනවා. දැන් ප්‍රශ්න පහළො වක් උත්සාහ කරමු! කුසුම් නැන්දාට නො මිලේ තෑග්ගක් ලැබුණාකියලාපණිවිඩයක් එනවා. ඇය කිසිම තරගයකට ගියේ නැහැ. තෑග්ග ගන්න ගාස්තුවක් සහ කාඩ්පත් තො රතුරුඉල්ලනවා. මුලින් නවතින්න. මතක තබාගන්න: නවතින්න. නිල මාර්ග යකින් තහවුරුකරන්න. රහස් තො රතුරුආරක්ෂා කරන්න. කුසුම් නැන්දාස්වාධීනව පරීක්ෂාකරනවා. ඔබටත් පුළුවන්. දැන් පහසුප්‍රශ්න පහළො වකට පිළිතුරුදෙමු. විශ්වාසදායක තිර රුවක් එවුවත් සැබෑගිණුමට මුදල් ලැබීනැහැ. තිර රුවක් පමණක් ගෙවීමේ සාක්ෂියක් නෙ වෙයි. පිටපත් කළ අදහස්, ව් ‍යාජ බෙදාහැරීමේ ලින්ක් සහ පෞ ද්ගලික ගෙවීම් වංචාකරුවන්ට භාවිත කළ හැක. ආයෝ ජන පුවරුවේ ලාභ පෙන්වුණත් මුදල් ලබාගැනීමට තවත් ගාස්තුවක් ඉල්ලනවානම් සැක කරන්න. Sinhala voice මුදල්, රැකියාසහ ආධාර ඉල්ලීම් වෙනත් විශ්වාසදායක ක්‍රමයකින් තහවුරුකරන්න. දැන් අභියෝ ගාත්මක ප්‍රශ්න බලමු. ප්‍රශ්න බැංකුව"
    }
  },
  {
    "id": "SC-N-01",
    "skill": "SC",
    "stage": "normal",
    "num": 1,
    "prompt": {
      "en": "A Facebook seller offers a new phone at half price but wants a bank transfer outside the marketplace. What is safest? Facebook",
      "si": "විකුණුම්කරුවෙකුනව දුරකථනයක් අඩුමිලට දෙමින් වෙළෙඳ වේදිකාවෙන් පිටත බැංකුමාරුවක් ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Pay only through the platform and verify the seller",
        "si": "විකුණුම්කරුතහවුරුකර වේදිකාවේ ආරක්ෂිත ගෙවීම් ක්‍රමය භාවිත කරන්න"
      },
      {
        "en": "Send money to a personal account immediately",
        "si": "වහාම පෞ ද්ගලික ගිණුමකට මුදල් යවන්න"
      },
      {
        "en": "Share your card PIN to reserve the item",
        "si": "භාණ්ඩය වෙන් කිරීමට කාඩ්පත් PIN අංකය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Marketplace and payment",
    "explanation": {
      "en": "A genuine-looking advert is not proof of a trustworthy seller.",
      "si": "ඇත්ත වගේ පෙනෙ න දැන්වීමක් පමණක් විශ්වාසදායක විකුණුම්කරුවෙකුබව සනාථ නො කරයි."
    }
  },
  {
    "id": "SC-N-02",
    "skill": "SC",
    "stage": "normal",
    "num": 2,
    "prompt": {
      "en": "A clothing page has beautiful photos but no independent reviews and demands full payment first. What should you do?",
      "si": "ඇඳුම් පිටුවක ලස්සන ඡායාරූප තිබුණත් ස්වාධීන අදහස් නැතිඅතර මුළුමුදල කලින් ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Send money to a personal account immediately",
        "si": "වහාම පෞ ද්ගලික ගිණුමකට මුදල් යවන්න"
      },
      {
        "en": "Share your card PIN to reserve the item",
        "si": "භාණ්ඩය වෙන් කිරීමට කාඩ්පත් PIN අංකය දෙන්න"
      },
      {
        "en": "Pay only through the platform and verify the seller",
        "si": "විකුණුම්කරුතහවුරුකර වේදිකාවේ ආරක්ෂිත ගෙවීම් ක්‍රමය භාවිත කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Marketplace and payment",
    "explanation": {
      "en": "A genuine-looking advert is not proof of a trustworthy seller.",
      "si": "ඇත්ත වගේ පෙනෙ න දැන්වීමක් පමණක් විශ්වාසදායක විකුණුම්කරුවෙකුබව සනාථ නො කරයි."
    }
  },
  {
    "id": "SC-N-03",
    "skill": "SC",
    "stage": "normal",
    "num": 3,
    "prompt": {
      "en": "An online buyer sends you a link to receive payment for a used laptop. How should you handle the sale?",
      "si": "භාවිත කළ ලැප්ටො ප් එකකට ගෙවීම ලබාගැනීමට ගැනුම්කරුලින්ක් එකක් එවයි. ගනුදෙනුව කළ යුත්තේ කො හො මද?"
    },
    "options": [
      {
        "en": "Send money to a personal account immediately",
        "si": "වහාම පෞ ද්ගලික ගිණුමකට මුදල් යවන්න"
      },
      {
        "en": "Pay only through the platform and verify the seller",
        "si": "විකුණුම්කරුතහවුරුකර වේදිකාවේ ආරක්ෂිත ගෙවීම් ක්‍රමය භාවිත කරන්න"
      },
      {
        "en": "Share your card PIN to reserve the item",
        "si": "භාණ්ඩය වෙන් කිරීමට කාඩ්පත් PIN අංකය දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Marketplace and payment",
    "explanation": {
      "en": "A genuine-looking advert is not proof of a trustworthy seller.",
      "si": "ඇත්ත වගේ පෙනෙ න දැන්වීමක් පමණක් විශ්වාසදායක විකුණුම්කරුවෙකුබව සනාථ නො කරයි."
    }
  },
  {
    "id": "SC-N-04",
    "skill": "SC",
    "stage": "normal",
    "num": 4,
    "prompt": {
      "en": "A WhatsApp message offers a high-paid remote job but asks for a training fee. What should you do? WhatsApp",
      "si": "පණිවිඩයකින් ඉහළ වැටුප් රැකියාවක් දෙන බව කියාපුහුණුගාස්තුවක් ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Verify the employer independently and refuse recruitment fees",
        "si": "සේවායෝ ජකයාස්වාධීනව තහවුරුකර රැකියාගාස්තුනො ගෙවන්න"
      },
      {
        "en": "Pay the registration fee before checking",
        "si": "පරීක්ෂානො කර ලියාපදිංචිගාස්තුව ගෙවන්න"
      },
      {
        "en": "Send your bank PIN with the application",
        "si": "අයදුම්පත සමඟ බැංකු PIN අංකය යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Fake jobs and fees",
    "explanation": {
      "en": "Unexpected job offers and up-front fees can be signs of fraud.",
      "si": "නො සිතූරැකියාදීමනාසහ පෙර ගාස්තුවංචාලකුණුවිය හැක."
    }
  },
  {
    "id": "SC-N-05",
    "skill": "SC",
    "stage": "normal",
    "num": 5,
    "prompt": {
      "en": "An unknown recruiter wants your bank login to “check salary eligibility”. How would you respond?",
      "si": "නො දන්නාබඳවාගන්නෙ කුවැටුප් සුදුසුකම පරීක්ෂාකිරීමට බැංකුපිවිසුම් තො රතුරුඉල්ලයි. ඔබ කරන දේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Pay the registration fee before checking",
        "si": "පරීක්ෂානො කර ලියාපදිංචිගාස්තුව ගෙවන්න"
      },
      {
        "en": "Send your bank PIN with the application",
        "si": "අයදුම්පත සමඟ බැංකු PIN අංකය යවන්න"
      },
      {
        "en": "Verify the employer independently and refuse recruitment fees",
        "si": "සේවායෝ ජකයාස්වාධීනව තහවුරුකර රැකියාගාස්තුනො ගෙවන්න"
      }
    ],
    "answer": 2,
    "concept": "Fake jobs and fees",
    "explanation": {
      "en": "Unexpected job offers and up-front fees can be signs of fraud.",
      "si": "නො සිතූරැකියාදීමනාසහ පෙර ගාස්තුවංචාලකුණුවිය හැක."
    }
  },
  {
    "id": "SC-N-06",
    "skill": "SC",
    "stage": "normal",
    "num": 6,
    "prompt": {
      "en": "A social-media advert promises a data-entry job immediately after you pay a deposit. What is safest?",
      "si": "සමාජ මාධ්‍ය දැන්වීමක් තැන්පතුවක් ගෙවූපසුදත්ත ඇතුළත් කිරීමේ රැකියාවක් ලබාදෙන බව පො රො න්දු වෙයි. ආරක්ෂිතම ක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Pay the registration fee before checking",
        "si": "පරීක්ෂානො කර ලියාපදිංචිගාස්තුව ගෙවන්න"
      },
      {
        "en": "Verify the employer independently and refuse recruitment fees",
        "si": "සේවායෝ ජකයාස්වාධීනව තහවුරුකර රැකියාගාස්තුනො ගෙවන්න"
      },
      {
        "en": "Send your bank PIN with the application",
        "si": "අයදුම්පත සමඟ බැංකු PIN අංකය යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Fake jobs and fees",
    "explanation": {
      "en": "Unexpected job offers and up-front fees can be signs of fraud.",
      "si": "නො සිතූරැකියාදීමනාසහ පෙර ගාස්තුවංචාලකුණුවිය හැක."
    }
  },
  {
    "id": "SC-N-07",
    "skill": "SC",
    "stage": "normal",
    "num": 7,
    "prompt": {
      "en": "A Telegram group promises to double your money in one week with no risk. What is safest? Telegram",
      "si": "කණ්ඩායමක් අවදානමක් නැතිව සතියකින් මුදල් දෙගුණ කරන බව කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Treat guaranteed high returns as a warning and check independently",
        "si": "අනිවාර්ය ඉහළ ලාභ පො රො න්දුසැක ලකුණක් ලෙස සලකාස්වාධීනව පරීක්ෂාකරන්න"
      },
      {
        "en": "Transfer savings before the offer closes",
        "si": "දීමනාව අවසන් වීමට පෙර ඉතිරිමුදල් යවන්න"
      },
      {
        "en": "Borrow money because the return is guaranteed",
        "si": "ලාභය සහතික නිසාණයක් ගන්න"
      }
    ],
    "answer": 0,
    "concept": "Investment promises",
    "explanation": {
      "en": "Guaranteed fast profits and pressure are common investment-scam warning signs.",
      "si": "ඉක්මන් සහතික ලාභ සහ පීඩනය ආයෝ ජන වංචාවල පො දුසැක ලකුණුවේ"
    }
  },
  {
    "id": "SC-N-08",
    "skill": "SC",
    "stage": "normal",
    "num": 8,
    "prompt": {
      "en": "An influencer advertises guaranteed daily cryptocurrency profit. How should you respond?",
      "si": "සමාජ මාධ්‍ය ප්‍රචාරකයෙකුදිනපතාසහතික ක්‍රිප්ටෝ ලාභයක් පො රො න්දුවෙයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Transfer savings before the offer closes",
        "si": "දීමනාව අවසන් වීමට පෙර ඉතිරිමුදල් යවන්න"
      },
      {
        "en": "Borrow money because the return is guaranteed",
        "si": "ලාභය සහතික නිසාණයක් ගන්න"
      },
      {
        "en": "Treat guaranteed high returns as a warning and check independently",
        "si": "අනිවාර්ය ඉහළ ලාභ පො රො න්දුසැක ලකුණක් ලෙස සලකාස්වාධීනව පරීක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Investment promises",
    "explanation": {
      "en": "Guaranteed fast profits and pressure are common investment-scam warning signs.",
      "si": "ඉක්මන් සහතික ලාභ සහ පීඩනය ආයෝ ජන වංචාවල පො දුසැක ලකුණුවේ"
    }
  },
  {
    "id": "SC-N-09",
    "skill": "SC",
    "stage": "normal",
    "num": 9,
    "prompt": {
      "en": "A stranger shows screenshots of people earning huge investment profits and asks you to join quickly. What is safest?",
      "si": "නො දන්නාකෙ නෙ ක් විශාල ආයෝ ජන ලාභ පෙන්වන තිර රූප දක්වාඉක්මනින් එක්වන්න කියයි. ආරක්ෂිතම ක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Transfer savings before the offer closes",
        "si": "දීමනාව අවසන් වීමට පෙර ඉතිරිමුදල් යවන්න"
      },
      {
        "en": "Treat guaranteed high returns as a warning and check independently",
        "si": "අනිවාර්ය ඉහළ ලාභ පො රො න්දුසැක ලකුණක් ලෙස සලකාස්වාධීනව පරීක්ෂාකරන්න"
      },
      {
        "en": "Borrow money because the return is guaranteed",
        "si": "ලාභය සහතික නිසාණයක් ගන්න"
      }
    ],
    "answer": 1,
    "concept": "Investment promises",
    "explanation": {
      "en": "Guaranteed fast profits and pressure are common investment-scam warning signs.",
      "si": "ඉක්මන් සහතික ලාභ සහ පීඩනය ආයෝ ජන වංචාවල පො දුසැක ලකුණුවේ"
    }
  },
  {
    "id": "SC-N-10",
    "skill": "SC",
    "stage": "normal",
    "num": 10,
    "prompt": {
      "en": "A friend’s account suddenly asks for money because they are “stranded at the airport”. What do you do?",
      "si": "මිතුරෙකුගේ ගිණුමෙන් ගුවන් තො ටුපො ළේ අතරමංවීඇතිනිසාමුදල් ඉල්ලයි. ඔබ කරන දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Contact the person through another known channel before sending money",
        "si": "මුදල් යැවීමට පෙර දන්නාවෙනත් ක්‍රමයකින් ඒ පුද්ගලයාඅමතන්න"
      },
      {
        "en": "Send money because the profile picture is familiar",
        "si": "පැතිකඩ පින්තූරය හුරුපුරුදුනිසාමුදල් යවන්න"
      },
      {
        "en": "Share your login code to prove friendship",
        "si": "මිත්‍රත්වය ඔප්පුකිරීමට පිවිසුම් කේ තය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Trusted-person impersonation",
    "explanation": {
      "en": "A familiar profile can be copied or taken over. Verify an unexpected request.",
      "si": "හුරුපුරුදුපැතිකඩක් පිටපත් හෝ අත්පත් කරගත හැක. නො සිතූඉල්ලීම තහවුරුකරන්න."
    }
  },
  {
    "id": "SC-N-11",
    "skill": "SC",
    "stage": "normal",
    "num": 11,
    "prompt": {
      "en": "A person you met online says they need emergency hospital money but will not speak on the phone. What is safest?",
      "si": "අන්තර් ජාලයෙන් හඳුනාගත් පුද්ගලයෙකුරෝ හල් හදිසිමුදල් ඉල්ලන අතර දුරකථනයෙන් කතානො කරයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Send money because the profile picture is familiar",
        "si": "පැතිකඩ පින්තූරය හුරුපුරුදුනිසාමුදල් යවන්න"
      },
      {
        "en": "Share your login code to prove friendship",
        "si": "මිත්‍රත්වය ඔප්පුකිරීමට පිවිසුම් කේ තය දෙන්න"
      },
      {
        "en": "Contact the person through another known channel before sending money",
        "si": "මුදල් යැවීමට පෙර දන්නාවෙනත් ක්‍රමයකින් ඒ පුද්ගලයාඅමතන්න"
      }
    ],
    "answer": 2,
    "concept": "Trusted-person impersonation",
    "explanation": {
      "en": "A familiar profile can be copied or taken over. Verify an unexpected request.",
      "si": "හුරුපුරුදුපැතිකඩක් පිටපත් හෝ අත්පත් කරගත හැක. නො සිතූඉල්ලීම තහවුරුකරන්න."
    }
  },
  {
    "id": "SC-N-12",
    "skill": "SC",
    "stage": "normal",
    "num": 12,
    "prompt": {
      "en": "A cousin’s social account messages you for a gift card late at night. What should you do?",
      "si": "ඥාතියෙකුගේ සමාජ ගිණුමෙන් රාත්‍රියේ තෑගිකාඩ්පතක් ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Send money because the profile picture is familiar",
        "si": "පැතිකඩ පින්තූරය හුරුපුරුදුනිසාමුදල් යවන්න"
      },
      {
        "en": "Contact the person through another known channel before sending money",
        "si": "මුදල් යැවීමට පෙර දන්නාවෙනත් ක්‍රමයකින් ඒ පුද්ගලයාඅමතන්න"
      },
      {
        "en": "Share your login code to prove friendship",
        "si": "මිත්‍රත්වය ඔප්පුකිරීමට පිවිසුම් කේ තය දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Trusted-person impersonation",
    "explanation": {
      "en": "A familiar profile can be copied or taken over. Verify an unexpected request.",
      "si": "හුරුපුරුදුපැතිකඩක් පිටපත් හෝ අත්පත් කරගත හැක. නො සිතූඉල්ලීම තහවුරුකරන්න."
    }
  },
  {
    "id": "SC-N-13",
    "skill": "SC",
    "stage": "normal",
    "num": 13,
    "prompt": {
      "en": "You receive a message saying you won a supermarket gift even though you entered no competition. What is safest?",
      "si": "ඔබ තරගයකට සහභාගීනො වූවත් සුපිරිවෙළෙඳසැලක තෑග්ගක් ලැබීඇතිබව පණිවිඩයක් කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Check the campaign through the organisation’s official channels",
        "si": "ව් ‍යාපාරය හෝ වැඩසටහන ආයතනයේ නිල ක්‍රමවලින් පරීක්ෂාකරන්න"
      },
      {
        "en": "Pay the prize-release fee immediately",
        "si": "තෑග්ග මුදාගැනීමේ ගාස්තුව වහාම ගෙවන්න"
      },
      {
        "en": "Share your password to claim the prize",
        "si": "තෑග්ග ලබාගැනීමට මුරපදය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Prize and charity requests",
    "explanation": {
      "en": "Unsolicited prizes and emotional appeals can disguise fraud.",
      "si": "නො සිතූතෑගිසහ හැඟීම් උද්දීපනය කරන ඉල්ලීම් වංචාවිය හැක."
    }
  },
  {
    "id": "SC-N-14",
    "skill": "SC",
    "stage": "normal",
    "num": 14,
    "prompt": {
      "en": "A charity appeal uses emotional photos and asks for payment to a personal wallet. What do you do?",
      "si": "පුණ්‍ය ඉල්ලීමක් හැඟීම්බර පින්තූර පෙන්වාපෞ ද්ගලික වො ලට් එකකට මුදල් ඉල්ලයි. ඔබ කරන දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Pay the prize-release fee immediately",
        "si": "තෑග්ග මුදාගැනීමේ ගාස්තුව වහාම ගෙවන්න"
      },
      {
        "en": "Share your password to claim the prize",
        "si": "තෑග්ග ලබාගැනීමට මුරපදය දෙන්න"
      },
      {
        "en": "Check the campaign through the organisation’s official channels",
        "si": "ව් ‍යාපාරය හෝ වැඩසටහන ආයතනයේ නිල ක්‍රමවලින් පරීක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Prize and charity requests",
    "explanation": {
      "en": "Unsolicited prizes and emotional appeals can disguise fraud.",
      "si": "නො සිතූතෑගිසහ හැඟීම් උද්දීපනය කරන ඉල්ලීම් වංචාවිය හැක."
    }
  },
  {
    "id": "SC-N-15",
    "skill": "SC",
    "stage": "normal",
    "num": 15,
    "prompt": {
      "en": "A message says “You won a motorbike; pay tax within one hour”. What is the safe response?",
      "si": "ඔබ යතුරුපැදියක් දිනුවා; ” පැයක් ඇතුළත බදුගෙවන්න කියන පණිවිඩයක් ලැබේ . ආරක්ෂිතම ක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Pay the prize-release fee immediately",
        "si": "තෑග්ග මුදාගැනීමේ ගාස්තුව වහාම ගෙවන්න"
      },
      {
        "en": "Check the campaign through the organisation’s official channels",
        "si": "ව් ‍යාපාරය හෝ වැඩසටහන ආයතනයේ නිල ක්‍රමවලින් පරීක්ෂාකරන්න"
      },
      {
        "en": "Share your password to claim the prize",
        "si": "තෑග්ග ලබාගැනීමට මුරපදය දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Prize and charity requests",
    "explanation": {
      "en": "Unsolicited prizes and emotional appeals can disguise fraud.",
      "si": "නො සිතූතෑගිසහ හැඟීම් උද්දීපනය කරන ඉල්ලීම් වංචාවිය හැක."
    }
  },
  {
    "id": "SC-E-01",
    "skill": "SC",
    "stage": "easy",
    "num": 1,
    "prompt": {
      "en": "A stranger sells a television very cheaply and asks you to pay before asking questions. What should you do?",
      "si": "නො දන්නාකෙ නෙ ක් ටීවීඑකක් ඉතාඅඩුමිලට දෙමින් ප්‍රශ්න නො අසාකලින් ගෙවන්න කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Pay the stranger before checking",
        "si": "පරීක්ෂානො කර නො දන්නාකෙ නෙ කුට ගෙවන්න"
      },
      {
        "en": "Ask a trusted adult to help check the shop",
        "si": "වෙළඳසැල පරීක්ෂාකිරීමට විශ්වාසදායක කෙ නෙ කුගෙන් උදව් ඉල්ලන්න"
      },
      {
        "en": "Give your bank password to the seller",
        "si": "විකුණුම්කරුට බැංකුමුරපදය දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Marketplace and payment",
    "explanation": {
      "en": "Stop and verify a seller before paying, especially if an offer seems too good.",
      "si": "මිල අතිශය අඩුනම් විශේෂයෙන්ම ගෙවීමට පෙර විකුණුම්කරුතහවුරුකරන්න."
    }
  },
  {
    "id": "SC-E-02",
    "skill": "SC",
    "stage": "easy",
    "num": 2,
    "prompt": {
      "en": "You cannot find a real shop address for an online seller. What is a sensible first step?",
      "si": "අන්තර් ජාල විකුණුම්කරුවෙකුගේ සැබෑවෙළෙඳසැල් ලිපිනයක් සො යාගත නො හැක. මුලින් කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Ask a trusted adult to help check the shop",
        "si": "වෙළඳසැල පරීක්ෂාකිරීමට විශ්වාසදායක කෙ නෙ කුගෙන් උදව් ඉල්ලන්න"
      },
      {
        "en": "Pay the stranger before checking",
        "si": "පරීක්ෂානො කර නො දන්නාකෙ නෙ කුට ගෙවන්න"
      },
      {
        "en": "Give your bank password to the seller",
        "si": "විකුණුම්කරුට බැංකුමුරපදය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Marketplace and payment",
    "explanation": {
      "en": "Stop and verify a seller before paying, especially if an offer seems too good.",
      "si": "මිල අතිශය අඩුනම් විශේෂයෙන්ම ගෙවීමට පෙර විකුණුම්කරුතහවුරුකරන්න."
    }
  },
  {
    "id": "SC-E-03",
    "skill": "SC",
    "stage": "easy",
    "num": 3,
    "prompt": {
      "en": "A seller asks you for your bank password before sending shoes. What is safest?",
      "si": "සපත්තුඑවීමට පෙර විකුණුම්කරුවෙකුබැංකුමුරපදය ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Pay the stranger before checking",
        "si": "පරීක්ෂානො කර නො දන්නාකෙ නෙ කුට ගෙවන්න"
      },
      {
        "en": "Give your bank password to the seller",
        "si": "විකුණුම්කරුට බැංකුමුරපදය දෙන්න"
      },
      {
        "en": "Ask a trusted adult to help check the shop",
        "si": "වෙළඳසැල පරීක්ෂාකිරීමට විශ්වාසදායක කෙ නෙ කුගෙන් උදව් ඉල්ලන්න"
      }
    ],
    "answer": 2,
    "concept": "Marketplace and payment",
    "explanation": {
      "en": "Stop and verify a seller before paying, especially if an offer seems too good.",
      "si": "මිල අතිශය අඩුනම් විශේෂයෙන්ම ගෙවීමට පෙර විකුණුම්කරුතහවුරුකරන්න."
    }
  },
  {
    "id": "SC-E-04",
    "skill": "SC",
    "stage": "easy",
    "num": 4,
    "prompt": {
      "en": "Someone offers a home-based job if you first pay Rs 2,000. What is safest?",
      "si": "රුපියල් 2,000 ක් කලින් ගෙවූපසුනිවසේ සිට කරන රැකියාවක් දෙන බව කෙ නෙ ක් කියයි. ආරක්ෂිතම දේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Send money to receive an interview",
        "si": "සම්මුඛ පරීක්ෂණයක් ලබාගැනීමට මුදල් යවන්න"
      },
      {
        "en": "Check the job on the employer’s official website",
        "si": "සේවායෝ ජකයාගේ නිල වෙබ් අඩවියේ රැකියාව පරීක්ෂාකරන්න"
      },
      {
        "en": "Share a verification code with the recruiter",
        "si": "බඳවාගන්නාකෙ නාට තහවුරුකිරීමේ කේ තය දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Fake jobs and fees",
    "explanation": {
      "en": "Real employers should be checked through channels you locate yourself.",
      "si": "සැබෑසේවායෝ ජකයන් ගැන ඔබම සො යාගත් නිල ක්‍රමවලින් පරීක්ෂාකරන්න."
    }
  },
  {
    "id": "SC-E-05",
    "skill": "SC",
    "stage": "easy",
    "num": 5,
    "prompt": {
      "en": "A message claims to be from a hotel and offers employment without an interview. What should you check?",
      "si": "හෝ ටලයකින් යැයිකියන පණිවිඩයක් සම්මුඛ පරීක්ෂණයකින් තො රව රැකියාවක් දෙයි. ඔබ පරීක්ෂා කරන්නේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Check the job on the employer’s official website",
        "si": "සේවායෝ ජකයාගේ නිල වෙබ් අඩවියේ රැකියාව පරීක්ෂාකරන්න"
      },
      {
        "en": "Send money to receive an interview",
        "si": "සම්මුඛ පරීක්ෂණයක් ලබාගැනීමට මුදල් යවන්න"
      },
      {
        "en": "Share a verification code with the recruiter",
        "si": "බඳවාගන්නාකෙ නාට තහවුරුකිරීමේ කේ තය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Fake jobs and fees",
    "explanation": {
      "en": "Real employers should be checked through channels you locate yourself.",
      "si": "සැබෑසේවායෝ ජකයන් ගැන ඔබම සො යාගත් නිල ක්‍රමවලින් පරීක්ෂාකරන්න."
    }
  },
  {
    "id": "SC-E-06",
    "skill": "SC",
    "stage": "easy",
    "num": 6,
    "prompt": {
      "en": "A job advert says “send an OTP to activate your salary account”. What should you do?",
      "si": "වැටුප් ගිණුම සක්‍රිය කිරීමට OTP ” එක එවන්න කියන රැකියාදැන්වීමක් දකියි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Send money to receive an interview",
        "si": "සම්මුඛ පරීක්ෂණයක් ලබාගැනීමට මුදල් යවන්න"
      },
      {
        "en": "Share a verification code with the recruiter",
        "si": "බඳවාගන්නාකෙ නාට තහවුරුකිරීමේ කේ තය දෙන්න"
      },
      {
        "en": "Check the job on the employer’s official website",
        "si": "සේවායෝ ජකයාගේ නිල වෙබ් අඩවියේ රැකියාව පරීක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Fake jobs and fees",
    "explanation": {
      "en": "Real employers should be checked through channels you locate yourself.",
      "si": "සැබෑසේවායෝ ජකයන් ගැන ඔබම සො යාගත් නිල ක්‍රමවලින් පරීක්ෂාකරන්න."
    }
  },
  {
    "id": "SC-E-07",
    "skill": "SC",
    "stage": "easy",
    "num": 7,
    "prompt": {
      "en": "A message says Rs 1,000 will become Rs 10,000 tomorrow with no risk. What is safest?",
      "si": "රුපියල් 1,000 ක් හෙට රුපියල් 10,000 ක් වන බවත් අවදානමක් නැතිබවත් පණිවිඩයක් කියයි. ආරක්ෂිතම දේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Invest immediately to become rich",
        "si": "ධනවත් වීමට වහාම ආයෝ ජනය කරන්න"
      },
      {
        "en": "Do not send money based only on a social-media promise",
        "si": "සමාජ මාධ්‍ය පො රො න්දුවක් මත පමණක් මුදල් නො යවන්න"
      },
      {
        "en": "Give your ATM PIN to join the group",
        "si": "කණ්ඩායමට එක්වීමට ATM PIN අංකය දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Investment promises",
    "explanation": {
      "en": "No social-media message can safely guarantee an investment return.",
      "si": "සමාජ මාධ්‍ය පණිවිඩයකින් ආයෝ ජන ලාභයක් ආරක්ෂිතව සහතික කළ නො හැක."
    }
  },
  {
    "id": "SC-E-08",
    "skill": "SC",
    "stage": "easy",
    "num": 8,
    "prompt": {
      "en": "A stranger invites you to an “instant rich” investment group. What should you do?",
      "si": "නො දන්නාකෙ නෙ ක් වහාම ධනවත් වෙන්න ආයෝ ජන කණ්ඩායමකට ආරාධනාකරයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Do not send money based only on a social-media promise",
        "si": "සමාජ මාධ්‍ය පො රො න්දුවක් මත පමණක් මුදල් නො යවන්න"
      },
      {
        "en": "Invest immediately to become rich",
        "si": "ධනවත් වීමට වහාම ආයෝ ජනය කරන්න"
      },
      {
        "en": "Give your ATM PIN to join the group",
        "si": "කණ්ඩායමට එක්වීමට ATM PIN අංකය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Investment promises",
    "explanation": {
      "en": "No social-media message can safely guarantee an investment return.",
      "si": "සමාජ මාධ්‍ය පණිවිඩයකින් ආයෝ ජන ලාභයක් ආරක්ෂිතව සහතික කළ නො හැක."
    }
  },
  {
    "id": "SC-E-09",
    "skill": "SC",
    "stage": "easy",
    "num": 9,
    "prompt": {
      "en": "A post promises a fixed profit every hour. What is the best reaction?",
      "si": "සෑම පැයකම ස්ථිර ලාභයක් දෙන බව පළ කිරීමක් පො රො න්දුවෙයි. හො ඳම ප්‍රතිචාරය කුමක්ද?"
    },
    "options": [
      {
        "en": "Invest immediately to become rich",
        "si": "ධනවත් වීමට වහාම ආයෝ ජනය කරන්න"
      },
      {
        "en": "Give your ATM PIN to join the group",
        "si": "කණ්ඩායමට එක්වීමට ATM PIN අංකය දෙන්න"
      },
      {
        "en": "Do not send money based only on a social-media promise",
        "si": "සමාජ මාධ්‍ය පො රො න්දුවක් මත පමණක් මුදල් නො යවන්න"
      }
    ],
    "answer": 2,
    "concept": "Investment promises",
    "explanation": {
      "en": "No social-media message can safely guarantee an investment return.",
      "si": "සමාජ මාධ්‍ය පණිවිඩයකින් ආයෝ ජන ලාභයක් ආරක්ෂිතව සහතික කළ නො හැක."
    }
  },
  {
    "id": "SC-E-10",
    "skill": "SC",
    "stage": "easy",
    "num": 10,
    "prompt": {
      "en": "Your friend’s profile asks you to buy a gift card without calling first. What should you do?",
      "si": "මිතුරාගේ පැතිකඩෙන් පළමුව කතානො කර තෑගිකාඩ්පතක් ගන්න කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Send a gift card straight away",
        "si": "වහාම තෑගිකාඩ්පතක් යවන්න"
      },
      {
        "en": "Ask the person directly using a number you already know",
        "si": "කලින් දන්නාඅංකයකින් ඒ පුද්ගලයාගෙන්ම විමසන්න"
      },
      {
        "en": "Give the caller your card number",
        "si": "ඇමතුම්කරුට කාඩ්පත් අංකය දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Trusted-person impersonation",
    "explanation": {
      "en": "Even messages from friends deserve checking when money is requested unexpectedly.",
      "si": "මිතුරෙකුගෙන් මෙන් පණිවිඩයක් ආවත් නො සිතූමුදල් ඉල්ලීමක් පරීක්ෂාකළ යුතුයි."
    }
  },
  {
    "id": "SC-E-11",
    "skill": "SC",
    "stage": "easy",
    "num": 11,
    "prompt": {
      "en": "A relative sends “I lost my phone; send money urgently” from a new number. What is safest?",
      "si": "ඥාතියෙකුගෙන් මෙන් දුරකථනය නැතිවුණා; ” වහාම මුදල් එවන්න කියලානව අංකයකින් පණිවිඩයක් එයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Ask the person directly using a number you already know",
        "si": "කලින් දන්නාඅංකයකින් ඒ පුද්ගලයාගෙන්ම විමසන්න"
      },
      {
        "en": "Send a gift card straight away",
        "si": "වහාම තෑගිකාඩ්පතක් යවන්න"
      },
      {
        "en": "Give the caller your card number",
        "si": "ඇමතුම්කරුට කාඩ්පත් අංකය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Trusted-person impersonation",
    "explanation": {
      "en": "Even messages from friends deserve checking when money is requested unexpectedly.",
      "si": "මිතුරෙකුගෙන් මෙන් පණිවිඩයක් ආවත් නො සිතූමුදල් ඉල්ලීමක් පරීක්ෂාකළ යුතුයි."
    }
  },
  {
    "id": "SC-E-12",
    "skill": "SC",
    "stage": "easy",
    "num": 12,
    "prompt": {
      "en": "An online friend asks for your bank card to prove friendship. What should you do?",
      "si": "අන්තර් ජාල මිතුරෙකුමිත්‍රත්වය පෙන්වීමට බැංකුකාඩ්පත ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Send a gift card straight away",
        "si": "වහාම තෑගිකාඩ්පතක් යවන්න"
      },
      {
        "en": "Give the caller your card number",
        "si": "ඇමතුම්කරුට කාඩ්පත් අංකය දෙන්න"
      },
      {
        "en": "Ask the person directly using a number you already know",
        "si": "කලින් දන්නාඅංකයකින් ඒ පුද්ගලයාගෙන්ම විමසන්න"
      }
    ],
    "answer": 2,
    "concept": "Trusted-person impersonation",
    "explanation": {
      "en": "Even messages from friends deserve checking when money is requested unexpectedly.",
      "si": "මිතුරෙකුගෙන් මෙන් පණිවිඩයක් ආවත් නො සිතූමුදල් ඉල්ලීමක් පරීක්ෂාකළ යුතුයි."
    }
  },
  {
    "id": "SC-E-13",
    "skill": "SC",
    "stage": "easy",
    "num": 13,
    "prompt": {
      "en": "You receive “You won a free phone” but never entered a competition. What is safest?",
      "si": "තරගයකට සහභාගීනො වූවත් නො මිලේ දුරකථනයක් දිනුවා කියලාපණිවිඩයක් එයි. ආරක්ෂිතම දේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Pay the courier fee without checking",
        "si": "පරීක්ෂාවකින් තො රව ප්‍රවාහන ගාස්තුව ගෙවන්න"
      },
      {
        "en": "Do not pay a fee for a prize you never entered",
        "si": "ඔබ ඉල්ලුම් නො කළ තෑග්ගක් වෙනුවෙන් ගාස්තුනො ගෙවන්න"
      },
      {
        "en": "Send your banking login to the organiser",
        "si": "සංවිධායකයාට බැංකුපිවිසුම් තො රතුරුදෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Prize and charity requests",
    "explanation": {
      "en": "An unexpected win is a reason to verify rather than pay.",
      "si": "නො සිතූජයග්‍රහණයක් ලැබුණො ත් ගෙවීමට පෙර තහවුරුකරන්න."
    }
  },
  {
    "id": "SC-E-14",
    "skill": "SC",
    "stage": "easy",
    "num": 14,
    "prompt": {
      "en": "An unknown page asks for a fee before giving you a prize. What should you do?",
      "si": "තෑග්ගක් ලබාදීමට පෙර නො දන්නාපිටුවක් ගාස්තුවක් ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Do not pay a fee for a prize you never entered",
        "si": "ඔබ ඉල්ලුම් නො කළ තෑග්ගක් වෙනුවෙන් ගාස්තුනො ගෙවන්න"
      },
      {
        "en": "Pay the courier fee without checking",
        "si": "පරීක්ෂාවකින් තො රව ප්‍රවාහන ගාස්තුව ගෙවන්න"
      },
      {
        "en": "Send your banking login to the organiser",
        "si": "සංවිධායකයාට බැංකුපිවිසුම් තො රතුරුදෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Prize and charity requests",
    "explanation": {
      "en": "An unexpected win is a reason to verify rather than pay.",
      "si": "නො සිතූජයග්‍රහණයක් ලැබුණො ත් ගෙවීමට පෙර තහවුරුකරන්න."
    }
  },
  {
    "id": "SC-E-15",
    "skill": "SC",
    "stage": "easy",
    "num": 15,
    "prompt": {
      "en": "A forwarded charity message asks you to send money straight away. What is safest?",
      "si": "ඉදිරියට යැවූපුණ්‍ය පණිවිඩයක් වහාම මුදල් එවන්න කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Pay the courier fee without checking",
        "si": "පරීක්ෂාවකින් තො රව ප්‍රවාහන ගාස්තුව ගෙවන්න"
      },
      {
        "en": "Send your banking login to the organiser",
        "si": "සංවිධායකයාට බැංකුපිවිසුම් තො රතුරුදෙන්න"
      },
      {
        "en": "Do not pay a fee for a prize you never entered",
        "si": "ඔබ ඉල්ලුම් නො කළ තෑග්ගක් වෙනුවෙන් ගාස්තුනො ගෙවන්න"
      }
    ],
    "answer": 2,
    "concept": "Prize and charity requests",
    "explanation": {
      "en": "An unexpected win is a reason to verify rather than pay.",
      "si": "නො සිතූජයග්‍රහණයක් ලැබුණො ත් ගෙවීමට පෙර තහවුරුකරන්න."
    }
  },
  {
    "id": "SC-H-01",
    "skill": "SC",
    "stage": "hard",
    "num": 1,
    "prompt": {
      "en": "A buyer sends a realistic bank transfer screenshot, but no payment appears in your official account. What should you do?",
      "si": "ගැනුම්කරුවෙකුසැබෑලෙස පෙනෙ න බැංකුමාරුතිර රුවක් එවයි; ඔබේ නිල ගිණුමේ මුදල් පෙන්වන්නේ නැහැ. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Release the item after seeing any payment screenshot",
        "si": "ඕනෑම ගෙවීම් තිර රුවක් දැක භාණ්ඩය ලබාදෙන්න"
      },
      {
        "en": "Move to a new chat and bypass buyer protection",
        "si": "නව චැට් එකකට ගො ස් ගැනුම්කරුආරක්ෂණය මග හරින්න"
      },
      {
        "en": "Verify payment inside the official platform; do not trust a screenshot alone",
        "si": "නිල වේදිකාව තුළ ගෙවීම තහවුරුකරන්න; තිර රුවක් පමණක් විශ්වාස නො කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Marketplace and payment",
    "explanation": {
      "en": "Screenshots and off-platform payments can be manipulated. Use independent transaction records.",
      "si": "තිර රූප සහ වේදිකාවෙන් පිටත ගෙවීම් ව් ‍යාජ කළ හැක. ස්වාධීන ගනුදෙනුසටහන් පරීක්ෂා කරන්න."
    }
  },
  {
    "id": "SC-H-02",
    "skill": "SC",
    "stage": "hard",
    "num": 2,
    "prompt": {
      "en": "A marketplace seller asks to continue a paid order on WhatsApp to avoid “extra charges”. How should you proceed?",
      "si": "වෙළෙඳ වේදිකාවේ විකුණුම්කරු අමතර ගාස්තු වැළැක්වීමට ගනුදෙනුව WhatsApp වෙත ගෙන යන්න කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Release the item after seeing any payment screenshot",
        "si": "ඕනෑම ගෙවීම් තිර රුවක් දැක භාණ්ඩය ලබාදෙන්න"
      },
      {
        "en": "Verify payment inside the official platform; do not trust a screenshot alone",
        "si": "නිල වේදිකාව තුළ ගෙවීම තහවුරුකරන්න; තිර රුවක් පමණක් විශ්වාස නො කරන්න"
      },
      {
        "en": "Move to a new chat and bypass buyer protection",
        "si": "නව චැට් එකකට ගො ස් ගැනුම්කරුආරක්ෂණය මග හරින්න"
      }
    ],
    "answer": 1,
    "concept": "Marketplace and payment",
    "explanation": {
      "en": "Screenshots and off-platform payments can be manipulated. Use independent transaction records.",
      "si": "තිර රූප සහ වේදිකාවෙන් පිටත ගෙවීම් ව් ‍යාජ කළ හැක. ස්වාධීන ගනුදෙනුසටහන් පරීක්ෂා කරන්න."
    }
  },
  {
    "id": "SC-H-03",
    "skill": "SC",
    "stage": "hard",
    "num": 3,
    "prompt": {
      "en": "An advertised laptop store has copied customer reviews and requests an irreversible transfer. What is safest?",
      "si": "ලැප්ටො ප් වෙළෙඳසැලක පිටපත් කළ පාරිභෝ ගික අදහස් ඇතිඅතර ආපසුහැරවිය නො හැකිමුදල් මාරුවක් ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Verify payment inside the official platform; do not trust a screenshot alone",
        "si": "නිල වේදිකාව තුළ ගෙවීම තහවුරුකරන්න; තිර රුවක් පමණක් විශ්වාස නො කරන්න"
      },
      {
        "en": "Release the item after seeing any payment screenshot",
        "si": "ඕනෑම ගෙවීම් තිර රුවක් දැක භාණ්ඩය ලබාදෙන්න"
      },
      {
        "en": "Move to a new chat and bypass buyer protection",
        "si": "නව චැට් එකකට ගො ස් ගැනුම්කරුආරක්ෂණය මග හරින්න"
      }
    ],
    "answer": 0,
    "concept": "Marketplace and payment",
    "explanation": {
      "en": "Screenshots and off-platform payments can be manipulated. Use independent transaction records.",
      "si": "තිර රූප සහ වේදිකාවෙන් පිටත ගෙවීම් ව් ‍යාජ කළ හැක. ස්වාධීන ගනුදෙනුසටහන් පරීක්ෂා කරන්න."
    }
  },
  {
    "id": "SC-H-04",
    "skill": "SC",
    "stage": "hard",
    "num": 4,
    "prompt": {
      "en": "A recruiter sends a polished contract and wants identity documents before you can verify the company. What is safest?",
      "si": "බඳවාගන්නෙ කුවෘත්තීය ගිවිසුමක් එවාසමාගම තහවුරුකිරීමට පෙර හැඳුනුම්පත් ඉල්ලයි. ආරක්ෂිතම දේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Assume a branded PDF proves the job is real",
        "si": "සමාගම් ලාංඡනය සහිත PDF එකක් නිසාරැකියාව සැබෑබව සිතන්න"
      },
      {
        "en": "Install remote-access software for an online interview",
        "si": "මාර්ග ගත සම්මුඛ පරීක්ෂණයට දුරස්ථ පාලන මෘදුකාංග ස්ථාපනය කරන්න"
      },
      {
        "en": "Confirm with the real company and avoid identity documents until justified",
        "si": "සැබෑසමාගමෙන් තහවුරුකර සාධාරණ හේතුවක් නැතිව හැඳුනුම්පත් පිටපත් නො යවන්න"
      }
    ],
    "answer": 2,
    "concept": "Fake jobs and fees",
    "explanation": {
      "en": "Branding, interviews and paperwork can all be imitated; independently confirm requests.",
      "si": "ලාංඡන, සම්මුඛ පරීක්ෂණ සහ ලේඛන අනුකරණය කළ හැකිනිසාස්වාධීනව තහවුරුකරන්න."
    }
  },
  {
    "id": "SC-H-05",
    "skill": "SC",
    "stage": "hard",
    "num": 5,
    "prompt": {
      "en": "A remote-work interviewer requests you install screen-sharing software and sign into your bank. What do you do?",
      "si": "දුරස්ථ රැකියාසම්මුඛ පරීක්ෂණයකදීතිර බෙදාගැනීමේ මෘදුකාංගයක් ස්ථාපනය කර බැංකුවට පිවිසෙන්න කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Assume a branded PDF proves the job is real",
        "si": "සමාගම් ලාංඡනය සහිත PDF එකක් නිසාරැකියාව සැබෑබව සිතන්න"
      },
      {
        "en": "Confirm with the real company and avoid identity documents until justified",
        "si": "සැබෑසමාගමෙන් තහවුරුකර සාධාරණ හේතුවක් නැතිව හැඳුනුම්පත් පිටපත් නො යවන්න"
      },
      {
        "en": "Install remote-access software for an online interview",
        "si": "මාර්ග ගත සම්මුඛ පරීක්ෂණයට දුරස්ථ පාලන මෘදුකාංග ස්ථාපනය කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Fake jobs and fees",
    "explanation": {
      "en": "Branding, interviews and paperwork can all be imitated; independently confirm requests.",
      "si": "ලාංඡන, සම්මුඛ පරීක්ෂණ සහ ලේඛන අනුකරණය කළ හැකිනිසාස්වාධීනව තහවුරුකරන්න."
    }
  },
  {
    "id": "SC-H-06",
    "skill": "SC",
    "stage": "hard",
    "num": 6,
    "prompt": {
      "en": "A legitimate company name is used in an email asking for a “visa processing deposit” to a private account. What is safest?",
      "si": "සැබෑසමාගමක නම භාවිත කර පෞ ද්ගලික ගිණුමකට වීසාසැකසුම් තැන්පතු ඉල්ලන ඊමේල් එකක් එයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Confirm with the real company and avoid identity documents until justified",
        "si": "සැබෑසමාගමෙන් තහවුරුකර සාධාරණ හේතුවක් නැතිව හැඳුනුම්පත් පිටපත් නො යවන්න"
      },
      {
        "en": "Assume a branded PDF proves the job is real",
        "si": "සමාගම් ලාංඡනය සහිත PDF එකක් නිසාරැකියාව සැබෑබව සිතන්න"
      },
      {
        "en": "Install remote-access software for an online interview",
        "si": "මාර්ග ගත සම්මුඛ පරීක්ෂණයට දුරස්ථ පාලන මෘදුකාංග ස්ථාපනය කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Fake jobs and fees",
    "explanation": {
      "en": "Branding, interviews and paperwork can all be imitated; independently confirm requests.",
      "si": "ලාංඡන, සම්මුඛ පරීක්ෂණ සහ ලේඛන අනුකරණය කළ හැකිනිසාස්වාධීනව තහවුරුකරන්න."
    }
  },
  {
    "id": "SC-H-07",
    "skill": "SC",
    "stage": "hard",
    "num": 7,
    "prompt": {
      "en": "An investment dashboard displays large profits but demands a new tax fee before withdrawal. What should you do?",
      "si": "ආයෝ ජන පුවරුවක විශාල ලාභ පෙන්වන නමුත් මුදල් ලබාගැනීමට නව බදුගාස්තුවක් ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Pay an extra release fee to unlock the profit",
        "si": "ලාභය ලබාගැනීමට අමතර ගාස්තුවක් ගෙවන්න"
      },
      {
        "en": "Trust account balance images shown by the promoter",
        "si": "ප්‍රචාරකයාපෙන්වන ගිණුම් ශේෂ පින්තූර විශ්වාස කරන්න"
      },
      {
        "en": "Stop further payments and seek official advice before acting",
        "si": "තවදුරටත් මුදල් යැවීම නවතාක්‍රියාකිරීමට පෙර නිල උපදෙස් ලබාගන්න"
      }
    ],
    "answer": 2,
    "concept": "Investment promises",
    "explanation": {
      "en": "Scam platforms may show invented profits and demand repeated withdrawal fees.",
      "si": "වංචාවේදිකාව් ‍යාජ ලාභ පෙන්වානැවත නැවත මුදල් ඉල්ලාසිටිය හැක."
    }
  },
  {
    "id": "SC-H-08",
    "skill": "SC",
    "stage": "hard",
    "num": 8,
    "prompt": {
      "en": "A promoter claims an investment is “Central Bank approved” but cannot show verifiable evidence. What is safest?",
      "si": "ආයෝ ජනය මහ බැංකුව අනුමත බව ප්‍රචාරකයෙකුකියන නමුත් තහවුරුකළ හැකිසාක්ෂිනැහැ. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Pay an extra release fee to unlock the profit",
        "si": "ලාභය ලබාගැනීමට අමතර ගාස්තුවක් ගෙවන්න"
      },
      {
        "en": "Stop further payments and seek official advice before acting",
        "si": "තවදුරටත් මුදල් යැවීම නවතාක්‍රියාකිරීමට පෙර නිල උපදෙස් ලබාගන්න"
      },
      {
        "en": "Trust account balance images shown by the promoter",
        "si": "ප්‍රචාරකයාපෙන්වන ගිණුම් ශේෂ පින්තූර විශ්වාස කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Investment promises",
    "explanation": {
      "en": "Scam platforms may show invented profits and demand repeated withdrawal fees.",
      "si": "වංචාවේදිකාව් ‍යාජ ලාභ පෙන්වානැවත නැවත මුදල් ඉල්ලාසිටිය හැක."
    }
  },
  {
    "id": "SC-H-09",
    "skill": "SC",
    "stage": "hard",
    "num": 9,
    "prompt": {
      "en": "An online “trading mentor” says your account is frozen unless you deposit more today. What is safest?",
      "si": "අදම තවත් මුදල් නො දැමුවො ත් ගිණුම නවතනවා කියලාඅන්තර් ජාල වෙළෙඳ උපදේශකයෙකුකියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Stop further payments and seek official advice before acting",
        "si": "තවදුරටත් මුදල් යැවීම නවතාක්‍රියාකිරීමට පෙර නිල උපදෙස් ලබාගන්න"
      },
      {
        "en": "Pay an extra release fee to unlock the profit",
        "si": "ලාභය ලබාගැනීමට අමතර ගාස්තුවක් ගෙවන්න"
      },
      {
        "en": "Trust account balance images shown by the promoter",
        "si": "ප්‍රචාරකයාපෙන්වන ගිණුම් ශේෂ පින්තූර විශ්වාස කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Investment promises",
    "explanation": {
      "en": "Scam platforms may show invented profits and demand repeated withdrawal fees.",
      "si": "වංචාවේදිකාව් ‍යාජ ලාභ පෙන්වානැවත නැවත මුදල් ඉල්ලාසිටිය හැක."
    }
  },
  {
    "id": "SC-H-10",
    "skill": "SC",
    "stage": "hard",
    "num": 10,
    "prompt": {
      "en": "You hear a convincing voice note apparently from a relative asking for a confidential transfer. What should you do?",
      "si": "ඥාතියෙකුගේ හඬ වගේ විශ්වාසදායක හඬ පණිවිඩයක් රහසිගත මුදල් මාරුවක් ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Keep the request secret and pay immediately",
        "si": "ඉල්ලීම රහසිගතව තබාවහාම ගෙවන්න"
      },
      {
        "en": "Trust a voice note as certain proof of identity",
        "si": "හඬ පණිවිඩයක් අනන්‍ය තාවයේ නිශ්චිත සාක්ෂියක් ලෙස විශ්වාස කරන්න"
      },
      {
        "en": "Independently confirm the story and do not rush a secret transfer",
        "si": "කතාව ස්වාධීනව තහවුරුකර රහසිගත හදිසිමුදල් මාරුවක් නො කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Trusted-person impersonation",
    "explanation": {
      "en": "Accounts, photographs and even audio can be manipulated; verify unusual emergencies.",
      "si": "ගිණුම්, ඡායාරූප සහ හඬ පවාවෙනස් කළ හැකිනිසාඅසාමාන්‍ය හදිසිඉල්ලීම් තහවුරු කරන්න."
    }
  },
  {
    "id": "SC-H-11",
    "skill": "SC",
    "stage": "hard",
    "num": 11,
    "prompt": {
      "en": "Someone you know online requests help via a series of small transfers that keep increasing. What is safest?",
      "si": "අන්තර් ජාලයෙන් හඳුනන කෙ නෙ ක් වැඩිවන සුළුමුදල් මාරුකිහිපයක් ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Keep the request secret and pay immediately",
        "si": "ඉල්ලීම රහසිගතව තබාවහාම ගෙවන්න"
      },
      {
        "en": "Independently confirm the story and do not rush a secret transfer",
        "si": "කතාව ස්වාධීනව තහවුරුකර රහසිගත හදිසිමුදල් මාරුවක් නො කරන්න"
      },
      {
        "en": "Trust a voice note as certain proof of identity",
        "si": "හඬ පණිවිඩයක් අනන්‍ය තාවයේ නිශ්චිත සාක්ෂියක් ලෙස විශ්වාස කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Trusted-person impersonation",
    "explanation": {
      "en": "Accounts, photographs and even audio can be manipulated; verify unusual emergencies.",
      "si": "ගිණුම්, ඡායාරූප සහ හඬ පවාවෙනස් කළ හැකිනිසාඅසාමාන්‍ය හදිසිඉල්ලීම් තහවුරු කරන්න."
    }
  },
  {
    "id": "SC-H-12",
    "skill": "SC",
    "stage": "hard",
    "num": 12,
    "prompt": {
      "en": "A family group shares a “hospital emergency” fundraiser, but no one can identify the organiser. What is safest?",
      "si": "පවුලේ කණ්ඩායමක් රෝ හල් හදිසි පරිත්‍යාගයක් බෙදාගනී; සංවිධායකයාහඳුනාගත නො හැක. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Independently confirm the story and do not rush a secret transfer",
        "si": "කතාව ස්වාධීනව තහවුරුකර රහසිගත හදිසිමුදල් මාරුවක් නො කරන්න"
      },
      {
        "en": "Keep the request secret and pay immediately",
        "si": "ඉල්ලීම රහසිගතව තබාවහාම ගෙවන්න"
      },
      {
        "en": "Trust a voice note as certain proof of identity",
        "si": "හඬ පණිවිඩයක් අනන්‍ය තාවයේ නිශ්චිත සාක්ෂියක් ලෙස විශ්වාස කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Trusted-person impersonation",
    "explanation": {
      "en": "Accounts, photographs and even audio can be manipulated; verify unusual emergencies.",
      "si": "ගිණුම්, ඡායාරූප සහ හඬ පවාවෙනස් කළ හැකිනිසාඅසාමාන්‍ය හදිසිඉල්ලීම් තහවුරු කරන්න."
    }
  },
  {
    "id": "SC-H-13",
    "skill": "SC",
    "stage": "hard",
    "num": 13,
    "prompt": {
      "en": "A charity poster for flood relief contains a QR code leading to an unfamiliar personal wallet. What should you do?",
      "si": "ගංවතුර සහන පෝ ස්ටරයක QR කේ තය නො හුරුපෞ ද්ගලික වො ලට් එකකට යො මුකරයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Trust the QR code printed on any forwarded poster",
        "si": "ඉදිරියට යැවූඕනෑම පෝ ස්ටරයක QR කේ තය විශ්වාස කරන්න"
      },
      {
        "en": "Donate to a new personal wallet because a deadline is near",
        "si": "අවසන් දිනය ළඟ නිසානව පෞ ද්ගලික වො ලට් එකකට පරිත්‍යාග කරන්න"
      },
      {
        "en": "Verify the named charity independently and use its official donation page",
        "si": "සඳහන් කළ පුණ්‍යායතනය ස්වාධීනව පරීක්ෂාකර නිල පරිත්‍යාග පිටුව භාවිත කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Prize and charity requests",
    "explanation": {
      "en": "Even real causes can be misused by fraudsters; check the recipient, not only the story.",
      "si": "සැබෑපුණ්‍ය කටයුතුපවාවංචාසඳහාභාවිත කළ හැකිනිසාකතාව පමණක් නො ව ලබන්නා පරීක්ෂාකරන්න."
    }
  },
  {
    "id": "SC-H-14",
    "skill": "SC",
    "stage": "hard",
    "num": 14,
    "prompt": {
      "en": "A “government prize” notification uses a copied seal and demands banking information within one hour. What is safest?",
      "si": "රාජ්‍ය තෑග්ග දැනුම්දීමක පිටපත් කළ මුද්‍රාවක් ඇතිඅතර පැයක් තුළ බැංකුවිස්තර ඉල්ලයි. ආරක්ෂිතම දේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Trust the QR code printed on any forwarded poster",
        "si": "ඉදිරියට යැවූඕනෑම පෝ ස්ටරයක QR කේ තය විශ්වාස කරන්න"
      },
      {
        "en": "Verify the named charity independently and use its official donation page",
        "si": "සඳහන් කළ පුණ්‍යායතනය ස්වාධීනව පරීක්ෂාකර නිල පරිත්‍යාග පිටුව භාවිත කරන්න"
      },
      {
        "en": "Donate to a new personal wallet because a deadline is near",
        "si": "අවසන් දිනය ළඟ නිසානව පෞ ද්ගලික වො ලට් එකකට පරිත්‍යාග කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Prize and charity requests",
    "explanation": {
      "en": "Even real causes can be misused by fraudsters; check the recipient, not only the story.",
      "si": "සැබෑපුණ්‍ය කටයුතුපවාවංචාසඳහාභාවිත කළ හැකිනිසාකතාව පමණක් නො ව ලබන්නා පරීක්ෂාකරන්න."
    }
  },
  {
    "id": "SC-H-15",
    "skill": "SC",
    "stage": "hard",
    "num": 15,
    "prompt": {
      "en": "A familiar charity appears in a forwarded image, but the bank account name is different. What should you do?",
      "si": "හුරුපුරුදුපුණ්‍යායතනයක නම සහිත පින්තූරයක් යැවුණත් බැංකුගිණුම් නම වෙනස්ය. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Verify the named charity independently and use its official donation page",
        "si": "සඳහන් කළ පුණ්‍යායතනය ස්වාධීනව පරීක්ෂාකර නිල පරිත්‍යාග පිටුව භාවිත කරන්න"
      },
      {
        "en": "Trust the QR code printed on any forwarded poster",
        "si": "ඉදිරියට යැවූඕනෑම පෝ ස්ටරයක QR කේ තය විශ්වාස කරන්න"
      },
      {
        "en": "Donate to a new personal wallet because a deadline is near",
        "si": "අවසන් දිනය ළඟ නිසානව පෞ ද්ගලික වො ලට් එකකට පරිත්‍යාග කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Prize and charity requests",
    "explanation": {
      "en": "Even real causes can be misused by fraudsters; check the recipient, not only the story.",
      "si": "සැබෑපුණ්‍ය කටයුතුපවාවංචාසඳහාභාවිත කළ හැකිනිසාකතාව පමණක් නො ව ලබන්නා පරීක්ෂාකරන්න. කේ ත ආරක්ෂාව තරුෂිතම බැංකුඇප් එක අරිනකො ට ඉලක්කම් හයක කේ තයක් ලැබෙනවා. මෙය ඇයටම භාවිත කිරීමටයි. ඊළඟට බැංකුවෙන් වගේ කෙ නෙ ක් කතාකර කියන්න කියනවා. ඇය එය කියන්නේ නැහැ. එක ඇතුළත් කිරීමට පෙර ඒක ඔබම ආරම්භ කළ පිවිසුමටද ගෙවීමටද අදාළද බලන්න. කේ ත රහසිගතව තබාගන්න. නො සිතූකේ ත ගැන පරිස්සම් වෙන්න. දැන් ප්‍රශ්න පහළො වක් කරමු! සීයාට කේ තයක් එනවා. මේ කේ තය ඔහුට පමණයි. නො දන්නාඅයට කියන්න එපා. කෙ නෙ ක් ඇමතුමකින් කේ තය ඉල්ලනවා. සීයා නැහැ කියනවා. කේ තය බෙදානො ගන්න. සැකයක් තිබුණො ත් නිල ඇප් එකෙ න්ම පරීක්ෂාකරන්න. දැන් ඔබට හො ඳින් තේ රුම් ගන්න පහසුප්‍රශ්න පහළො වක් තියෙනවා. මුදල් ආපසුලබාදෙනවාකියලාකෙ නෙ ක් කියනවා. නමුත් ඇප් එකේ පෙන්වන්නේ මුදල් යැවීමක්. කේ තයේ අරමුණ, මුදල සහ ලබන්නාහො ඳින් කියවන්න. පෙනෙ න ඇමතුම් අංකය පමණක් විශ්වාස කරන්න එපා. ඔබ ඉල්ලූනැතිකේ ත දිගටම ලැබෙනවානම් නිල ගිණුමෙන් පිවිසුම් සහ ආරක්ෂාව පරීක්ෂා කරන්න. අසාමාන්‍ය අනුමැතිය ප්‍රතික්ෂේප කරන්න. අවශ්‍ය නම් ගිණුම ආරක්ෂාකර නිල සහාය ගන්න. දැන් අමාරුප්‍රශ්න කරමු. ප්‍රශ්න බැංකුව"
    }
  },
  {
    "id": "OT-N-01",
    "skill": "OT",
    "stage": "normal",
    "num": 1,
    "prompt": {
      "en": "You requested to sign in to your bank app and received a six-digit OTP. Where should it be used?",
      "si": "ඔබ බැංකුඇප් එකට පිවිසීමට උත්සාහ කළ පසුඉලක්කම් හයක OTP එකක් ලැබේ . එය භාවිත කළ යුත්තේ කො තැනද?"
    },
    "options": [
      {
        "en": "Read the code aloud to anyone who asks",
        "si": "ඉල්ලන ඕනෑම කෙ නෙ කුට කේ තය හඬින් කියන්න"
      },
      {
        "en": "Use the OTP only in the official service you initiated",
        "si": "ඔබම ආරම්භ කළ නිල සේවාවේ පමණක් OTP කේ තය භාවිත කරන්න"
      },
      {
        "en": "Post the code in a group chat",
        "si": "කේ තය සමූහ චැට් එකකට දමන්න"
      }
    ],
    "answer": 1,
    "concept": "Meaning and purpose",
    "explanation": {
      "en": "An OTP is a one-time authentication code, not a detail to share with strangers.",
      "si": "යනුඑක් වරක් භාවිත කරන තහවුරුකිරීමේ කේ තයකි; නො දන්නාඅයට බෙදානො දිය යුතුයි."
    }
  },
  {
    "id": "OT-N-02",
    "skill": "OT",
    "stage": "normal",
    "num": 2,
    "prompt": {
      "en": "A shopping app sends a verification code during your own checkout. What is safest?",
      "si": "ඔබම ගෙවීම කරන අතර සාප්පුඇප් එකක් තහවුරුකිරීමේ කේ තයක් එවයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Use the OTP only in the official service you initiated",
        "si": "ඔබම ආරම්භ කළ නිල සේවාවේ පමණක් OTP කේ තය භාවිත කරන්න"
      },
      {
        "en": "Read the code aloud to anyone who asks",
        "si": "ඉල්ලන ඕනෑම කෙ නෙ කුට කේ තය හඬින් කියන්න"
      },
      {
        "en": "Post the code in a group chat",
        "si": "කේ තය සමූහ චැට් එකකට දමන්න"
      }
    ],
    "answer": 0,
    "concept": "Meaning and purpose",
    "explanation": {
      "en": "An OTP is a one-time authentication code, not a detail to share with strangers.",
      "si": "යනුඑක් වරක් භාවිත කරන තහවුරුකිරීමේ කේ තයකි; නො දන්නාඅයට බෙදානො දිය යුතුයි."
    }
  },
  {
    "id": "OT-N-03",
    "skill": "OT",
    "stage": "normal",
    "num": 3,
    "prompt": {
      "en": "An SMS says “Your code is 842913” for a login you began. What is the best use of the code?",
      "si": "ඔබ ආරම්භ කළ පිවිසුමකට ඔබේ කේ තය 842913” කියලා SMS එකක් එයි. කේ තය භාවිත කරන හො ඳම ආකාරය කුමක්ද?"
    },
    "options": [
      {
        "en": "Read the code aloud to anyone who asks",
        "si": "ඉල්ලන ඕනෑම කෙ නෙ කුට කේ තය හඬින් කියන්න"
      },
      {
        "en": "Post the code in a group chat",
        "si": "කේ තය සමූහ චැට් එකකට දමන්න"
      },
      {
        "en": "Use the OTP only in the official service you initiated",
        "si": "ඔබම ආරම්භ කළ නිල සේවාවේ පමණක් OTP කේ තය භාවිත කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Meaning and purpose",
    "explanation": {
      "en": "An OTP is a one-time authentication code, not a detail to share with strangers.",
      "si": "යනුඑක් වරක් භාවිත කරන තහවුරුකිරීමේ කේ තයකි; නො දන්නාඅයට බෙදානො දිය යුතුයි."
    }
  },
  {
    "id": "OT-N-04",
    "skill": "OT",
    "stage": "normal",
    "num": 4,
    "prompt": {
      "en": "Someone claiming to be from the bank phones and asks you to read the OTP aloud. What do you do?",
      "si": "බැංකුවෙන් කියන පුද්ගලයෙකුකතාකර OTP කේ තය හඬින් කියන්න කියයි. ඔබ කරන දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Tell the caller because they sound professional",
        "si": "ඇමතුම්කරුවෘත්තීය ලෙස කතාකරන නිසාකියන්න"
      },
      {
        "en": "Refuse to share the OTP and verify through official support OTP",
        "si": "කේ තය නො දීනිල සහාය මඟින් තහවුරුකරගන්න"
      },
      {
        "en": "Text the OTP back to the sender OTP",
        "si": "කේ තය පණිවිඩයට පිළිතුරක් ලෙස යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Calls and message requests",
    "explanation": {
      "en": "People claiming to be support staff should not ask you to disclose authentication codes.",
      "si": "සහාය සේවකයන් ලෙස කියන අයට ඔබේ තහවුරුකිරීමේ කේ ත ලබානො දෙන්න."
    }
  },
  {
    "id": "OT-N-05",
    "skill": "OT",
    "stage": "normal",
    "num": 5,
    "prompt": {
      "en": "A caller says the OTP is needed to cancel a blocked account. How should you respond?",
      "si": "අවහිර වූගිණුමක් නිදහස් කිරීමට OTP අවශ්‍ය බව ඇමතුම්කරුකියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Refuse to share the OTP and verify through official support OTP",
        "si": "කේ තය නො දීනිල සහාය මඟින් තහවුරුකරගන්න"
      },
      {
        "en": "Tell the caller because they sound professional",
        "si": "ඇමතුම්කරුවෘත්තීය ලෙස කතාකරන නිසාකියන්න"
      },
      {
        "en": "Text the OTP back to the sender OTP",
        "si": "කේ තය පණිවිඩයට පිළිතුරක් ලෙස යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Calls and message requests",
    "explanation": {
      "en": "People claiming to be support staff should not ask you to disclose authentication codes.",
      "si": "සහාය සේවකයන් ලෙස කියන අයට ඔබේ තහවුරුකිරීමේ කේ ත ලබානො දෙන්න."
    }
  },
  {
    "id": "OT-N-06",
    "skill": "OT",
    "stage": "normal",
    "num": 6,
    "prompt": {
      "en": "A chat contact says, “I am your app helper; send me your login code.” What is safest?",
      "si": "චැට් එකක මම ඇප් සහායකයා; ” ඔබේ පිවිසුම් කේ තය එවන්න කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Tell the caller because they sound professional",
        "si": "ඇමතුම්කරුවෘත්තීය ලෙස කතාකරන නිසාකියන්න"
      },
      {
        "en": "Text the OTP back to the sender OTP",
        "si": "කේ තය පණිවිඩයට පිළිතුරක් ලෙස යවන්න"
      },
      {
        "en": "Refuse to share the OTP and verify through official support OTP",
        "si": "කේ තය නො දීනිල සහාය මඟින් තහවුරුකරගන්න"
      }
    ],
    "answer": 2,
    "concept": "Calls and message requests",
    "explanation": {
      "en": "People claiming to be support staff should not ask you to disclose authentication codes.",
      "si": "සහාය සේවකයන් ලෙස කියන අයට ඔබේ තහවුරුකිරීමේ කේ ත ලබානො දෙන්න."
    }
  },
  {
    "id": "OT-N-07",
    "skill": "OT",
    "stage": "normal",
    "num": 7,
    "prompt": {
      "en": "You receive an OTP for an email account even though you did not try to log in. What should you do?",
      "si": "ඔබ පිවිසීමට උත්සාහ නො කළත් ඊමේල් ගිණුමකට OTP ලැබේ . කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Send the code to stop future messages",
        "si": "තවත් පණිවිඩ නො එන්න කේ තය යවන්න"
      },
      {
        "en": "Do not share or use it; check your account securely if concerned",
        "si": "එය නො බෙදා, නො භාවිත කර, අවශ්‍ය නම් ගිණුම ආරක්ෂිතව පරීක්ෂාකරන්න"
      },
      {
        "en": "Post it online to ask what it means",
        "si": "අර්ථ ය විමසීමට අන්තර් ජාලයේ පළ කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Unexpected codes",
    "explanation": {
      "en": "An unsolicited OTP might mean someone attempted to access an account.",
      "si": "නො සිතූ කේ තයක් කෙ නෙ කුගිණුමට පිවිසීමට උත්සාහ කර ඇතිබව දැක්විය හැක."
    }
  },
  {
    "id": "OT-N-08",
    "skill": "OT",
    "stage": "normal",
    "num": 8,
    "prompt": {
      "en": "A social-media app texts a code while your phone is in your pocket and you did nothing. What is safest?",
      "si": "ඔබ කිසිවක් නො කළත් සමාජ මාධ්‍ය ඇප් එකක කේ තයක් ඔබට SMS එකකින් එයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Do not share or use it; check your account securely if concerned",
        "si": "එය නො බෙදා, නො භාවිත කර, අවශ්‍ය නම් ගිණුම ආරක්ෂිතව පරීක්ෂාකරන්න"
      },
      {
        "en": "Send the code to stop future messages",
        "si": "තවත් පණිවිඩ නො එන්න කේ තය යවන්න"
      },
      {
        "en": "Post it online to ask what it means",
        "si": "අර්ථ ය විමසීමට අන්තර් ජාලයේ පළ කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Unexpected codes",
    "explanation": {
      "en": "An unsolicited OTP might mean someone attempted to access an account.",
      "si": "නො සිතූ කේ තයක් කෙ නෙ කුගිණුමට පිවිසීමට උත්සාහ කර ඇතිබව දැක්විය හැක."
    }
  },
  {
    "id": "OT-N-09",
    "skill": "OT",
    "stage": "normal",
    "num": 9,
    "prompt": {
      "en": "A friend asks you to forward an unexpected OTP that appeared on your phone. What do you do?",
      "si": "ඔබේ දුරකථනයට නො සිතූ OTP එකක් ලැබුණුවිට මිතුරෙකුඑය යවන්න කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Send the code to stop future messages",
        "si": "තවත් පණිවිඩ නො එන්න කේ තය යවන්න"
      },
      {
        "en": "Post it online to ask what it means",
        "si": "අර්ථ ය විමසීමට අන්තර් ජාලයේ පළ කරන්න"
      },
      {
        "en": "Do not share or use it; check your account securely if concerned",
        "si": "එය නො බෙදා, නො භාවිත කර, අවශ්‍ය නම් ගිණුම ආරක්ෂිතව පරීක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Unexpected codes",
    "explanation": {
      "en": "An unsolicited OTP might mean someone attempted to access an account.",
      "si": "නො සිතූ කේ තයක් කෙ නෙ කුගිණුමට පිවිසීමට උත්සාහ කර ඇතිබව දැක්විය හැක."
    }
  },
  {
    "id": "OT-N-10",
    "skill": "OT",
    "stage": "normal",
    "num": 10,
    "prompt": {
      "en": "Your bank OTP text says “approve Rs 25,000”, but you were only checking your balance. What do you do?",
      "si": "ඔබ ශේෂය පමණක් බැලූනමුත් බැංකු OTP “ එකේ රුපියල් 25,000 ” අනුමත කරන්න කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Approve any payment the caller mentions",
        "si": "ඇමතුම්කරුකියන ඕනෑම ගෙවීමක් අනුමත කරන්න"
      },
      {
        "en": "Read the OTP message carefully and approve only your own transaction OTP",
        "si": "පණිවිඩය හො ඳින් කියවාඔබේම ගනුදෙනුව පමණක් අනුමත කරන්න"
      },
      {
        "en": "Share the code to reverse a transaction",
        "si": "ගනුදෙනුව ආපසුහරවන්න කේ තය දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Payment and approval",
    "explanation": {
      "en": "Some codes authorise payments; confirm the purpose and amount yourself.",
      "si": "සමහර කේ ත ගෙවීම් අනුමත කරයි; අරමුණ සහ මුදල ඔබම තහවුරුකරන්න."
    }
  },
  {
    "id": "OT-N-11",
    "skill": "OT",
    "stage": "normal",
    "num": 11,
    "prompt": {
      "en": "A checkout page requests an OTP for a payment you did not start. What is safest?",
      "si": "ඔබ ආරම්භ නො කළ ගෙවීමකට වෙබ් පිටුවක් OTP ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Read the OTP message carefully and approve only your own transaction OTP",
        "si": "පණිවිඩය හො ඳින් කියවාඔබේම ගනුදෙනුව පමණක් අනුමත කරන්න"
      },
      {
        "en": "Approve any payment the caller mentions",
        "si": "ඇමතුම්කරුකියන ඕනෑම ගෙවීමක් අනුමත කරන්න"
      },
      {
        "en": "Share the code to reverse a transaction",
        "si": "ගනුදෙනුව ආපසුහරවන්න කේ තය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Payment and approval",
    "explanation": {
      "en": "Some codes authorise payments; confirm the purpose and amount yourself.",
      "si": "සමහර කේ ත ගෙවීම් අනුමත කරයි; අරමුණ සහ මුදල ඔබම තහවුරුකරන්න."
    }
  },
  {
    "id": "OT-N-12",
    "skill": "OT",
    "stage": "normal",
    "num": 12,
    "prompt": {
      "en": "A caller says, “Share the code so I can refund the wrong charge.” What should you do?",
      "si": "වැරදිගාස්තුව ආපසුලබාදීමට කේ තය කියන්න කියලාඇමතුම්කරුකියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Approve any payment the caller mentions",
        "si": "ඇමතුම්කරුකියන ඕනෑම ගෙවීමක් අනුමත කරන්න"
      },
      {
        "en": "Share the code to reverse a transaction",
        "si": "ගනුදෙනුව ආපසුහරවන්න කේ තය දෙන්න"
      },
      {
        "en": "Read the OTP message carefully and approve only your own transaction OTP",
        "si": "පණිවිඩය හො ඳින් කියවාඔබේම ගනුදෙනුව පමණක් අනුමත කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Payment and approval",
    "explanation": {
      "en": "Some codes authorise payments; confirm the purpose and amount yourself.",
      "si": "සමහර කේ ත ගෙවීම් අනුමත කරයි; අරමුණ සහ මුදල ඔබම තහවුරුකරන්න."
    }
  },
  {
    "id": "OT-N-13",
    "skill": "OT",
    "stage": "normal",
    "num": 13,
    "prompt": {
      "en": "You accidentally told an OTP to a stranger. What should you do first?",
      "si": "ඔබ වැරදීමකින් OTP එකක් නො දන්නාකෙ නෙ කුට කියාඇත. මුලින් කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Wait until money disappears",
        "si": "මුදල් නැතිවන තෙ ක් බලාසිටින්න"
      },
      {
        "en": "Contact official support immediately and secure the account",
        "si": "වහාම නිල සහාය අමතාගිණුම ආරක්ෂාකරන්න"
      },
      {
        "en": "Keep sending more codes to fix it",
        "si": "එය විසඳීමට තවත් කේ ත යවන්න"
      }
    ],
    "answer": 1,
    "concept": "After exposure and stronger protection",
    "explanation": {
      "en": "If a code was disclosed, quick action may reduce harm.",
      "si": "කේ තයක් ලබාදීඇත්නම් ඉක්මන් ක්‍රියාමාර්ග ගැනීමෙන් හානිය අඩුවිය හැක."
    }
  },
  {
    "id": "OT-N-14",
    "skill": "OT",
    "stage": "normal",
    "num": 14,
    "prompt": {
      "en": "After sharing an OTP, you notice a new login alert. What should you do? OTP",
      "si": "බෙදාදුන් පසුනව පිවිසුම් අනතුරුඇඟවීමක් ලැබේ . කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Contact official support immediately and secure the account",
        "si": "වහාම නිල සහාය අමතාගිණුම ආරක්ෂාකරන්න"
      },
      {
        "en": "Wait until money disappears",
        "si": "මුදල් නැතිවන තෙ ක් බලාසිටින්න"
      },
      {
        "en": "Keep sending more codes to fix it",
        "si": "එය විසඳීමට තවත් කේ ත යවන්න"
      }
    ],
    "answer": 0,
    "concept": "After exposure and stronger protection",
    "explanation": {
      "en": "If a code was disclosed, quick action may reduce harm.",
      "si": "කේ තයක් ලබාදීඇත්නම් ඉක්මන් ක්‍රියාමාර්ග ගැනීමෙන් හානිය අඩුවිය හැක."
    }
  },
  {
    "id": "OT-N-15",
    "skill": "OT",
    "stage": "normal",
    "num": 15,
    "prompt": {
      "en": "You suspect someone used your account after obtaining a code. What is safest?",
      "si": "කේ තයක් ලබාගෙන කෙ නෙ කුඔබේ ගිණුම භාවිත කළ බව සැකයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Wait until money disappears",
        "si": "මුදල් නැතිවන තෙ ක් බලාසිටින්න"
      },
      {
        "en": "Keep sending more codes to fix it",
        "si": "එය විසඳීමට තවත් කේ ත යවන්න"
      },
      {
        "en": "Contact official support immediately and secure the account",
        "si": "වහාම නිල සහාය අමතාගිණුම ආරක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "After exposure and stronger protection",
    "explanation": {
      "en": "If a code was disclosed, quick action may reduce harm.",
      "si": "කේ තයක් ලබාදීඇත්නම් ඉක්මන් ක්‍රියාමාර්ග ගැනීමෙන් හානිය අඩුවිය හැක."
    }
  },
  {
    "id": "OT-E-01",
    "skill": "OT",
    "stage": "easy",
    "num": 1,
    "prompt": {
      "en": "What should you do with the SMS code sent to your phone?",
      "si": "දුරකථනයට ලැබෙන SMS කේ තය ගැන කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Tell the code to the delivery rider",
        "si": "බෙදාහැරීමේ සේවකයාට කේ තය කියන්න"
      },
      {
        "en": "Share a screenshot of the code",
        "si": "කේ තයේ තිර රුවක් යවන්න"
      },
      {
        "en": "Keep the one-time code private",
        "si": "එක්වර භාවිත වන කේ තය රහසිගතව තබාගන්න"
      }
    ],
    "answer": 2,
    "concept": "Meaning and purpose",
    "explanation": {
      "en": "OTPs should only be entered where you independently started a genuine sign- in or transaction.",
      "si": "ඔබම ආරම්භ කළ සැබෑපිවිසුමකට හෝ ගනුදෙනුවකට පමණක් ඇතුළත් කරන්න."
    }
  },
  {
    "id": "OT-E-02",
    "skill": "OT",
    "stage": "easy",
    "num": 2,
    "prompt": {
      "en": "A stranger asks, “Tell me your six-digit code.” What is safest?",
      "si": "නො දන්නාකෙ නෙ ක් ඉලක්කම් හයේ කේ තය කියන්න කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Tell the code to the delivery rider",
        "si": "බෙදාහැරීමේ සේවකයාට කේ තය කියන්න"
      },
      {
        "en": "Keep the one-time code private",
        "si": "එක්වර භාවිත වන කේ තය රහසිගතව තබාගන්න"
      },
      {
        "en": "Share a screenshot of the code",
        "si": "කේ තයේ තිර රුවක් යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Meaning and purpose",
    "explanation": {
      "en": "OTPs should only be entered where you independently started a genuine sign- in or transaction.",
      "si": "ඔබම ආරම්භ කළ සැබෑපිවිසුමකට හෝ ගනුදෙනුවකට පමණක් ඇතුළත් කරන්න."
    }
  },
  {
    "id": "OT-E-03",
    "skill": "OT",
    "stage": "easy",
    "num": 3,
    "prompt": {
      "en": "You see a code in a bank message. Should you post it in a family chat?",
      "si": "බැංකුපණිවිඩයක කේ තයක් දකියි. එය පවුලේ චැට් එකට දැමිය යුතුද?"
    },
    "options": [
      {
        "en": "Keep the one-time code private",
        "si": "එක්වර භාවිත වන කේ තය රහසිගතව තබාගන්න"
      },
      {
        "en": "Tell the code to the delivery rider",
        "si": "බෙදාහැරීමේ සේවකයාට කේ තය කියන්න"
      },
      {
        "en": "Share a screenshot of the code",
        "si": "කේ තයේ තිර රුවක් යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Meaning and purpose",
    "explanation": {
      "en": "OTPs should only be entered where you independently started a genuine sign- in or transaction.",
      "si": "ඔබම ආරම්භ කළ සැබෑපිවිසුමකට හෝ ගනුදෙනුවකට පමණක් ඇතුළත් කරන්න."
    }
  },
  {
    "id": "OT-E-04",
    "skill": "OT",
    "stage": "easy",
    "num": 4,
    "prompt": {
      "en": "Someone calls and says they need your OTP. What should you say?",
      "si": "කෙ නෙ ක් කතාකර OTP අවශ්‍ය බව කියයි. ඔබ කියන්නේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Give half of the digits first",
        "si": "මුලින් අංකවලින් භාගයක් දෙන්න"
      },
      {
        "en": "Send the code to confirm your name",
        "si": "ඔබේ නම තහවුරුකිරීමට කේ තය යවන්න"
      },
      {
        "en": "Say no and end the conversation",
        "si": "එපාකියාසංවාදය නවත්වන්න"
      }
    ],
    "answer": 2,
    "concept": "Calls and message requests",
    "explanation": {
      "en": "Splitting or partially sharing an OTP is still unsafe.",
      "si": "එක කො ටස් කර හෝ අර්ධ වශයෙන් බෙදාගැනීමත් ආරක්ෂිත නො වේ"
    }
  },
  {
    "id": "OT-E-05",
    "skill": "OT",
    "stage": "easy",
    "num": 5,
    "prompt": {
      "en": "A fake support message asks for half your OTP. What do you do?",
      "si": "ව් ‍යාජ සහාය පණිවිඩයක් OTP එකේ අංක කිහිපයක් ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Give half of the digits first",
        "si": "මුලින් අංකවලින් භාගයක් දෙන්න"
      },
      {
        "en": "Say no and end the conversation",
        "si": "එපාකියාසංවාදය නවත්වන්න"
      },
      {
        "en": "Send the code to confirm your name",
        "si": "ඔබේ නම තහවුරුකිරීමට කේ තය යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Calls and message requests",
    "explanation": {
      "en": "Splitting or partially sharing an OTP is still unsafe.",
      "si": "එක කො ටස් කර හෝ අර්ධ වශයෙන් බෙදාගැනීමත් ආරක්ෂිත නො වේ"
    }
  },
  {
    "id": "OT-E-06",
    "skill": "OT",
    "stage": "easy",
    "num": 6,
    "prompt": {
      "en": "A stranger wants you to read an SMS code to prove you own a phone. What is safest?",
      "si": "දුරකථනය ඔබේ බව තහවුරුකිරීමට SMS කේ තය කියන්න නො දන්නාකෙ නෙ ක් ඉල්ලයි. ආරක්ෂිතම දේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Say no and end the conversation",
        "si": "එපාකියාසංවාදය නවත්වන්න"
      },
      {
        "en": "Give half of the digits first",
        "si": "මුලින් අංකවලින් භාගයක් දෙන්න"
      },
      {
        "en": "Send the code to confirm your name",
        "si": "ඔබේ නම තහවුරුකිරීමට කේ තය යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Calls and message requests",
    "explanation": {
      "en": "Splitting or partially sharing an OTP is still unsafe.",
      "si": "එක කො ටස් කර හෝ අර්ධ වශයෙන් බෙදාගැනීමත් ආරක්ෂිත නො වේ"
    }
  },
  {
    "id": "OT-E-07",
    "skill": "OT",
    "stage": "easy",
    "num": 7,
    "prompt": {
      "en": "You did not request a code, but one arrives. Should you send it to somebody?",
      "si": "ඔබ කේ තයක් ඉල්ලුවේ නැතත් එය ලැබේ . කෙ නෙ කුට එය යැවිය යුතුද?"
    },
    "options": [
      {
        "en": "Copy it into any link you receive",
        "si": "ලැබෙන ඕනෑම ලින්ක් එකකට එය ඇතුළත් කරන්න"
      },
      {
        "en": "Send it to friends for advice",
        "si": "උපදෙස් සඳහාමිතුරන්ට කේ තය යවන්න"
      },
      {
        "en": "Ignore requests for the code and keep it secret",
        "si": "කේ තය ඉල්ලන පණිවිඩ නො සලකාරහසිගතව තබාගන්න"
      }
    ],
    "answer": 2,
    "concept": "Unexpected codes",
    "explanation": {
      "en": "Receiving a code does not mean you must do anything with it.",
      "si": "කේ තයක් ලැබීමෙන්ම ඔබ එය භාවිත කළ යුතුබව අදහස් නො වේ"
    }
  },
  {
    "id": "OT-E-08",
    "skill": "OT",
    "stage": "easy",
    "num": 8,
    "prompt": {
      "en": "An unfamiliar website asks you to type the OTP you just received unexpectedly. What do you do?",
      "si": "නො සිතූ OTP එකක් ලැබුණුවිට නො හුරුවෙබ් අඩවියක් එය ඇතුළත් කරන්න කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Copy it into any link you receive",
        "si": "ලැබෙන ඕනෑම ලින්ක් එකකට එය ඇතුළත් කරන්න"
      },
      {
        "en": "Ignore requests for the code and keep it secret",
        "si": "කේ තය ඉල්ලන පණිවිඩ නො සලකාරහසිගතව තබාගන්න"
      },
      {
        "en": "Send it to friends for advice",
        "si": "උපදෙස් සඳහාමිතුරන්ට කේ තය යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Unexpected codes",
    "explanation": {
      "en": "Receiving a code does not mean you must do anything with it.",
      "si": "කේ තයක් ලැබීමෙන්ම ඔබ එය භාවිත කළ යුතුබව අදහස් නො වේ"
    }
  },
  {
    "id": "OT-E-09",
    "skill": "OT",
    "stage": "easy",
    "num": 9,
    "prompt": {
      "en": "An SMS says “Do not share this code”. What does that mean for you? SMS",
      "si": "එකේ මේ කේ තය බෙදානො දෙන්න කියයි. ඔබ කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Ignore requests for the code and keep it secret",
        "si": "කේ තය ඉල්ලන පණිවිඩ නො සලකාරහසිගතව තබාගන්න"
      },
      {
        "en": "Copy it into any link you receive",
        "si": "ලැබෙන ඕනෑම ලින්ක් එකකට එය ඇතුළත් කරන්න"
      },
      {
        "en": "Send it to friends for advice",
        "si": "උපදෙස් සඳහාමිතුරන්ට කේ තය යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Unexpected codes",
    "explanation": {
      "en": "Receiving a code does not mean you must do anything with it.",
      "si": "කේ තයක් ලැබීමෙන්ම ඔබ එය භාවිත කළ යුතුබව අදහස් නො වේ"
    }
  },
  {
    "id": "OT-E-10",
    "skill": "OT",
    "stage": "easy",
    "num": 10,
    "prompt": {
      "en": "An OTP requests approval for somebody else’s payment. What should you do?",
      "si": "වෙනත් කෙ නෙ කුගේ ගෙවීමක් අනුමත කරන OTP එකක් ලැබේ . කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Enter the code to make the message disappear",
        "si": "පණිවිඩය අතුරුදහන් වීමට කේ තය ඇතුළත් කරන්න"
      },
      {
        "en": "Tell the caller to complete the payment",
        "si": "ගෙවීම අවසන් කිරීමට ඇමතුම්කරුට කියන්න"
      },
      {
        "en": "Stop if the transaction is not yours",
        "si": "ගනුදෙනුව ඔබේ නො වේ නම් නවත්වන්න"
      }
    ],
    "answer": 2,
    "concept": "Payment and approval",
    "explanation": {
      "en": "Never authorise a payment you did not initiate.",
      "si": "ඔබම ආරම්භ නො කළ ගෙවීමකට අනුමැතිය නො දෙන්න."
    }
  },
  {
    "id": "OT-E-11",
    "skill": "OT",
    "stage": "easy",
    "num": 11,
    "prompt": {
      "en": "Your phone asks you to approve an unknown login. What do you do?",
      "si": "දුරකථනය නො දන්නාපිවිසුමකට අනුමැතිය ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Enter the code to make the message disappear",
        "si": "පණිවිඩය අතුරුදහන් වීමට කේ තය ඇතුළත් කරන්න"
      },
      {
        "en": "Stop if the transaction is not yours",
        "si": "ගනුදෙනුව ඔබේ නො වේ නම් නවත්වන්න"
      },
      {
        "en": "Tell the caller to complete the payment",
        "si": "ගෙවීම අවසන් කිරීමට ඇමතුම්කරුට කියන්න"
      }
    ],
    "answer": 1,
    "concept": "Payment and approval",
    "explanation": {
      "en": "Never authorise a payment you did not initiate.",
      "si": "ඔබම ආරම්භ නො කළ ගෙවීමකට අනුමැතිය නො දෙන්න."
    }
  },
  {
    "id": "OT-E-12",
    "skill": "OT",
    "stage": "easy",
    "num": 12,
    "prompt": {
      "en": "A stranger tells you a code will make money arrive in your bank. What is safest?",
      "si": "කේ තයක් දුන්නො ත් බැංකුවට මුදල් ලැබෙන බව නො දන්නාකෙ නෙ ක් කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Stop if the transaction is not yours",
        "si": "ගනුදෙනුව ඔබේ නො වේ නම් නවත්වන්න"
      },
      {
        "en": "Enter the code to make the message disappear",
        "si": "පණිවිඩය අතුරුදහන් වීමට කේ තය ඇතුළත් කරන්න"
      },
      {
        "en": "Tell the caller to complete the payment",
        "si": "ගෙවීම අවසන් කිරීමට ඇමතුම්කරුට කියන්න"
      }
    ],
    "answer": 0,
    "concept": "Payment and approval",
    "explanation": {
      "en": "Never authorise a payment you did not initiate.",
      "si": "ඔබම ආරම්භ නො කළ ගෙවීමකට අනුමැතිය නො දෙන්න."
    }
  },
  {
    "id": "OT-E-13",
    "skill": "OT",
    "stage": "easy",
    "num": 13,
    "prompt": {
      "en": "You shared a code by mistake and feel worried. Who should you contact?",
      "si": "වැරදීමකින් කේ තයක් දීදැන් බියක් දැනේ . ඔබ අමතන්නේ කාටද?"
    },
    "options": [
      {
        "en": "Delete all warnings and forget it",
        "si": "සියලුඅනතුරුඇඟවීම් මකාඅමතක කරන්න"
      },
      {
        "en": "Send your PIN as well PIN",
        "si": "අංකයත් යවන්න"
      },
      {
        "en": "Ask a trusted person to help contact the real service",
        "si": "සැබෑසේවාව අමතන්න විශ්වාසදායක කෙ නෙ කුගෙන් උදව් ගන්න"
      }
    ],
    "answer": 2,
    "concept": "After exposure and stronger protection",
    "explanation": {
      "en": "You can get help without giving anybody your passwords or verification codes.",
      "si": "මුරපද හෝ කේ ත නො දීවිශ්වාසදායක උදව් ලබාගත හැක."
    }
  },
  {
    "id": "OT-E-14",
    "skill": "OT",
    "stage": "easy",
    "num": 14,
    "prompt": {
      "en": "Your parent accidentally sends an OTP to a scammer. What is a good next step?",
      "si": "ඔබේ දෙමාපියෙකුවැරදීමකින් OTP එකක් වංචාකරුවෙකුට යවයි. ඊළඟ හො ඳ පියවර කුමක්ද?"
    },
    "options": [
      {
        "en": "Delete all warnings and forget it",
        "si": "සියලුඅනතුරුඇඟවීම් මකාඅමතක කරන්න"
      },
      {
        "en": "Ask a trusted person to help contact the real service",
        "si": "සැබෑසේවාව අමතන්න විශ්වාසදායක කෙ නෙ කුගෙන් උදව් ගන්න"
      },
      {
        "en": "Send your PIN as well PIN",
        "si": "අංකයත් යවන්න"
      }
    ],
    "answer": 1,
    "concept": "After exposure and stronger protection",
    "explanation": {
      "en": "You can get help without giving anybody your passwords or verification codes.",
      "si": "මුරපද හෝ කේ ත නො දීවිශ්වාසදායක උදව් ලබාගත හැක."
    }
  },
  {
    "id": "OT-E-15",
    "skill": "OT",
    "stage": "easy",
    "num": 15,
    "prompt": {
      "en": "You are unsure how to secure an account after revealing a code. What should you do?",
      "si": "කේ තයක් හෙළිවූපසුගිණුම ආරක්ෂාකරන්නේ කො හො මද කියලානො දනී. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Ask a trusted person to help contact the real service",
        "si": "සැබෑසේවාව අමතන්න විශ්වාසදායක කෙ නෙ කුගෙන් උදව් ගන්න"
      },
      {
        "en": "Delete all warnings and forget it",
        "si": "සියලුඅනතුරුඇඟවීම් මකාඅමතක කරන්න"
      },
      {
        "en": "Send your PIN as well PIN",
        "si": "අංකයත් යවන්න"
      }
    ],
    "answer": 0,
    "concept": "After exposure and stronger protection",
    "explanation": {
      "en": "You can get help without giving anybody your passwords or verification codes.",
      "si": "මුරපද හෝ කේ ත නො දීවිශ්වාසදායක උදව් ලබාගත හැක."
    }
  },
  {
    "id": "OT-H-01",
    "skill": "OT",
    "stage": "hard",
    "num": 1,
    "prompt": {
      "en": "A code arrives for password reset, not the login you started. What should you examine first?",
      "si": "ඔබ ආරම්භ කළ පිවිසුමට නො ව මුරපද නැවත සැකසීමට කේ තයක් ලැබේ . මුලින් පරීක්ෂාකරන්නේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Check which action generated the code before entering it",
        "si": "කේ තය ලැබුණේ කුමන ක්‍රියාවකටද කියලාඇතුළත් කිරීමට පෙර පරීක්ෂාකරන්න"
      },
      {
        "en": "Use any code on any website",
        "si": "ඕනෑම කේ තයක් ඕනෑම අඩවියක භාවිත කරන්න"
      },
      {
        "en": "Forward the code to the person who sent a link",
        "si": "ලින්ක් එක එවූකෙ නාට කේ තය යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Meaning and purpose",
    "explanation": {
      "en": "An OTP is tied to an action; entering it into the wrong place can authorise an attacker.",
      "si": "කේ තයක් විශේෂ ක්‍රියාවකට අදාළ වේ වැරදිතැනක ඇතුළත් කිරීම අවදානම් විය හැක."
    }
  },
  {
    "id": "OT-H-02",
    "skill": "OT",
    "stage": "hard",
    "num": 2,
    "prompt": {
      "en": "A banking message says the OTP approves adding a new payee. You only wanted to see your balance. What do you do?",
      "si": "බැංකු OTP එක නව මුදල් ලබන්නෙ කුඑක් කිරීමට අනුමැතිය දෙන බව කියයි; ඔබට අවශ්‍ය වූයේ ශේෂය බැලීමයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Use any code on any website",
        "si": "ඕනෑම කේ තයක් ඕනෑම අඩවියක භාවිත කරන්න"
      },
      {
        "en": "Forward the code to the person who sent a link",
        "si": "ලින්ක් එක එවූකෙ නාට කේ තය යවන්න"
      },
      {
        "en": "Check which action generated the code before entering it",
        "si": "කේ තය ලැබුණේ කුමන ක්‍රියාවකටද කියලාඇතුළත් කිරීමට පෙර පරීක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Meaning and purpose",
    "explanation": {
      "en": "An OTP is tied to an action; entering it into the wrong place can authorise an attacker.",
      "si": "කේ තයක් විශේෂ ක්‍රියාවකට අදාළ වේ වැරදිතැනක ඇතුළත් කිරීම අවදානම් විය හැක."
    }
  },
  {
    "id": "OT-H-03",
    "skill": "OT",
    "stage": "hard",
    "num": 3,
    "prompt": {
      "en": "A fake site copies your bank login screen and requests the SMS code generated by your real bank. What is safest?",
      "si": "ව් ‍යාජ අඩවියක් බැංකුපිවිසුම අනුකරණය කර සැබෑබැංකුව එවූ SMS කේ තය ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Use any code on any website",
        "si": "ඕනෑම කේ තයක් ඕනෑම අඩවියක භාවිත කරන්න"
      },
      {
        "en": "Check which action generated the code before entering it",
        "si": "කේ තය ලැබුණේ කුමන ක්‍රියාවකටද කියලාඇතුළත් කිරීමට පෙර පරීක්ෂාකරන්න"
      },
      {
        "en": "Forward the code to the person who sent a link",
        "si": "ලින්ක් එක එවූකෙ නාට කේ තය යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Meaning and purpose",
    "explanation": {
      "en": "An OTP is tied to an action; entering it into the wrong place can authorise an attacker.",
      "si": "කේ තයක් විශේෂ ක්‍රියාවකට අදාළ වේ වැරදිතැනක ඇතුළත් කිරීම අවදානම් විය හැක."
    }
  },
  {
    "id": "OT-H-04",
    "skill": "OT",
    "stage": "hard",
    "num": 4,
    "prompt": {
      "en": "A caller displays the bank’s real number on caller ID and asks for the OTP. What do you do?",
      "si": "ඇමතුම් අංකය බැංකුවේ සැබෑඅංකය ලෙස පෙනුණත් OTP ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "End the call and contact the provider using a known official route",
        "si": "ඇමතුම නවත්වාදන්නානිල ක්‍රමයකින් සේවාසපයන්නාඅමතන්න"
      },
      {
        "en": "Trust caller ID as proof it is the bank",
        "si": "පෙනෙ න ඇමතුම් අංකයම බැංකුවේ බවට සාක්ෂියක් ලෙස ගන්න"
      },
      {
        "en": "Read the OTP to avoid account suspension",
        "si": "ගිණුම අත්හිටුවීම වැළැක්වීමට OTP කියන්න"
      }
    ],
    "answer": 0,
    "concept": "Calls and message requests",
    "explanation": {
      "en": "Caller IDs can be spoofed. Independently verify account-security calls.",
      "si": "ඇමතුම් අංකය ව් ‍යාජව පෙන්විය හැක; ගිණුම් ආරක්ෂාව පිළිබඳ ඇමතුම් ස්වාධීනව තහවුරු කරන්න."
    }
  },
  {
    "id": "OT-H-05",
    "skill": "OT",
    "stage": "hard",
    "num": 5,
    "prompt": {
      "en": "Someone claims they can reverse a fraudulent transfer if you read them your verification code. What is safest?",
      "si": "තහවුරුකිරීමේ කේ තය කියන්නේ නම් වංචාගනුදෙනුව ආපසුහැරවිය හැකිබව කෙ නෙ ක් කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Trust caller ID as proof it is the bank",
        "si": "පෙනෙ න ඇමතුම් අංකයම බැංකුවේ බවට සාක්ෂියක් ලෙස ගන්න"
      },
      {
        "en": "Read the OTP to avoid account suspension",
        "si": "ගිණුම අත්හිටුවීම වැළැක්වීමට OTP කියන්න"
      },
      {
        "en": "End the call and contact the provider using a known official route",
        "si": "ඇමතුම නවත්වාදන්නානිල ක්‍රමයකින් සේවාසපයන්නාඅමතන්න"
      }
    ],
    "answer": 2,
    "concept": "Calls and message requests",
    "explanation": {
      "en": "Caller IDs can be spoofed. Independently verify account-security calls.",
      "si": "ඇමතුම් අංකය ව් ‍යාජව පෙන්විය හැක; ගිණුම් ආරක්ෂාව පිළිබඳ ඇමතුම් ස්වාධීනව තහවුරු කරන්න."
    }
  },
  {
    "id": "OT-H-06",
    "skill": "OT",
    "stage": "hard",
    "num": 6,
    "prompt": {
      "en": "A polite support agent insists on hearing the final two OTP digits only. What should you do?",
      "si": "කරුණාවන්ත සහාය සේවකයෙකු OTP එකේ අවසාන අංක දෙක පමණක් ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Trust caller ID as proof it is the bank",
        "si": "පෙනෙ න ඇමතුම් අංකයම බැංකුවේ බවට සාක්ෂියක් ලෙස ගන්න"
      },
      {
        "en": "End the call and contact the provider using a known official route",
        "si": "ඇමතුම නවත්වාදන්නානිල ක්‍රමයකින් සේවාසපයන්නාඅමතන්න"
      },
      {
        "en": "Read the OTP to avoid account suspension",
        "si": "ගිණුම අත්හිටුවීම වැළැක්වීමට OTP කියන්න"
      }
    ],
    "answer": 1,
    "concept": "Calls and message requests",
    "explanation": {
      "en": "Caller IDs can be spoofed. Independently verify account-security calls.",
      "si": "ඇමතුම් අංකය ව් ‍යාජව පෙන්විය හැක; ගිණුම් ආරක්ෂාව පිළිබඳ ඇමතුම් ස්වාධීනව තහවුරු කරන්න."
    }
  },
  {
    "id": "OT-H-07",
    "skill": "OT",
    "stage": "hard",
    "num": 7,
    "prompt": {
      "en": "You receive five unsolicited sign-in codes overnight. What should you investigate?",
      "si": "රාත්‍රියේ ඔබ ඉල්ලූනැතිපිවිසුම් කේ ත පහක් ලැබේ . පරීක්ෂාකළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Review recent sign-ins and secure the account via the official app",
        "si": "නිල ඇප් එකෙ න් මෑත පිවිසුම් පරීක්ෂාකර ගිණුම ආරක්ෂාකරන්න"
      },
      {
        "en": "Assume the codes guarantee your account is safe",
        "si": "කේ ත ලැබෙන නිසාගිණුම නියත ලෙස ආරක්ෂිතයිකියාසිතන්න"
      },
      {
        "en": "Reply with the code to cancel the attempt",
        "si": "උත්සාහය අවලංගුකිරීමට කේ තය පිළිතුරක් ලෙස යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Unexpected codes",
    "explanation": {
      "en": "Repeated unexpected codes warrant a check of account security and recovery methods.",
      "si": "නැවත නැවත නො සිතූකේ ත ලැබේ නම් ගිණුම් ආරක්ෂාව සහ ප්‍රතිසාධන ක්‍රම පරීක්ෂා කරන්න."
    }
  },
  {
    "id": "OT-H-08",
    "skill": "OT",
    "stage": "hard",
    "num": 8,
    "prompt": {
      "en": "A code arrives for an account tied to an old phone number. You did not request it. What is safest?",
      "si": "පරණ දුරකථන අංකයකට සම්බන්ධ ගිණුමකට ඔබ ඉල්ලූනැතිකේ තයක් ලැබේ . ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Assume the codes guarantee your account is safe",
        "si": "කේ ත ලැබෙන නිසාගිණුම නියත ලෙස ආරක්ෂිතයිකියාසිතන්න"
      },
      {
        "en": "Reply with the code to cancel the attempt",
        "si": "උත්සාහය අවලංගුකිරීමට කේ තය පිළිතුරක් ලෙස යවන්න"
      },
      {
        "en": "Review recent sign-ins and secure the account via the official app",
        "si": "නිල ඇප් එකෙ න් මෑත පිවිසුම් පරීක්ෂාකර ගිණුම ආරක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Unexpected codes",
    "explanation": {
      "en": "Repeated unexpected codes warrant a check of account security and recovery methods.",
      "si": "නැවත නැවත නො සිතූකේ ත ලැබේ නම් ගිණුම් ආරක්ෂාව සහ ප්‍රතිසාධන ක්‍රම පරීක්ෂා කරන්න."
    }
  },
  {
    "id": "OT-H-09",
    "skill": "OT",
    "stage": "hard",
    "num": 9,
    "prompt": {
      "en": "You repeatedly receive OTPs while your email account shows unfamiliar sessions. What should you do?",
      "si": "අමුතුපිවිසුම් සැසිපෙනෙ න අතර ඊමේල් OTP නැවත නැවත ලැබේ . කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Assume the codes guarantee your account is safe",
        "si": "කේ ත ලැබෙන නිසාගිණුම නියත ලෙස ආරක්ෂිතයිකියාසිතන්න"
      },
      {
        "en": "Review recent sign-ins and secure the account via the official app",
        "si": "නිල ඇප් එකෙ න් මෑත පිවිසුම් පරීක්ෂාකර ගිණුම ආරක්ෂාකරන්න"
      },
      {
        "en": "Reply with the code to cancel the attempt",
        "si": "උත්සාහය අවලංගුකිරීමට කේ තය පිළිතුරක් ලෙස යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Unexpected codes",
    "explanation": {
      "en": "Repeated unexpected codes warrant a check of account security and recovery methods.",
      "si": "නැවත නැවත නො සිතූකේ ත ලැබේ නම් ගිණුම් ආරක්ෂාව සහ ප්‍රතිසාධන ක්‍රම පරීක්ෂා කරන්න."
    }
  },
  {
    "id": "OT-H-10",
    "skill": "OT",
    "stage": "hard",
    "num": 10,
    "prompt": {
      "en": "An approval request displays a different merchant and amount from the purchase you started. What is safest?",
      "si": "ඔබ ආරම්භ කළ මිලදීගැනීමට වඩාවෙනත් වෙළෙන්දෙකුසහ මුදලක් අනුමැතියේ පෙනේ . ආරක්ෂිතම දේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Reject the approval and contact your bank through official channels",
        "si": "අනුමැතිය ප්‍රතික්ෂේප කර නිල ක්‍රමයකින් බැංකුව අමතන්න"
      },
      {
        "en": "Confirm because the amount is small",
        "si": "මුදල සුළුනිසාතහවුරුකරන්න"
      },
      {
        "en": "Share a code with a purported refund officer",
        "si": "මුදල් ආපසුදෙන්නෙ කුලෙස කියන කෙ නාට කේ තය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Payment and approval",
    "explanation": {
      "en": "Fraudulent prompts can be disguised as refunds or reversals; examine the action.",
      "si": "ව් ‍යාජ අනුමත කිරීම් මුදල් ආපසුදෙන ලෙස පෙන්විය හැක; ක්‍රියාව හො ඳින් පරීක්ෂාකරන්න."
    }
  },
  {
    "id": "OT-H-11",
    "skill": "OT",
    "stage": "hard",
    "num": 11,
    "prompt": {
      "en": "A caller describes an “incoming refund”, but the bank app asks to approve an outgoing transfer. What do you do?",
      "si": "ඇමතුම්කරු මුදල් ආපසුලැබීමක් කියන නමුත් බැංකුඇප් එක පිටතට මුදල් යැවීම අනුමත කරන්න කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Confirm because the amount is small",
        "si": "මුදල සුළුනිසාතහවුරුකරන්න"
      },
      {
        "en": "Share a code with a purported refund officer",
        "si": "මුදල් ආපසුදෙන්නෙ කුලෙස කියන කෙ නාට කේ තය දෙන්න"
      },
      {
        "en": "Reject the approval and contact your bank through official channels",
        "si": "අනුමැතිය ප්‍රතික්ෂේප කර නිල ක්‍රමයකින් බැංකුව අමතන්න"
      }
    ],
    "answer": 2,
    "concept": "Payment and approval",
    "explanation": {
      "en": "Fraudulent prompts can be disguised as refunds or reversals; examine the action.",
      "si": "ව් ‍යාජ අනුමත කිරීම් මුදල් ආපසුදෙන ලෙස පෙන්විය හැක; ක්‍රියාව හො ඳින් පරීක්ෂාකරන්න."
    }
  },
  {
    "id": "OT-H-12",
    "skill": "OT",
    "stage": "hard",
    "num": 12,
    "prompt": {
      "en": "You are told to approve a notification to “decline” a fraudulent purchase. What is safest?",
      "si": "වංචාමිලදීගැනීමක් ප්‍රතික්ෂේප කිරීමට අනුමැතිය ඔබන්න කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Confirm because the amount is small",
        "si": "මුදල සුළුනිසාතහවුරුකරන්න"
      },
      {
        "en": "Reject the approval and contact your bank through official channels",
        "si": "අනුමැතිය ප්‍රතික්ෂේප කර නිල ක්‍රමයකින් බැංකුව අමතන්න"
      },
      {
        "en": "Share a code with a purported refund officer",
        "si": "මුදල් ආපසුදෙන්නෙ කුලෙස කියන කෙ නාට කේ තය දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Payment and approval",
    "explanation": {
      "en": "Fraudulent prompts can be disguised as refunds or reversals; examine the action.",
      "si": "ව් ‍යාජ අනුමත කිරීම් මුදල් ආපසුදෙන ලෙස පෙන්විය හැක; ක්‍රියාව හො ඳින් පරීක්ෂාකරන්න."
    }
  },
  {
    "id": "OT-H-13",
    "skill": "OT",
    "stage": "hard",
    "num": 13,
    "prompt": {
      "en": "After giving away an OTP, your email recovery address has changed. What should you do? OTP",
      "si": "දුන් පසුඊමේල් ප්‍රතිසාධන ලිපිනය වෙනස් වීඇත. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Revoke unfamiliar sessions and reset credentials through the official account",
        "si": "නිල ගිණුමෙන් නො හඳුනන සැසිඅවසන් කර පිවිසුම් තො රතුරුවෙනස් කරන්න"
      },
      {
        "en": "Trust the attacker’s account-recovery link",
        "si": "ප්‍රහාරකයාදෙන ප්‍රතිසාධන ලින්ක් විශ්වාස කරන්න"
      },
      {
        "en": "Continue using the same compromised sessions",
        "si": "අනවසරයෙන් පිවිසිසැසිඑලෙසම තබන්න"
      }
    ],
    "answer": 0,
    "concept": "After exposure and stronger protection",
    "explanation": {
      "en": "After possible account takeover, secure sign-ins, recovery settings and linked devices.",
      "si": "ගිණුමක් අත්පත් කරගත් බව සැක නම් පිවිසුම්, ප්‍රතිසාධන සැකසුම් සහ සම්බන්ධිත උපාංග ආරක්ෂාකරන්න."
    }
  },
  {
    "id": "OT-H-14",
    "skill": "OT",
    "stage": "hard",
    "num": 14,
    "prompt": {
      "en": "A stranger has used your SMS code to register a messaging app on another device. What should you do?",
      "si": "නො දන්නාකෙ නෙ ක් ඔබේ SMS කේ තය භාවිත කර පණිවිඩ ඇප් එක වෙනත් උපාංගයක ලියාපදිංචිකර ඇත. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Trust the attacker’s account-recovery link",
        "si": "ප්‍රහාරකයාදෙන ප්‍රතිසාධන ලින්ක් විශ්වාස කරන්න"
      },
      {
        "en": "Continue using the same compromised sessions",
        "si": "අනවසරයෙන් පිවිසිසැසිඑලෙසම තබන්න"
      },
      {
        "en": "Revoke unfamiliar sessions and reset credentials through the official account",
        "si": "නිල ගිණුමෙන් නො හඳුනන සැසිඅවසන් කර පිවිසුම් තො රතුරුවෙනස් කරන්න"
      }
    ],
    "answer": 2,
    "concept": "After exposure and stronger protection",
    "explanation": {
      "en": "After possible account takeover, secure sign-ins, recovery settings and linked devices.",
      "si": "ගිණුමක් අත්පත් කරගත් බව සැක නම් පිවිසුම්, ප්‍රතිසාධන සැකසුම් සහ සම්බන්ධිත උපාංග ආරක්ෂාකරන්න."
    }
  },
  {
    "id": "OT-H-15",
    "skill": "OT",
    "stage": "hard",
    "num": 15,
    "prompt": {
      "en": "You shared an OTP and now see unknown sessions in a wallet app. What is the safest response? OTP",
      "si": "එක බෙදාදුන් පසුවො ලට් ඇප් එකේ නො දන්නාසැසිපෙනේ . ආරක්ෂිතම ක්‍රියාව කුමක්ද?"
    },
    "options": [
      {
        "en": "Trust the attacker’s account-recovery link",
        "si": "ප්‍රහාරකයාදෙන ප්‍රතිසාධන ලින්ක් විශ්වාස කරන්න"
      },
      {
        "en": "Revoke unfamiliar sessions and reset credentials through the official account",
        "si": "නිල ගිණුමෙන් නො හඳුනන සැසිඅවසන් කර පිවිසුම් තො රතුරුවෙනස් කරන්න"
      },
      {
        "en": "Continue using the same compromised sessions",
        "si": "අනවසරයෙන් පිවිසිසැසිඑලෙසම තබන්න"
      }
    ],
    "answer": 1,
    "concept": "After exposure and stronger protection",
    "explanation": {
      "en": "After possible account takeover, secure sign-ins, recovery settings and linked devices.",
      "si": "ගිණුමක් අත්පත් කරගත් බව සැක නම් පිවිසුම්, ප්‍රතිසාධන සැකසුම් සහ සම්බන්ධිත උපාංග ආරක්ෂාකරන්න. මුරපද ආරක්ෂාව රවීසාප්පු, ඊමේල් සහ සමාජ මාධ්‍ය ගිණුම් තුනටම එකම කෙ ටිමුරපදය භාවිත කරනවා. එක් වෙබ් අඩවියක දත්ත කඩ වුණො ත් ඒ මුරපදයෙන් අනෙ ක් ගිණුම්වලටත් උත්සාහ කළ හැක. වෙනස් ශක්තිමත් මුරපද, විශ්වාසදායක කළමනාකරුවෙක් සහ හැකිනම් හෝ දෙපියවර තහවුරුකිරීම භාවිත කරන්න. රවීදැන් තම ගිණුම් වඩාහො ඳින් ආරක්ෂාකරනවා. ඔබත් ප්‍රශ්න පහළො වෙන් ඉගෙනගත් දේ පරීක්ෂාකරන්න. නිර්මලානැන්දා 123456 මුරපදය ලෙස තෝ රනවා. ඒක අනුමාන කිරීමට ඉතාපහසුයි. දිගුවෙනස් මුර වාක්‍ය යක් තෝ රන්න. පෞ ද්ගලික නම හෝ උපන්දිනය භාවිත නො කරන්න. මුරපද රහසිගතව තබන්න. දුරකථනය අගුලුදමන්න. අවශ්‍ය නම් මුරපද කළමනාකරුවෙක් භාවිත කරන්න. දැන් හො ඳින් පුහුණුවීමට පහසුප්‍රශ්න පහළො වකට උත්තර දෙමු. මුරපදය දිගුවුණත් අඩවිතුනක එකම එක භාවිත කළො ත් කඩවීමකින් අවදානම වැඩිවෙනවා. බො හෝ උත්සාහවලට වඩාප්‍රතිරෝ ධීයි. නො හැකිතැන්වල වෙනස් මුරපදයක් සහ දෙපියවර තහවුරුකිරීම යො දාගන්න. පරණ ප්‍රතිසාධන ඊමේල් සහ නො දන්නාපිවිසිඋපාංගත් පරීක්ෂාකරන්න. මුරපදය පමණක් නො ව මුළුගිණුමේ ආරක්ෂාවම සලකාබලන්න. දැන් අමාරුඅවස්ථාපරීක්ෂා කරමු. ප්‍රශ්න බැංකුව"
    }
  },
  {
    "id": "PW-N-01",
    "skill": "PW",
    "stage": "normal",
    "num": 1,
    "prompt": {
      "en": "You are creating a new email account. Which password approach is safest?",
      "si": "ඔබ නව ඊමේල් ගිණුමක් සාදයි. වඩාත් ආරක්ෂිත මුරපද ක්‍රමය කුමක්ද?"
    },
    "options": [
      {
        "en": "Create a long, unique password or passphrase",
        "si": "දිගු, වෙනස් මුරපදයක් හෝ මුර වාක්‍ය ඛණ්ඩයක් සාදන්න"
      },
      {
        "en": "Use your birthday and first name",
        "si": "උපන්දිනය සහ මුල් නම භාවිත කරන්න"
      },
      {
        "en": "Use 123456 for convenience",
        "si": "පහසුවට 123456 භාවිත කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Strong unique passwords",
    "explanation": {
      "en": "Length and uniqueness help protect accounts; personal details are easy to guess.",
      "si": "දිග සහ අනන්‍ය භාවය ගිණුම් ආරක්ෂාකරයි; පෞ ද්ගලික විස්තර අනුමාන කිරීම පහසුයි."
    }
  },
  {
    "id": "PW-N-02",
    "skill": "PW",
    "stage": "normal",
    "num": 2,
    "prompt": {
      "en": "A bank asks you to set a new password. Which strategy should you choose?",
      "si": "බැංකුව නව මුරපදයක් තෝ රන්න කියයි. කුමන ක්‍රමය තෝ රාගත යුතුද?"
    },
    "options": [
      {
        "en": "Use your birthday and first name",
        "si": "උපන්දිනය සහ මුල් නම භාවිත කරන්න"
      },
      {
        "en": "Use 123456 for convenience",
        "si": "පහසුවට 123456 භාවිත කරන්න"
      },
      {
        "en": "Create a long, unique password or passphrase",
        "si": "දිගු, වෙනස් මුරපදයක් හෝ මුර වාක්‍ය ඛණ්ඩයක් සාදන්න"
      }
    ],
    "answer": 2,
    "concept": "Strong unique passwords",
    "explanation": {
      "en": "Length and uniqueness help protect accounts; personal details are easy to guess.",
      "si": "දිග සහ අනන්‍ය භාවය ගිණුම් ආරක්ෂාකරයි; පෞ ද්ගලික විස්තර අනුමාන කිරීම පහසුයි."
    }
  },
  {
    "id": "PW-N-03",
    "skill": "PW",
    "stage": "normal",
    "num": 3,
    "prompt": {
      "en": "Your name and birthday are on social media. How should you create an account password?",
      "si": "ඔබේ නම සහ උපන්දිනය සමාජ මාධ්‍ය යේ ඇත. ගිණුමකට මුරපදයක් සාදාගන්නේ කො හො මද?"
    },
    "options": [
      {
        "en": "Use your birthday and first name",
        "si": "උපන්දිනය සහ මුල් නම භාවිත කරන්න"
      },
      {
        "en": "Create a long, unique password or passphrase",
        "si": "දිගු, වෙනස් මුරපදයක් හෝ මුර වාක්‍ය ඛණ්ඩයක් සාදන්න"
      },
      {
        "en": "Use 123456 for convenience",
        "si": "පහසුවට 123456 භාවිත කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Strong unique passwords",
    "explanation": {
      "en": "Length and uniqueness help protect accounts; personal details are easy to guess.",
      "si": "දිග සහ අනන්‍ය භාවය ගිණුම් ආරක්ෂාකරයි; පෞ ද්ගලික විස්තර අනුමාන කිරීම පහසුයි."
    }
  },
  {
    "id": "PW-N-04",
    "skill": "PW",
    "stage": "normal",
    "num": 4,
    "prompt": {
      "en": "You used the same password for email and shopping, and the shop reports a breach. What should you do?",
      "si": "ඊමේල් සහ සාප්පුගිණුමට එකම මුරපදය භාවිත කළ අතර සාප්පුසේවාව කඩ වීඇත. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Change any reused passwords and secure affected accounts",
        "si": "නැවත භාවිත කළ මුරපද වෙනස් කර අදාළ ගිණුම් ආරක්ෂාකරන්න"
      },
      {
        "en": "Keep one password because it is easy",
        "si": "පහසුනිසාඑකම මුරපදය තබන්න"
      },
      {
        "en": "Send it to a friend for safekeeping",
        "si": "ආරක්ෂාවට මිතුරෙකුට මුරපදය යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Reuse and breaches",
    "explanation": {
      "en": "A stolen password may be tried on your other accounts if reused.",
      "si": "සො රකම් වූමුරපදයක් වෙනත් ගිණුම්වලටත් උත්සාහ කළ හැක."
    }
  },
  {
    "id": "PW-N-05",
    "skill": "PW",
    "stage": "normal",
    "num": 5,
    "prompt": {
      "en": "Your social-media password is also used for online banking. What is safest?",
      "si": "සමාජ මාධ්‍ය මුරපදයම අන්තර් ජාල බැංකුවටත් භාවිත කරයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Keep one password because it is easy",
        "si": "පහසුනිසාඑකම මුරපදය තබන්න"
      },
      {
        "en": "Send it to a friend for safekeeping",
        "si": "ආරක්ෂාවට මිතුරෙකුට මුරපදය යවන්න"
      },
      {
        "en": "Change any reused passwords and secure affected accounts",
        "si": "නැවත භාවිත කළ මුරපද වෙනස් කර අදාළ ගිණුම් ආරක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Reuse and breaches",
    "explanation": {
      "en": "A stolen password may be tried on your other accounts if reused.",
      "si": "සො රකම් වූමුරපදයක් වෙනත් ගිණුම්වලටත් උත්සාහ කළ හැක."
    }
  },
  {
    "id": "PW-N-06",
    "skill": "PW",
    "stage": "normal",
    "num": 6,
    "prompt": {
      "en": "A leaked-password warning appears for a password used on several websites. What should you do?",
      "si": "වෙබ් අඩවිකිහිපයක භාවිත කළ මුරපදයක් හෙළිවීඇතිබව අනතුරුඇඟවීමක් එයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Keep one password because it is easy",
        "si": "පහසුනිසාඑකම මුරපදය තබන්න"
      },
      {
        "en": "Change any reused passwords and secure affected accounts",
        "si": "නැවත භාවිත කළ මුරපද වෙනස් කර අදාළ ගිණුම් ආරක්ෂාකරන්න"
      },
      {
        "en": "Send it to a friend for safekeeping",
        "si": "ආරක්ෂාවට මිතුරෙකුට මුරපදය යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Reuse and breaches",
    "explanation": {
      "en": "A stolen password may be tried on your other accounts if reused.",
      "si": "සො රකම් වූමුරපදයක් වෙනත් ගිණුම්වලටත් උත්සාහ කළ හැක."
    }
  },
  {
    "id": "PW-N-07",
    "skill": "PW",
    "stage": "normal",
    "num": 7,
    "prompt": {
      "en": "You struggle to remember many long passwords. What tool could help?",
      "si": "දිග මුරපද බො හො මයක් මතක තබාගැනීම අපහසුයි. උපකාරීවන මෙවලම කුමක්ද?"
    },
    "options": [
      {
        "en": "Use a reputable password manager to store unique passwords",
        "si": "වෙනස් මුරපද තබාගැනීමට විශ්වාසදායක මුරපද කළමනාකරුවෙකුභාවිත කරන්න"
      },
      {
        "en": "Keep all passwords in public notes",
        "si": "සියලුමුරපද ප්‍රසිද්ධ සටහන්වල තබන්න"
      },
      {
        "en": "Send passwords in a group chat",
        "si": "මුරපද සමූහ චැට් එකකට යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Password manager",
    "explanation": {
      "en": "A password manager helps create and store unique strong passwords.",
      "si": "මුරපද කළමනාකරුවෙකුශක්තිමත් වෙනස් මුරපද සාදන්න සහ තබාගන්න උපකාරීවේ"
    }
  },
  {
    "id": "PW-N-08",
    "skill": "PW",
    "stage": "normal",
    "num": 8,
    "prompt": {
      "en": "You need a unique password for a new shopping account. How should you keep it?",
      "si": "නව සාප්පුගිණුමට වෙනස් මුරපදයක් අවශ්‍ය යි. එය තබාගන්නේ කො හො මද?"
    },
    "options": [
      {
        "en": "Keep all passwords in public notes",
        "si": "සියලුමුරපද ප්‍රසිද්ධ සටහන්වල තබන්න"
      },
      {
        "en": "Send passwords in a group chat",
        "si": "මුරපද සමූහ චැට් එකකට යවන්න"
      },
      {
        "en": "Use a reputable password manager to store unique passwords",
        "si": "වෙනස් මුරපද තබාගැනීමට විශ්වාසදායක මුරපද කළමනාකරුවෙකුභාවිත කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Password manager",
    "explanation": {
      "en": "A password manager helps create and store unique strong passwords.",
      "si": "මුරපද කළමනාකරුවෙකුශක්තිමත් වෙනස් මුරපද සාදන්න සහ තබාගන්න උපකාරීවේ"
    }
  },
  {
    "id": "PW-N-09",
    "skill": "PW",
    "stage": "normal",
    "num": 9,
    "prompt": {
      "en": "Someone suggests saving passwords in a public notes page. What is a safer approach?",
      "si": "මුරපද ප්‍රසිද්ධ සටහන් පිටුවක තබන්න කෙ නෙ ක් යෝ ජනාකරයි. වඩාආරක්ෂිත ක්‍රමය කුමක්ද?"
    },
    "options": [
      {
        "en": "Keep all passwords in public notes",
        "si": "සියලුමුරපද ප්‍රසිද්ධ සටහන්වල තබන්න"
      },
      {
        "en": "Use a reputable password manager to store unique passwords",
        "si": "වෙනස් මුරපද තබාගැනීමට විශ්වාසදායක මුරපද කළමනාකරුවෙකුභාවිත කරන්න"
      },
      {
        "en": "Send passwords in a group chat",
        "si": "මුරපද සමූහ චැට් එකකට යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Password manager",
    "explanation": {
      "en": "A password manager helps create and store unique strong passwords.",
      "si": "මුරපද කළමනාකරුවෙකුශක්තිමත් වෙනස් මුරපද සාදන්න සහ තබාගන්න උපකාරීවේ"
    }
  },
  {
    "id": "PW-N-10",
    "skill": "PW",
    "stage": "normal",
    "num": 10,
    "prompt": {
      "en": "Your email offers two-step verification. What should you do?",
      "si": "ඔබේ ඊමේල් සේවාව දෙපියවර තහවුරුකිරීම ලබාදෙයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Enable two-step verification or a passkey when offered",
        "si": "ලැබෙන විට දෙපියවර තහවුරුකිරීම හෝ passkey සක්‍රිය කරන්න"
      },
      {
        "en": "Turn off account alerts",
        "si": "ගිණුම් අනතුරුඇඟවීම් නවත්වන්න"
      },
      {
        "en": "Share backup codes in a message",
        "si": "උපස්ථ කේ ත පණිවිඩයක යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Second step and passkeys",
    "explanation": {
      "en": "Additional authentication makes stolen passwords less useful to attackers.",
      "si": "අමතර තහවුරුකිරීමෙන් සො රකම් වූමුරපදයක් පමණක් ප්‍රහාරකයාට ප්‍රමාණවත් නො වේ"
    }
  },
  {
    "id": "PW-N-11",
    "skill": "PW",
    "stage": "normal",
    "num": 11,
    "prompt": {
      "en": "A site offers a passkey instead of a password. What is a sensible choice?",
      "si": "වෙබ් අඩවියක් මුරපදයක් වෙනුවට passkey ලබාදෙයි. සුදුසුතේ රීම කුමක්ද?"
    },
    "options": [
      {
        "en": "Turn off account alerts",
        "si": "ගිණුම් අනතුරුඇඟවීම් නවත්වන්න"
      },
      {
        "en": "Share backup codes in a message",
        "si": "උපස්ථ කේ ත පණිවිඩයක යවන්න"
      },
      {
        "en": "Enable two-step verification or a passkey when offered",
        "si": "ලැබෙන විට දෙපියවර තහවුරුකිරීම හෝ passkey සක්‍රිය කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Second step and passkeys",
    "explanation": {
      "en": "Additional authentication makes stolen passwords less useful to attackers.",
      "si": "අමතර තහවුරුකිරීමෙන් සො රකම් වූමුරපදයක් පමණක් ප්‍රහාරකයාට ප්‍රමාණවත් නො වේ"
    }
  },
  {
    "id": "PW-N-12",
    "skill": "PW",
    "stage": "normal",
    "num": 12,
    "prompt": {
      "en": "Your banking app lets you turn on an extra sign-in step. What should you choose?",
      "si": "බැංකුඇප් එක අමතර පිවිසුම් පියවරක් සක්‍රිය කිරීමට ඉඩ දෙයි. කුමක් තෝ රාගත යුතුද?"
    },
    "options": [
      {
        "en": "Turn off account alerts",
        "si": "ගිණුම් අනතුරුඇඟවීම් නවත්වන්න"
      },
      {
        "en": "Enable two-step verification or a passkey when offered",
        "si": "ලැබෙන විට දෙපියවර තහවුරුකිරීම හෝ passkey සක්‍රිය කරන්න"
      },
      {
        "en": "Share backup codes in a message",
        "si": "උපස්ථ කේ ත පණිවිඩයක යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Second step and passkeys",
    "explanation": {
      "en": "Additional authentication makes stolen passwords less useful to attackers.",
      "si": "අමතර තහවුරුකිරීමෙන් සො රකම් වූමුරපදයක් පමණක් ප්‍රහාරකයාට ප්‍රමාණවත් නො වේ"
    }
  },
  {
    "id": "PW-N-13",
    "skill": "PW",
    "stage": "normal",
    "num": 13,
    "prompt": {
      "en": "You lose a phone used to access email. What account details should you check?",
      "si": "ඊමේල් සඳහාභාවිත කළ දුරකථනය නැතිවේ . කුමන ගිණුම් සැකසුම් පරීක්ෂාකළ යුතුද?"
    },
    "options": [
      {
        "en": "Secure your device and update account recovery settings",
        "si": "උපාංගය ආරක්ෂාකර ගිණුමේ ප්‍රතිසාධන සැකසුම් යාවත්කාලීන කරන්න"
      },
      {
        "en": "Give your recovery answers to a stranger",
        "si": "ප්‍රතිසාධන පිළිතුරුනො දන්නාකෙ නෙ කුට දෙන්න"
      },
      {
        "en": "Leave the device unlocked in public",
        "si": "පො දුතැනක උපාංගය අගුලුනො දමාතබන්න"
      }
    ],
    "answer": 0,
    "concept": "Recovery and device",
    "explanation": {
      "en": "Secure recovery options matter if you lose access to an account.",
      "si": "ගිණුමට පිවිසිය නො හැකිවිට ආරක්ෂිත ප්‍රතිසාධන විකල්ප වැදගත් වේ"
    }
  },
  {
    "id": "PW-N-14",
    "skill": "PW",
    "stage": "normal",
    "num": 14,
    "prompt": {
      "en": "Your laptop has no screen lock but remembers your passwords. What is safest?",
      "si": "ලැප්ටො ප් එකේ තිර අගුලක් නැතිනමුත් මුරපද මතක තබාඇත. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Give your recovery answers to a stranger",
        "si": "ප්‍රතිසාධන පිළිතුරුනො දන්නාකෙ නෙ කුට දෙන්න"
      },
      {
        "en": "Leave the device unlocked in public",
        "si": "පො දුතැනක උපාංගය අගුලුනො දමාතබන්න"
      },
      {
        "en": "Secure your device and update account recovery settings",
        "si": "උපාංගය ආරක්ෂාකර ගිණුමේ ප්‍රතිසාධන සැකසුම් යාවත්කාලීන කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Recovery and device",
    "explanation": {
      "en": "Secure recovery options matter if you lose access to an account.",
      "si": "ගිණුමට පිවිසිය නො හැකිවිට ආරක්ෂිත ප්‍රතිසාධන විකල්ප වැදගත් වේ"
    }
  },
  {
    "id": "PW-N-15",
    "skill": "PW",
    "stage": "normal",
    "num": 15,
    "prompt": {
      "en": "A password-reset message arrives from an unknown sender. What is safer?",
      "si": "නො දන්නායවන්නෙ කුගෙන් මුරපද නැවත සැකසීමේ පණිවිඩයක් එයි. වඩාආරක්ෂිත දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Give your recovery answers to a stranger",
        "si": "ප්‍රතිසාධන පිළිතුරුනො දන්නාකෙ නෙ කුට දෙන්න"
      },
      {
        "en": "Secure your device and update account recovery settings",
        "si": "උපාංගය ආරක්ෂාකර ගිණුමේ ප්‍රතිසාධන සැකසුම් යාවත්කාලීන කරන්න"
      },
      {
        "en": "Leave the device unlocked in public",
        "si": "පො දුතැනක උපාංගය අගුලුනො දමාතබන්න"
      }
    ],
    "answer": 1,
    "concept": "Recovery and device",
    "explanation": {
      "en": "Secure recovery options matter if you lose access to an account.",
      "si": "ගිණුමට පිවිසිය නො හැකිවිට ආරක්ෂිත ප්‍රතිසාධන විකල්ප වැදගත් වේ"
    }
  },
  {
    "id": "PW-E-01",
    "skill": "PW",
    "stage": "easy",
    "num": 1,
    "prompt": {
      "en": "Which password is safer for your email: 123456 or a long unique one?",
      "si": "ඊමේල් එකට වඩාආරක්ෂිත මුරපදය කුමක්ද: 123456 ද දිගුවෙනස් මුරපදයක්ද?"
    },
    "options": [
      {
        "en": "Use the word password password",
        "si": "යන වචනය භාවිත කරන්න"
      },
      {
        "en": "Use a different strong password for this account",
        "si": "මෙම ගිණුමට වෙනස් ශක්තිමත් මුරපදයක් භාවිත කරන්න"
      },
      {
        "en": "Use the same short PIN everywhere",
        "si": "එකම කෙ ටි PIN අංකය හැමතැනම භාවිත කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Strong unique passwords",
    "explanation": {
      "en": "Separate passwords limit damage if one service is compromised.",
      "si": "වෙනස් මුරපද තිබීමෙන් එක් සේවාවක් කඩ වූවිට හානිය සීමාවේ"
    }
  },
  {
    "id": "PW-E-02",
    "skill": "PW",
    "stage": "easy",
    "num": 2,
    "prompt": {
      "en": "Should your password be your first name?",
      "si": "ඔබේ මුල් නම මුරපදය ලෙස භාවිත කළ යුතුද?"
    },
    "options": [
      {
        "en": "Use a different strong password for this account",
        "si": "මෙම ගිණුමට වෙනස් ශක්තිමත් මුරපදයක් භාවිත කරන්න"
      },
      {
        "en": "Use the word password password",
        "si": "යන වචනය භාවිත කරන්න"
      },
      {
        "en": "Use the same short PIN everywhere",
        "si": "එකම කෙ ටි PIN අංකය හැමතැනම භාවිත කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Strong unique passwords",
    "explanation": {
      "en": "Separate passwords limit damage if one service is compromised.",
      "si": "වෙනස් මුරපද තිබීමෙන් එක් සේවාවක් කඩ වූවිට හානිය සීමාවේ"
    }
  },
  {
    "id": "PW-E-03",
    "skill": "PW",
    "stage": "easy",
    "num": 3,
    "prompt": {
      "en": "You are making a new account. What kind of password should you use?",
      "si": "ඔබ නව ගිණුමක් සාදයි. භාවිත කළ යුතුමුරපදය කෙ බඳුද?"
    },
    "options": [
      {
        "en": "Use the word password password",
        "si": "යන වචනය භාවිත කරන්න"
      },
      {
        "en": "Use the same short PIN everywhere",
        "si": "එකම කෙ ටි PIN අංකය හැමතැනම භාවිත කරන්න"
      },
      {
        "en": "Use a different strong password for this account",
        "si": "මෙම ගිණුමට වෙනස් ශක්තිමත් මුරපදයක් භාවිත කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Strong unique passwords",
    "explanation": {
      "en": "Separate passwords limit damage if one service is compromised.",
      "si": "වෙනස් මුරපද තිබීමෙන් එක් සේවාවක් කඩ වූවිට හානිය සීමාවේ"
    }
  },
  {
    "id": "PW-E-04",
    "skill": "PW",
    "stage": "easy",
    "num": 4,
    "prompt": {
      "en": "You have two apps. Should both use the same password?",
      "si": "ඔබට ඇප් දෙකක් තිබේ . දෙකටම එකම මුරපදය භාවිත කළ යුතුද?"
    },
    "options": [
      {
        "en": "Share the same password across the family",
        "si": "පවුලේ සියලුදෙනාඑකම මුරපදය බෙදාගන්න"
      },
      {
        "en": "Avoid using the same password on two apps",
        "si": "යෙදුම් දෙකක එකම මුරපදය භාවිත නො කරන්න"
      },
      {
        "en": "Write your password in a public comment",
        "si": "ප්‍රසිද්ධ අදහසක මුරපදය ලියන්න"
      }
    ],
    "answer": 1,
    "concept": "Reuse and breaches",
    "explanation": {
      "en": "Different accounts need different passwords.",
      "si": "වෙනස් ගිණුම් සඳහාවෙනස් මුරපද අවශ්‍ය යි."
    }
  },
  {
    "id": "PW-E-05",
    "skill": "PW",
    "stage": "easy",
    "num": 5,
    "prompt": {
      "en": "You tell a friend your email password so they can help you. Is this safe?",
      "si": "උදව් කිරීමට මිතුරෙකුට ඊමේල් මුරපදය කියයි. මෙය ආරක්ෂිතද?"
    },
    "options": [
      {
        "en": "Avoid using the same password on two apps",
        "si": "යෙදුම් දෙකක එකම මුරපදය භාවිත නො කරන්න"
      },
      {
        "en": "Share the same password across the family",
        "si": "පවුලේ සියලුදෙනාඑකම මුරපදය බෙදාගන්න"
      },
      {
        "en": "Write your password in a public comment",
        "si": "ප්‍රසිද්ධ අදහසක මුරපදය ලියන්න"
      }
    ],
    "answer": 0,
    "concept": "Reuse and breaches",
    "explanation": {
      "en": "Different accounts need different passwords.",
      "si": "වෙනස් ගිණුම් සඳහාවෙනස් මුරපද අවශ්‍ය යි."
    }
  },
  {
    "id": "PW-E-06",
    "skill": "PW",
    "stage": "easy",
    "num": 6,
    "prompt": {
      "en": "A website says your old password may be leaked. What should you do?",
      "si": "පරණ මුරපදය හෙළිවිය හැකිබව වෙබ් අඩවියක් කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Share the same password across the family",
        "si": "පවුලේ සියලුදෙනාඑකම මුරපදය බෙදාගන්න"
      },
      {
        "en": "Write your password in a public comment",
        "si": "ප්‍රසිද්ධ අදහසක මුරපදය ලියන්න"
      },
      {
        "en": "Avoid using the same password on two apps",
        "si": "යෙදුම් දෙකක එකම මුරපදය භාවිත නො කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Reuse and breaches",
    "explanation": {
      "en": "Different accounts need different passwords.",
      "si": "වෙනස් ගිණුම් සඳහාවෙනස් මුරපද අවශ්‍ය යි."
    }
  },
  {
    "id": "PW-E-07",
    "skill": "PW",
    "stage": "easy",
    "num": 7,
    "prompt": {
      "en": "You forget your long password. What can help you remember it securely?",
      "si": "දිගුමුරපදය මතක නැහැ. එය ආරක්ෂිතව තබාගැනීමට උපකාරීවන්නේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Paste the password on a public profile",
        "si": "ප්‍රසිද්ධ පැතිකඩක මුරපදය අලවන්න"
      },
      {
        "en": "Save it in your trusted password manager",
        "si": "ඔබේ විශ්වාසදායක මුරපද කළමනාකරුතුළ එය තබන්න"
      },
      {
        "en": "Use the same simple password instead",
        "si": "ඒ වෙනුවට එකම සරල මුරපදය භාවිත කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Password manager",
    "explanation": {
      "en": "Trusted managers are safer than exposing secrets in messages or public notes.",
      "si": "විශ්වාසදායක කළමනාකරුවන් පණිවිඩ හෝ ප්‍රසිද්ධ සටහන්වල රහස් තැබීමට වඩා ආරක්ෂිතයි."
    }
  },
  {
    "id": "PW-E-08",
    "skill": "PW",
    "stage": "easy",
    "num": 8,
    "prompt": {
      "en": "You want to save passwords in a group chat. What is a better choice?",
      "si": "මුරපද සමූහ චැට් එකක තබන්න හිතයි. වඩාහො ඳ තේ රීම කුමක්ද?"
    },
    "options": [
      {
        "en": "Save it in your trusted password manager",
        "si": "ඔබේ විශ්වාසදායක මුරපද කළමනාකරුතුළ එය තබන්න"
      },
      {
        "en": "Paste the password on a public profile",
        "si": "ප්‍රසිද්ධ පැතිකඩක මුරපදය අලවන්න"
      },
      {
        "en": "Use the same simple password instead",
        "si": "ඒ වෙනුවට එකම සරල මුරපදය භාවිත කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Password manager",
    "explanation": {
      "en": "Trusted managers are safer than exposing secrets in messages or public notes.",
      "si": "විශ්වාසදායක කළමනාකරුවන් පණිවිඩ හෝ ප්‍රසිද්ධ සටහන්වල රහස් තැබීමට වඩා ආරක්ෂිතයි."
    }
  },
  {
    "id": "PW-E-09",
    "skill": "PW",
    "stage": "easy",
    "num": 9,
    "prompt": {
      "en": "An app offers to save a strong password in a trusted password manager. What should you do?",
      "si": "ඇප් එකක් ශක්තිමත් මුරපදය විශ්වාසදායක කළමනාකරුතුළ තබන්න යෝ ජනාකරයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Paste the password on a public profile",
        "si": "ප්‍රසිද්ධ පැතිකඩක මුරපදය අලවන්න"
      },
      {
        "en": "Use the same simple password instead",
        "si": "ඒ වෙනුවට එකම සරල මුරපදය භාවිත කරන්න"
      },
      {
        "en": "Save it in your trusted password manager",
        "si": "ඔබේ විශ්වාසදායක මුරපද කළමනාකරුතුළ එය තබන්න"
      }
    ],
    "answer": 2,
    "concept": "Password manager",
    "explanation": {
      "en": "Trusted managers are safer than exposing secrets in messages or public notes.",
      "si": "විශ්වාසදායක කළමනාකරුවන් පණිවිඩ හෝ ප්‍රසිද්ධ සටහන්වල රහස් තැබීමට වඩා ආරක්ෂිතයි."
    }
  },
  {
    "id": "PW-E-10",
    "skill": "PW",
    "stage": "easy",
    "num": 10,
    "prompt": {
      "en": "Your account offers extra verification at sign-in. Should you use it?",
      "si": "ගිණුම පිවිසුමේදීඅමතර තහවුරුකිරීමක් ඉදිරිපත් කරයි. භාවිත කළ යුතුද?"
    },
    "options": [
      {
        "en": "Skip security for every account",
        "si": "සෑම ගිණුමකම ආරක්ෂාව මඟ හරින්න"
      },
      {
        "en": "Choose the extra verification option",
        "si": "අමතර තහවුරුකිරීමේ විකල්පය තෝ රන්න"
      },
      {
        "en": "Tell a stranger the recovery code",
        "si": "ප්‍රතිසාධන කේ තය නො දන්නාකෙ නෙ කුට කියන්න"
      }
    ],
    "answer": 1,
    "concept": "Second step and passkeys",
    "explanation": {
      "en": "Two-step verification can add another barrier to unauthorised access.",
      "si": "දෙපියවර තහවුරුකිරීමෙන් අනවසර ප්‍රවේශයට අමතර බාධකයක් ලැබේ"
    }
  },
  {
    "id": "PW-E-11",
    "skill": "PW",
    "stage": "easy",
    "num": 11,
    "prompt": {
      "en": "Your phone offers a passkey for a trusted app. What is sensible?",
      "si": "විශ්වාසදායක ඇප් එකකට දුරකථනය passkey එකක් ලබාදෙයි. සුදුසුදේකුමක්ද?"
    },
    "options": [
      {
        "en": "Choose the extra verification option",
        "si": "අමතර තහවුරුකිරීමේ විකල්පය තෝ රන්න"
      },
      {
        "en": "Skip security for every account",
        "si": "සෑම ගිණුමකම ආරක්ෂාව මඟ හරින්න"
      },
      {
        "en": "Tell a stranger the recovery code",
        "si": "ප්‍රතිසාධන කේ තය නො දන්නාකෙ නෙ කුට කියන්න"
      }
    ],
    "answer": 0,
    "concept": "Second step and passkeys",
    "explanation": {
      "en": "Two-step verification can add another barrier to unauthorised access.",
      "si": "දෙපියවර තහවුරුකිරීමෙන් අනවසර ප්‍රවේශයට අමතර බාධකයක් ලැබේ"
    }
  },
  {
    "id": "PW-E-12",
    "skill": "PW",
    "stage": "easy",
    "num": 12,
    "prompt": {
      "en": "Would a second verification step help if someone guessed your password?",
      "si": "කෙ නෙ ක් මුරපදය අනුමාන කළො ත් දෙවැනිතහවුරුකිරීමක් උපකාරීවේද?"
    },
    "options": [
      {
        "en": "Skip security for every account",
        "si": "සෑම ගිණුමකම ආරක්ෂාව මඟ හරින්න"
      },
      {
        "en": "Tell a stranger the recovery code",
        "si": "ප්‍රතිසාධන කේ තය නො දන්නාකෙ නෙ කුට කියන්න"
      },
      {
        "en": "Choose the extra verification option",
        "si": "අමතර තහවුරුකිරීමේ විකල්පය තෝ රන්න"
      }
    ],
    "answer": 2,
    "concept": "Second step and passkeys",
    "explanation": {
      "en": "Two-step verification can add another barrier to unauthorised access.",
      "si": "දෙපියවර තහවුරුකිරීමෙන් අනවසර ප්‍රවේශයට අමතර බාධකයක් ලැබේ"
    }
  },
  {
    "id": "PW-E-13",
    "skill": "PW",
    "stage": "easy",
    "num": 13,
    "prompt": {
      "en": "When leaving a phone on a table, what should you do first?",
      "si": "දුරකථනය මේසයක් මත තබායන විට මුලින් කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Share your unlock PIN with everyone",
        "si": "අගුල අරින්න PIN අංකය හැමෝ ටම දෙන්න"
      },
      {
        "en": "Lock the phone and keep recovery information private",
        "si": "දුරකථනය අගුලුදමාප්‍රතිසාධන තො රතුරුරහසිගතව තබන්න"
      },
      {
        "en": "Use no screen lock",
        "si": "තිර අගුලක් භාවිත නො කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Recovery and device",
    "explanation": {
      "en": "Device locks protect saved account access.",
      "si": "උපාංග අගුල් තබාඇතිගිණුම් ප්‍රවේශය ආරක්ෂාකරයි."
    }
  },
  {
    "id": "PW-E-14",
    "skill": "PW",
    "stage": "easy",
    "num": 14,
    "prompt": {
      "en": "Is it safe to let anyone use your unlocked phone with saved passwords?",
      "si": "සුරැකිමුරපද ඇතිඅගුලුනො දැමූදුරකථනය ඕනෑම කෙ නෙ කුට භාවිත කිරීමට දීම ආරක්ෂිතද?"
    },
    "options": [
      {
        "en": "Lock the phone and keep recovery information private",
        "si": "දුරකථනය අගුලුදමාප්‍රතිසාධන තො රතුරුරහසිගතව තබන්න"
      },
      {
        "en": "Share your unlock PIN with everyone",
        "si": "අගුල අරින්න PIN අංකය හැමෝ ටම දෙන්න"
      },
      {
        "en": "Use no screen lock",
        "si": "තිර අගුලක් භාවිත නො කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Recovery and device",
    "explanation": {
      "en": "Device locks protect saved account access.",
      "si": "උපාංග අගුල් තබාඇතිගිණුම් ප්‍රවේශය ආරක්ෂාකරයි."
    }
  },
  {
    "id": "PW-E-15",
    "skill": "PW",
    "stage": "easy",
    "num": 15,
    "prompt": {
      "en": "You want to recover a forgotten password. Where should you start?",
      "si": "අමතක වූමුරපදයක් නැවත ලබාගැනීමට අවශ්‍ය යි. මුලින් යායුත්තේ කො තැනටද?"
    },
    "options": [
      {
        "en": "Share your unlock PIN with everyone",
        "si": "අගුල අරින්න PIN අංකය හැමෝ ටම දෙන්න"
      },
      {
        "en": "Use no screen lock",
        "si": "තිර අගුලක් භාවිත නො කරන්න"
      },
      {
        "en": "Lock the phone and keep recovery information private",
        "si": "දුරකථනය අගුලුදමාප්‍රතිසාධන තො රතුරුරහසිගතව තබන්න"
      }
    ],
    "answer": 2,
    "concept": "Recovery and device",
    "explanation": {
      "en": "Device locks protect saved account access.",
      "si": "උපාංග අගුල් තබාඇතිගිණුම් ප්‍රවේශය ආරක්ෂාකරයි."
    }
  },
  {
    "id": "PW-H-01",
    "skill": "PW",
    "stage": "hard",
    "num": 1,
    "prompt": {
      "en": "A password manager reports that two sites share a long complex password. What improvement matters most?",
      "si": "මුරපද කළමනාකරුඅඩවිදෙකක එකම දිගුසංකීර්ණ මුරපදය ඇතිබව පෙන්වයි. වැදගත්ම වැඩිදියුණුකිරීම කුමක්ද?"
    },
    "options": [
      {
        "en": "Add one digit to a reused old password",
        "si": "නැවත භාවිත කරන පරණ මුරපදයට අංකයක් පමණක් එකතුකරන්න"
      },
      {
        "en": "Use a favourite celebrity name with the year",
        "si": "ප්‍රියතම ජනප්‍රිය නමක් සහ වසර භාවිත කරන්න"
      },
      {
        "en": "Use a randomly generated password that is unique to the service",
        "si": "එම සේවාවට පමණක් වෙනස් අහඹුමුරපදයක් භාවිත කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Strong unique passwords",
    "explanation": {
      "en": "Slight variations of reused passwords remain predictable; generate unique secrets.",
      "si": "නැවත භාවිත කරන මුරපදයට සුළුවෙනසක් දීමත් අනුමාන කළ හැක; වෙනස් මුරපද සාදන්න."
    }
  },
  {
    "id": "PW-H-02",
    "skill": "PW",
    "stage": "hard",
    "num": 2,
    "prompt": {
      "en": "Your old password is reused with changing final digits across websites. What should you do?",
      "si": "වෙබ් අඩවිවල පරණ මුරපදයට අවසාන අංක පමණක් වෙනස් කර භාවිත කරයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Add one digit to a reused old password",
        "si": "නැවත භාවිත කරන පරණ මුරපදයට අංකයක් පමණක් එකතුකරන්න"
      },
      {
        "en": "Use a randomly generated password that is unique to the service",
        "si": "එම සේවාවට පමණක් වෙනස් අහඹුමුරපදයක් භාවිත කරන්න"
      },
      {
        "en": "Use a favourite celebrity name with the year",
        "si": "ප්‍රියතම ජනප්‍රිය නමක් සහ වසර භාවිත කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Strong unique passwords",
    "explanation": {
      "en": "Slight variations of reused passwords remain predictable; generate unique secrets.",
      "si": "නැවත භාවිත කරන මුරපදයට සුළුවෙනසක් දීමත් අනුමාන කළ හැක; වෙනස් මුරපද සාදන්න."
    }
  },
  {
    "id": "PW-H-03",
    "skill": "PW",
    "stage": "hard",
    "num": 3,
    "prompt": {
      "en": "An attacker may know your pet’s name and graduation year. Which password method is safer?",
      "si": "ප්‍රහාරකයෙකුට ඔබේ සුරතලාගේ නම සහ උපාධිවසර දැනගත හැක. වඩාආරක්ෂිත ක්‍රමය කුමක්ද?"
    },
    "options": [
      {
        "en": "Use a randomly generated password that is unique to the service",
        "si": "එම සේවාවට පමණක් වෙනස් අහඹුමුරපදයක් භාවිත කරන්න"
      },
      {
        "en": "Add one digit to a reused old password",
        "si": "නැවත භාවිත කරන පරණ මුරපදයට අංකයක් පමණක් එකතුකරන්න"
      },
      {
        "en": "Use a favourite celebrity name with the year",
        "si": "ප්‍රියතම ජනප්‍රිය නමක් සහ වසර භාවිත කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Strong unique passwords",
    "explanation": {
      "en": "Slight variations of reused passwords remain predictable; generate unique secrets.",
      "si": "නැවත භාවිත කරන මුරපදයට සුළුවෙනසක් දීමත් අනුමාන කළ හැක; වෙනස් මුරපද සාදන්න."
    }
  },
  {
    "id": "PW-H-04",
    "skill": "PW",
    "stage": "hard",
    "num": 4,
    "prompt": {
      "en": "A breach exposed a password also used on your primary email account. What should you prioritise?",
      "si": "කඩවීමකින් ප්‍රධාන ඊමේල් ගිණුමටත් භාවිත කළ මුරපදයක් හෙළිවේ . ප්‍රමුඛ කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Only change the breached low-value site",
        "si": "කඩ වූකුඩාසේවාවේ පමණක් මුරපදය වෙනස් කරන්න"
      },
      {
        "en": "Ignore the notice because the password still works",
        "si": "මුරපදය තවම ක්‍රියාකරන නිසාදැනුම්දීම නො සලකාහරින්න"
      },
      {
        "en": "Prioritise email and financial accounts; replace reused passwords",
        "si": "ඊමේල් සහ මුදල් ගිණුම් ප්‍රමුඛ කර නැවත භාවිත කළ මුරපද වෙනස් කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Reuse and breaches",
    "explanation": {
      "en": "A reused password breach can expose more important services.",
      "si": "නැවත භාවිත කළ මුරපදයක් කඩ වීමෙන් වැදගත් සේවාවලටත් අවදානම ඇතිවේ"
    }
  },
  {
    "id": "PW-H-05",
    "skill": "PW",
    "stage": "hard",
    "num": 5,
    "prompt": {
      "en": "Your bank login works even though a reused password appears in a breach report. How should you respond?",
      "si": "කඩවීමේ වාර්තාවක පෙනෙ න නැවත භාවිත කළ මුරපදයෙන් බැංකුවට තවම පිවිසිය හැක. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Only change the breached low-value site",
        "si": "කඩ වූකුඩාසේවාවේ පමණක් මුරපදය වෙනස් කරන්න"
      },
      {
        "en": "Prioritise email and financial accounts; replace reused passwords",
        "si": "ඊමේල් සහ මුදල් ගිණුම් ප්‍රමුඛ කර නැවත භාවිත කළ මුරපද වෙනස් කරන්න"
      },
      {
        "en": "Ignore the notice because the password still works",
        "si": "මුරපදය තවම ක්‍රියාකරන නිසාදැනුම්දීම නො සලකාහරින්න"
      }
    ],
    "answer": 1,
    "concept": "Reuse and breaches",
    "explanation": {
      "en": "A reused password breach can expose more important services.",
      "si": "නැවත භාවිත කළ මුරපදයක් කඩ වීමෙන් වැදගත් සේවාවලටත් අවදානම ඇතිවේ"
    }
  },
  {
    "id": "PW-H-06",
    "skill": "PW",
    "stage": "hard",
    "num": 6,
    "prompt": {
      "en": "An old forum password leaked, and you reused it for cloud storage. What should you do?",
      "si": "පරණ සාකච්ඡාඅඩවියේ මුරපදය හෙළිවීඇතිඅතර එය cloud ගබඩාවටත් භාවිත කරයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Prioritise email and financial accounts; replace reused passwords",
        "si": "ඊමේල් සහ මුදල් ගිණුම් ප්‍රමුඛ කර නැවත භාවිත කළ මුරපද වෙනස් කරන්න"
      },
      {
        "en": "Only change the breached low-value site",
        "si": "කඩ වූකුඩාසේවාවේ පමණක් මුරපදය වෙනස් කරන්න"
      },
      {
        "en": "Ignore the notice because the password still works",
        "si": "මුරපදය තවම ක්‍රියාකරන නිසාදැනුම්දීම නො සලකාහරින්න"
      }
    ],
    "answer": 0,
    "concept": "Reuse and breaches",
    "explanation": {
      "en": "A reused password breach can expose more important services.",
      "si": "නැවත භාවිත කළ මුරපදයක් කඩ වීමෙන් වැදගත් සේවාවලටත් අවදානම ඇතිවේ"
    }
  },
  {
    "id": "PW-H-07",
    "skill": "PW",
    "stage": "hard",
    "num": 7,
    "prompt": {
      "en": "You install a password manager. How should you protect the manager itself?",
      "si": "ඔබ මුරපද කළමනාකරුවෙකුස්ථාපනය කරයි. කළමනාකරුම ආරක්ෂාකරන්නේ කො හො මද?"
    },
    "options": [
      {
        "en": "Share the primary password with a caller",
        "si": "ප්‍රධාන මුරපදය ඇමතුම්කරුට දෙන්න"
      },
      {
        "en": "Turn off device locking for convenience",
        "si": "පහසුවට උපාංග අගුල ඉවත් කරන්න"
      },
      {
        "en": "Protect the manager with a strong primary password and device security",
        "si": "කළමනාකරුශක්තිමත් ප්‍රධාන මුරපදයකින් සහ උපාංග ආරක්ෂාවෙන් රකින්න"
      }
    ],
    "answer": 2,
    "concept": "Password manager",
    "explanation": {
      "en": "Password managers reduce reuse, but their primary access also needs protection.",
      "si": "කළමනාකරුවන් මුරපද නැවත භාවිතය අඩුකළත් ප්‍රධාන ප්‍රවේශයත් ආරක්ෂාකළ යුතුයි."
    }
  },
  {
    "id": "PW-H-08",
    "skill": "PW",
    "stage": "hard",
    "num": 8,
    "prompt": {
      "en": "A caller claiming to support your password manager requests its primary password. What do you do?",
      "si": "මුරපද කළමනාකරුගේ සහාය සේවකයෙකුලෙස කියන ඇමතුම්කරුප්‍රධාන මුරපදය ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Share the primary password with a caller",
        "si": "ප්‍රධාන මුරපදය ඇමතුම්කරුට දෙන්න"
      },
      {
        "en": "Protect the manager with a strong primary password and device security",
        "si": "කළමනාකරුශක්තිමත් ප්‍රධාන මුරපදයකින් සහ උපාංග ආරක්ෂාවෙන් රකින්න"
      },
      {
        "en": "Turn off device locking for convenience",
        "si": "පහසුවට උපාංග අගුල ඉවත් කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Password manager",
    "explanation": {
      "en": "Password managers reduce reuse, but their primary access also needs protection.",
      "si": "කළමනාකරුවන් මුරපද නැවත භාවිතය අඩුකළත් ප්‍රධාන ප්‍රවේශයත් ආරක්ෂාකළ යුතුයි."
    }
  },
  {
    "id": "PW-H-09",
    "skill": "PW",
    "stage": "hard",
    "num": 9,
    "prompt": {
      "en": "Your password manager offers a security audit for weak saved credentials. What should you do first?",
      "si": "මුරපද කළමනාකරුදුර්ව ල සුරැකිමුරපද සඳහාආරක්ෂක පරීක්ෂාවක් ලබාදෙයි. මුලින් කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Protect the manager with a strong primary password and device security",
        "si": "කළමනාකරුශක්තිමත් ප්‍රධාන මුරපදයකින් සහ උපාංග ආරක්ෂාවෙන් රකින්න"
      },
      {
        "en": "Share the primary password with a caller",
        "si": "ප්‍රධාන මුරපදය ඇමතුම්කරුට දෙන්න"
      },
      {
        "en": "Turn off device locking for convenience",
        "si": "පහසුවට උපාංග අගුල ඉවත් කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Password manager",
    "explanation": {
      "en": "Password managers reduce reuse, but their primary access also needs protection.",
      "si": "කළමනාකරුවන් මුරපද නැවත භාවිතය අඩුකළත් ප්‍රධාන ප්‍රවේශයත් ආරක්ෂාකළ යුතුයි."
    }
  },
  {
    "id": "PW-H-10",
    "skill": "PW",
    "stage": "hard",
    "num": 10,
    "prompt": {
      "en": "A site offers both SMS OTP and a device-bound passkey. Which option is generally more phishing-resistant?",
      "si": "අඩවියක් SMS OTP එකක් සහ උපාංගයට සම්බන්ධ passkey එකක් ලබාදෙයි. phishing වලට සාමාන්‍ය යෙන් වඩාප්‍රතිරෝ ධීකුමක්ද?"
    },
    "options": [
      {
        "en": "Treat every SMS code as phishing-resistant",
        "si": "සියලු SMS කේ ත phishing වලට නො වැටෙන බව සිතන්න"
      },
      {
        "en": "Disable the second step once setup works",
        "si": "සැකසීමෙන් පසුදෙවැනිපියවර ඉවත් කරන්න"
      },
      {
        "en": "Prefer a passkey if available, or use a unique password with 2SV",
        "si": "හැකිනම් passkey භාවිත කරන්න; නැත්නම් වෙනස් මුරපදයක් සහ 2 SV යො දාගන්න"
      }
    ],
    "answer": 2,
    "concept": "Second step and passkeys",
    "explanation": {
      "en": "Passkeys are more phishing-resistant; other methods still improve protection when used correctly.",
      "si": "මඟින් අවදානම අඩුවේ වෙනත් ක්‍රමත් නිසිභාවිතයෙන් ආරක්ෂාව වැඩිකරයි."
    }
  },
  {
    "id": "PW-H-11",
    "skill": "PW",
    "stage": "hard",
    "num": 11,
    "prompt": {
      "en": "A payment service supports passkeys but you still have a reused backup password. What should you do?",
      "si": "ගෙවීම් සේවාව passkey ලබාදුන්නත් උපස්ථ මුරපදය නැවත භාවිත කරයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Treat every SMS code as phishing-resistant",
        "si": "සියලු SMS කේ ත phishing වලට නො වැටෙන බව සිතන්න"
      },
      {
        "en": "Prefer a passkey if available, or use a unique password with 2SV",
        "si": "හැකිනම් passkey භාවිත කරන්න; නැත්නම් වෙනස් මුරපදයක් සහ 2 SV යො දාගන්න"
      },
      {
        "en": "Disable the second step once setup works",
        "si": "සැකසීමෙන් පසුදෙවැනිපියවර ඉවත් කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Second step and passkeys",
    "explanation": {
      "en": "Passkeys are more phishing-resistant; other methods still improve protection when used correctly.",
      "si": "මඟින් අවදානම අඩුවේ වෙනත් ක්‍රමත් නිසිභාවිතයෙන් ආරක්ෂාව වැඩිකරයි."
    }
  },
  {
    "id": "PW-H-12",
    "skill": "PW",
    "stage": "hard",
    "num": 12,
    "prompt": {
      "en": "Your account offers app-based two-step verification, but someone asks you to disable it for convenience. What is safest?",
      "si": "ගිණුම ඇප්- පාදක දෙපියවර තහවුරුකිරීම ලබාදෙන නමුත් පහසුවට එය නවත්වන්න කෙ නෙ ක් කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Prefer a passkey if available, or use a unique password with 2SV",
        "si": "හැකිනම් passkey භාවිත කරන්න; නැත්නම් වෙනස් මුරපදයක් සහ 2 SV යො දාගන්න"
      },
      {
        "en": "Treat every SMS code as phishing-resistant",
        "si": "සියලු SMS කේ ත phishing වලට නො වැටෙන බව සිතන්න"
      },
      {
        "en": "Disable the second step once setup works",
        "si": "සැකසීමෙන් පසුදෙවැනිපියවර ඉවත් කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Second step and passkeys",
    "explanation": {
      "en": "Passkeys are more phishing-resistant; other methods still improve protection when used correctly.",
      "si": "මඟින් අවදානම අඩුවේ වෙනත් ක්‍රමත් නිසිභාවිතයෙන් ආරක්ෂාව වැඩිකරයි."
    }
  },
  {
    "id": "PW-H-13",
    "skill": "PW",
    "stage": "hard",
    "num": 13,
    "prompt": {
      "en": "Your recovery email is an old account that you no longer control. What should you do?",
      "si": "ප්‍රතිසාධන ඊමේල් එක ඔබට තවදුරටත් පාලනය නැතිපරණ ගිණුමකි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Use an emailed reset link from an unknown sender",
        "si": "නො දන්නායවන්නෙ කුගේ ප්‍රතිසකසන ලින්ක් භාවිත කරන්න"
      },
      {
        "en": "Remove every security notification",
        "si": "සියලුආරක්ෂක දැනුම්දීම් ඉවත් කරන්න"
      },
      {
        "en": "Review recovery email, signed-in devices and suspicious activity",
        "si": "ප්‍රතිසාධන ඊමේල්, පිවිසිඋපාංග සහ සැක සහිත ක්‍රියාකාරකම් පරීක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Recovery and device",
    "explanation": {
      "en": "A secure password is not enough if recovery routes or sessions are compromised.",
      "si": "ප්‍රතිසාධන ක්‍රම හෝ පිවිසිසැසිකඩ වීඇත්නම් ශක්තිමත් මුරපදයක් පමණක් ප්‍රමාණවත් නො වේ"
    }
  },
  {
    "id": "PW-H-14",
    "skill": "PW",
    "stage": "hard",
    "num": 14,
    "prompt": {
      "en": "You notice an unfamiliar device still signed in after changing your password. What is safest?",
      "si": "මුරපදය වෙනස් කළ පසුත් නො දන්නාඋපාංගයක් පිවිසිතත්ත්වයේ පවතී. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Use an emailed reset link from an unknown sender",
        "si": "නො දන්නායවන්නෙ කුගේ ප්‍රතිසකසන ලින්ක් භාවිත කරන්න"
      },
      {
        "en": "Review recovery email, signed-in devices and suspicious activity",
        "si": "ප්‍රතිසාධන ඊමේල්, පිවිසිඋපාංග සහ සැක සහිත ක්‍රියාකාරකම් පරීක්ෂාකරන්න"
      },
      {
        "en": "Remove every security notification",
        "si": "සියලුආරක්ෂක දැනුම්දීම් ඉවත් කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Recovery and device",
    "explanation": {
      "en": "A secure password is not enough if recovery routes or sessions are compromised.",
      "si": "ප්‍රතිසාධන ක්‍රම හෝ පිවිසිසැසිකඩ වීඇත්නම් ශක්තිමත් මුරපදයක් පමණක් ප්‍රමාණවත් නො වේ"
    }
  },
  {
    "id": "PW-H-15",
    "skill": "PW",
    "stage": "hard",
    "num": 15,
    "prompt": {
      "en": "You receive an unsolicited password reset email for your main account. What should you do?",
      "si": "ප්‍රධාන ගිණුම සඳහාඔබ ඉල්ලූනැතිමුරපද නැවත සැකසීමේ ඊමේල් එකක් ලැබේ . කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Review recovery email, signed-in devices and suspicious activity",
        "si": "ප්‍රතිසාධන ඊමේල්, පිවිසිඋපාංග සහ සැක සහිත ක්‍රියාකාරකම් පරීක්ෂාකරන්න"
      },
      {
        "en": "Use an emailed reset link from an unknown sender",
        "si": "නො දන්නායවන්නෙ කුගේ ප්‍රතිසකසන ලින්ක් භාවිත කරන්න"
      },
      {
        "en": "Remove every security notification",
        "si": "සියලුආරක්ෂක දැනුම්දීම් ඉවත් කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Recovery and device",
    "explanation": {
      "en": "A secure password is not enough if recovery routes or sessions are compromised.",
      "si": "ප්‍රතිසාධන ක්‍රම හෝ පිවිසිසැසිකඩ වීඇත්නම් ශක්තිමත් මුරපදයක් පමණක් ප්‍රමාණවත් නො වේ සමාජ ඉංජිනේ රුවංචා ඉසුරුට නිලධාරියෙකුලෙස කියන කෙ නෙ ක් කතාකරනවා. ඔහුරහස් තො රතුරුඉල්ලනවා. නිල ලාංඡනයක්, තර්ජ නයක් සහ කෙ ටිකාල සීමාවක් තිබුණාකියලාඇමතුම සැබෑබව ඔප්පු වෙන්නේ නැහැ. සමාජ ඉංජිනේ රුවංචාවකදීමිනිසුන්ගේ විශ්වාසය, බිය හෝ කුතුහලය භාවිත කර රැවටීමට උත්සාහ කරනවා. ඉසුරුඇමතුම නවතානිල මාර්ග යෙන් පරීක්ෂාකරනවා. දැන් ඔබත් ප්‍රශ්න පහළො වක් බලන්න. කුඩාතෑගිපණිවිඩයක් සහ බිය ගන්වන ඇමතුමක් එකවර ලැබෙනවා. අපිමුලින් නවතිමු. නිලධාරියෙක් වගේ පෙනීම, හදිසියක් ඇතිකිරීම සහ තෑග්ගක් පො රො න්දුවීම රැවටිලික්‍රම විය හැක. පණිවිඩයේ අංකයට නො ව ඔබ දන්නානිල අංකයකට කතාකර පරීක්ෂාකරන්න. මතක තබාගන්න: නවතින්න, හිතන්න, අහන්න. දැන් පහසුප්‍රශ්න පහළො වක් උත්සාහ කරමු. සේවිකාවකට කළමනාකරුගේ හඬ වගේ පණිවිඩයක් ලැබෙනවා. එයින් රහසිගත ගෙවීමක් ඉල්ලනවා. Sinhala voice හඬ, පින්තූර සහ යවන්නාගේ නම් ව් ‍යාජ ලෙස පෙන්විය හැක. එනිසාවෙනත් ක්‍රමයකින් තහවුරුකරන්න. ව් ‍යාජ සහාය සේවකයෙක් දුරස්ථ ප්‍රවේශය හෝ ආරක්ෂාව නවත්වන්න ඉල්ලිය හැක. එවැනි ඉල්ලීම් පරීක්ෂාකරන්න. ඉල්ලීම හදිසිවුවත් නියමිත ආරක්ෂක ක්‍රියාවලිය අනුගමනය කරන්න. දැන් අමාරුඅවස්ථාබලමු. ප්‍රශ්න බැංකුව"
    }
  },
  {
    "id": "SE-N-01",
    "skill": "SE",
    "stage": "normal",
    "num": 1,
    "prompt": {
      "en": "A caller claims to be from a government office and asks for your bank PIN. What should you do?",
      "si": "රාජ්‍ය කාර් යාලයකින් කියන ඇමතුම්කරුවෙකුබැංකු PIN අංකය ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Verify the person through an official contact route",
        "si": "ඒ පුද්ගලයානිල සම්බන්ධතාක්‍රමයකින් තහවුරුකරන්න"
      },
      {
        "en": "Obey because they claim to be an official",
        "si": "නිලධාරියෙක් බව කියන නිසාකීකරුවන්න"
      },
      {
        "en": "Give the caller your account PIN",
        "si": "ඇමතුම්කරුට ගිණුමේ PIN අංකය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Authority and identity",
    "explanation": {
      "en": "Claiming authority does not prove identity.",
      "si": "බලධාරියෙකුයැයිකීමෙන් අනන්‍ය තාව තහවුරුනො වේ"
    }
  },
  {
    "id": "SE-N-02",
    "skill": "SE",
    "stage": "normal",
    "num": 2,
    "prompt": {
      "en": "Someone wearing an official-looking badge in a profile photo requests your account password. What is safest?",
      "si": "පැතිකඩේ නිල ලාංඡනයක් වගේ පෙනෙ න සලකුණක් ඇතිකෙ නෙ ක් ගිණුම් මුරපදය ඉල්ලයි. ආරක්ෂිතම දේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Obey because they claim to be an official",
        "si": "නිලධාරියෙක් බව කියන නිසාකීකරුවන්න"
      },
      {
        "en": "Give the caller your account PIN",
        "si": "ඇමතුම්කරුට ගිණුමේ PIN අංකය දෙන්න"
      },
      {
        "en": "Verify the person through an official contact route",
        "si": "ඒ පුද්ගලයානිල සම්බන්ධතාක්‍රමයකින් තහවුරුකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Authority and identity",
    "explanation": {
      "en": "Claiming authority does not prove identity.",
      "si": "බලධාරියෙකුයැයිකීමෙන් අනන්‍ය තාව තහවුරුනො වේ"
    }
  },
  {
    "id": "SE-N-03",
    "skill": "SE",
    "stage": "normal",
    "num": 3,
    "prompt": {
      "en": "An email appears to come from your university and demands a login through a new link. How should you respond?",
      "si": "විශ්වවිද් ‍යාලයෙන් වගේ පෙනෙ න ඊමේල් එකක් නව ලින්ක් එකකින් පිවිසෙන්න කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Obey because they claim to be an official",
        "si": "නිලධාරියෙක් බව කියන නිසාකීකරුවන්න"
      },
      {
        "en": "Verify the person through an official contact route",
        "si": "ඒ පුද්ගලයානිල සම්බන්ධතාක්‍රමයකින් තහවුරුකරන්න"
      },
      {
        "en": "Give the caller your account PIN",
        "si": "ඇමතුම්කරුට ගිණුමේ PIN අංකය දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Authority and identity",
    "explanation": {
      "en": "Claiming authority does not prove identity.",
      "si": "බලධාරියෙකුයැයිකීමෙන් අනන්‍ය තාව තහවුරුනො වේ"
    }
  },
  {
    "id": "SE-N-04",
    "skill": "SE",
    "stage": "normal",
    "num": 4,
    "prompt": {
      "en": "A stranger says, “Pay now or the police will arrest you.” What is safest?",
      "si": "නො දන්නාකෙ නෙ ක් දැන්ම ගෙවන්න නැත්නම් පො ලිසිය අත්අඩංගුවට ගනී කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Pause and check the claim before acting",
        "si": "ක්‍රියාකිරීමට පෙර නැවතීඉල්ලීම තහවුරුකරන්න"
      },
      {
        "en": "Act immediately because of a threat",
        "si": "තර්ජ නයක් ඇතිනිසාවහාම ක්‍රියාකරන්න"
      },
      {
        "en": "Send money to stop the warning",
        "si": "අනතුරුඇඟවීම නවත්වන්න මුදල් යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Fear and pressure",
    "explanation": {
      "en": "Pressure and fear can be used to bypass careful decisions.",
      "si": "පීඩනය සහ බිය පරීක්ෂාවකින් තො ර තීරණවලට පො ළඹවිය හැක."
    }
  },
  {
    "id": "SE-N-05",
    "skill": "SE",
    "stage": "normal",
    "num": 5,
    "prompt": {
      "en": "A message threatens to close your social-media account in five minutes. What should you do?",
      "si": "මිනිත්තුපහකින් සමාජ මාධ්‍ය ගිණුම වසන බව පණිවිඩයක් තර්ජ නය කරයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Act immediately because of a threat",
        "si": "තර්ජ නයක් ඇතිනිසාවහාම ක්‍රියාකරන්න"
      },
      {
        "en": "Send money to stop the warning",
        "si": "අනතුරුඇඟවීම නවත්වන්න මුදල් යවන්න"
      },
      {
        "en": "Pause and check the claim before acting",
        "si": "ක්‍රියාකිරීමට පෙර නැවතීඉල්ලීම තහවුරුකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Fear and pressure",
    "explanation": {
      "en": "Pressure and fear can be used to bypass careful decisions.",
      "si": "පීඩනය සහ බිය පරීක්ෂාවකින් තො ර තීරණවලට පො ළඹවිය හැක."
    }
  },
  {
    "id": "SE-N-06",
    "skill": "SE",
    "stage": "normal",
    "num": 6,
    "prompt": {
      "en": "A caller says your family member is in danger unless you immediately transfer money. What should you do?",
      "si": "වහාම මුදල් නො යැවුවො ත් පවුලේ සාමාජිකයෙකුට අනතුරක් ඇතිබව ඇමතුම්කරුකියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Act immediately because of a threat",
        "si": "තර්ජ නයක් ඇතිනිසාවහාම ක්‍රියාකරන්න"
      },
      {
        "en": "Pause and check the claim before acting",
        "si": "ක්‍රියාකිරීමට පෙර නැවතීඉල්ලීම තහවුරුකරන්න"
      },
      {
        "en": "Send money to stop the warning",
        "si": "අනතුරුඇඟවීම නවත්වන්න මුදල් යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Fear and pressure",
    "explanation": {
      "en": "Pressure and fear can be used to bypass careful decisions.",
      "si": "පීඩනය සහ බිය පරීක්ෂාවකින් තො ර තීරණවලට පො ළඹවිය හැක."
    }
  },
  {
    "id": "SE-N-07",
    "skill": "SE",
    "stage": "normal",
    "num": 7,
    "prompt": {
      "en": "A stranger promises a free shopping voucher if you install their app. What is safest?",
      "si": "නො දන්නාකෙ නෙ ක් ඔහුගේ ඇප් එක ස්ථාපනය කළො ත් නො මිලේ සාප්පුවවුචරයක් දෙයි. ආරක්ෂිතම දේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Avoid the offer until you can verify its source",
        "si": "මූලාශ්‍රය තහවුරුකරන තෙ ක් දීමනාවෙන් වළකින්න"
      },
      {
        "en": "Click because the prize is free",
        "si": "තෑග්ග නො මිලේ නිසාලින්ක් එක ඔබන්න"
      },
      {
        "en": "Install software to receive the reward",
        "si": "ත්‍යාගය ලබාගැනීමට මෘදුකාංග ස්ථාපනය කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Gifts and curiosity",
    "explanation": {
      "en": "Free gifts can be bait for stealing information or installing unwanted software.",
      "si": "නො මිලේ තෑගිතො රතුරුසො රකම් කිරීමට හෝ අනවශ්‍ය මෘදුකාංග ස්ථාපනය කිරීමට ඇමක් විය හැක."
    }
  },
  {
    "id": "SE-N-08",
    "skill": "SE",
    "stage": "normal",
    "num": 8,
    "prompt": {
      "en": "A link says, “See who viewed your WhatsApp profile today!” What should you do?",
      "si": "අද ඔබේ WhatsApp පැතිකඩ බැලූඅය බලන්න!” කියන ලින්ක් එකක් එයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Click because the prize is free",
        "si": "තෑග්ග නො මිලේ නිසාලින්ක් එක ඔබන්න"
      },
      {
        "en": "Install software to receive the reward",
        "si": "ත්‍යාගය ලබාගැනීමට මෘදුකාංග ස්ථාපනය කරන්න"
      },
      {
        "en": "Avoid the offer until you can verify its source",
        "si": "මූලාශ්‍රය තහවුරුකරන තෙ ක් දීමනාවෙන් වළකින්න"
      }
    ],
    "answer": 2,
    "concept": "Gifts and curiosity",
    "explanation": {
      "en": "Free gifts can be bait for stealing information or installing unwanted software.",
      "si": "නො මිලේ තෑගිතො රතුරුසො රකම් කිරීමට හෝ අනවශ්‍ය මෘදුකාංග ස්ථාපනය කිරීමට ඇමක් විය හැක."
    }
  },
  {
    "id": "SE-N-09",
    "skill": "SE",
    "stage": "normal",
    "num": 9,
    "prompt": {
      "en": "A social post offers a secret discount that requires your email password. What is safest?",
      "si": "රහස් වට්ටමකට ඊමේල් මුරපදය අවශ්‍ය බව සමාජ මාධ්‍ය පළ කිරීමක් කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Click because the prize is free",
        "si": "තෑග්ග නො මිලේ නිසාලින්ක් එක ඔබන්න"
      },
      {
        "en": "Avoid the offer until you can verify its source",
        "si": "මූලාශ්‍රය තහවුරුකරන තෙ ක් දීමනාවෙන් වළකින්න"
      },
      {
        "en": "Install software to receive the reward",
        "si": "ත්‍යාගය ලබාගැනීමට මෘදුකාංග ස්ථාපනය කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Gifts and curiosity",
    "explanation": {
      "en": "Free gifts can be bait for stealing information or installing unwanted software.",
      "si": "නො මිලේ තෑගිතො රතුරුසො රකම් කිරීමට හෝ අනවශ්‍ය මෘදුකාංග ස්ථාපනය කිරීමට ඇමක් විය හැක."
    }
  },
  {
    "id": "SE-N-10",
    "skill": "SE",
    "stage": "normal",
    "num": 10,
    "prompt": {
      "en": "A pop-up says “Your computer is infected—call this support number now!” What should you do? “ —",
      "si": "ඔබේ පරිගණකයට වෛරසයක් ඇත දැන්ම මේ අංකයට අමතන්න!” කියන උත්පතන පණිවිඩයක් එයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Contact the service using independently verified support details",
        "si": "ස්වාධීනව තහවුරුකළ සහාය විස්තර භාවිත කර සේවාව අමතන්න"
      },
      {
        "en": "Install software requested by an unexpected caller",
        "si": "නො සිතූඇමතුම්කරුඉල්ලන මෘදුකාංග ස්ථාපනය කරන්න"
      },
      {
        "en": "Share your screen and bank account immediately",
        "si": "වහාම තිරය සහ බැංකුගිණුම පෙන්වන්න"
      }
    ],
    "answer": 0,
    "concept": "Fake technical support",
    "explanation": {
      "en": "Unexpected support requests may aim to gain remote access.",
      "si": "නො සිතූසහාය ඉල්ලීම් දුරස්ථ ප්‍රවේශය ලබාගැනීමට උත්සාහයක් විය හැක."
    }
  },
  {
    "id": "SE-N-11",
    "skill": "SE",
    "stage": "normal",
    "num": 11,
    "prompt": {
      "en": "Someone offering technical help asks to control your phone remotely. What is safest?",
      "si": "තාක්ෂණික උදව් දෙන කෙ නෙ ක් ඔබේ දුරකථනය දුරස්ථව පාලනය කරන්න ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Install software requested by an unexpected caller",
        "si": "නො සිතූඇමතුම්කරුඉල්ලන මෘදුකාංග ස්ථාපනය කරන්න"
      },
      {
        "en": "Share your screen and bank account immediately",
        "si": "වහාම තිරය සහ බැංකුගිණුම පෙන්වන්න"
      },
      {
        "en": "Contact the service using independently verified support details",
        "si": "ස්වාධීනව තහවුරුකළ සහාය විස්තර භාවිත කර සේවාව අමතන්න"
      }
    ],
    "answer": 2,
    "concept": "Fake technical support",
    "explanation": {
      "en": "Unexpected support requests may aim to gain remote access.",
      "si": "නො සිතූසහාය ඉල්ලීම් දුරස්ථ ප්‍රවේශය ලබාගැනීමට උත්සාහයක් විය හැක."
    }
  },
  {
    "id": "SE-N-12",
    "skill": "SE",
    "stage": "normal",
    "num": 12,
    "prompt": {
      "en": "A chat “support agent” wants access to your banking app. What should you do?",
      "si": "චැට් සහාය සේවකයෙකු ඔබේ බැංකුඇප් එකට ප්‍රවේශය ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Install software requested by an unexpected caller",
        "si": "නො සිතූඇමතුම්කරුඉල්ලන මෘදුකාංග ස්ථාපනය කරන්න"
      },
      {
        "en": "Contact the service using independently verified support details",
        "si": "ස්වාධීනව තහවුරුකළ සහාය විස්තර භාවිත කර සේවාව අමතන්න"
      },
      {
        "en": "Share your screen and bank account immediately",
        "si": "වහාම තිරය සහ බැංකුගිණුම පෙන්වන්න"
      }
    ],
    "answer": 1,
    "concept": "Fake technical support",
    "explanation": {
      "en": "Unexpected support requests may aim to gain remote access.",
      "si": "නො සිතූසහාය ඉල්ලීම් දුරස්ථ ප්‍රවේශය ලබාගැනීමට උත්සාහයක් විය හැක."
    }
  },
  {
    "id": "SE-N-13",
    "skill": "SE",
    "stage": "normal",
    "num": 13,
    "prompt": {
      "en": "A cousin’s account unexpectedly asks for a verification code. What should you do?",
      "si": "ඥාතියෙකුගේ ගිණුමෙන් නො සිතූතහවුරුකේ තයක් ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Verify the unusual request with the real person another way",
        "si": "අසාමාන්‍ය ඉල්ලීම සැබෑපුද්ගලයාසමඟ වෙනත් ක්‍රමයකින් තහවුරුකරන්න"
      },
      {
        "en": "Trust a familiar profile photo alone",
        "si": "හුරුපුරුදුපැතිකඩ පින්තූරය පමණක් විශ්වාස කරන්න"
      },
      {
        "en": "Share your login details to show trust",
        "si": "විශ්වාසය පෙන්වීමට පිවිසුම් තො රතුරුදෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Friends, family and social proof",
    "explanation": {
      "en": "Familiar identities can be impersonated or compromised.",
      "si": "හුරුපුරුදුඅනන්‍ය තාඅනුකරණය හෝ අත්පත් කරගත හැක."
    }
  },
  {
    "id": "SE-N-14",
    "skill": "SE",
    "stage": "normal",
    "num": 14,
    "prompt": {
      "en": "A friend’s account sends an urgent message asking for cash, but the wording seems unusual. What is safest?",
      "si": "මිතුරෙකුගේ ගිණුමෙන් හදිසිමුදල් ඉල්ලීමක් එන නමුත් ලියන ආකාරය අමුතුයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Trust a familiar profile photo alone",
        "si": "හුරුපුරුදුපැතිකඩ පින්තූරය පමණක් විශ්වාස කරන්න"
      },
      {
        "en": "Share your login details to show trust",
        "si": "විශ්වාසය පෙන්වීමට පිවිසුම් තො රතුරුදෙන්න"
      },
      {
        "en": "Verify the unusual request with the real person another way",
        "si": "අසාමාන්‍ය ඉල්ලීම සැබෑපුද්ගලයාසමඟ වෙනත් ක්‍රමයකින් තහවුරුකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Friends, family and social proof",
    "explanation": {
      "en": "Familiar identities can be impersonated or compromised.",
      "si": "හුරුපුරුදුඅනන්‍ය තාඅනුකරණය හෝ අත්පත් කරගත හැක."
    }
  },
  {
    "id": "SE-N-15",
    "skill": "SE",
    "stage": "normal",
    "num": 15,
    "prompt": {
      "en": "A community group shares a story “everyone believes”. What should you check before donating?",
      "si": "ප්‍රජාකණ්ඩායමක හැමෝ ම විශ්වාස කරන කතාවක් බෙදාගනී. පරිත්‍යාග කිරීමට පෙර පරීක්ෂාකළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Trust a familiar profile photo alone",
        "si": "හුරුපුරුදුපැතිකඩ පින්තූරය පමණක් විශ්වාස කරන්න"
      },
      {
        "en": "Verify the unusual request with the real person another way",
        "si": "අසාමාන්‍ය ඉල්ලීම සැබෑපුද්ගලයාසමඟ වෙනත් ක්‍රමයකින් තහවුරුකරන්න"
      },
      {
        "en": "Share your login details to show trust",
        "si": "විශ්වාසය පෙන්වීමට පිවිසුම් තො රතුරුදෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Friends, family and social proof",
    "explanation": {
      "en": "Familiar identities can be impersonated or compromised.",
      "si": "හුරුපුරුදුඅනන්‍ය තාඅනුකරණය හෝ අත්පත් කරගත හැක."
    }
  },
  {
    "id": "SE-E-01",
    "skill": "SE",
    "stage": "easy",
    "num": 1,
    "prompt": {
      "en": "A stranger says “I am an officer” and asks for your password. What should you do?",
      "si": "නො දන්නාකෙ නෙ ක් මම නිලධාරියෙක් කියාමුරපදය ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Trust the uniform in a profile picture",
        "si": "පැතිකඩ පින්තූරයේ නිල ඇඳුම විශ්වාස කරන්න"
      },
      {
        "en": "Ask a trusted organisation directly before responding",
        "si": "පිළිතුරුදීමට පෙර විශ්වාසදායක ආයතනයෙන්ම විමසන්න"
      },
      {
        "en": "Give private details to avoid trouble",
        "si": "ගැටලුවක් නො වීමට පෞ ද්ගලික විස්තර දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Authority and identity",
    "explanation": {
      "en": "People can pretend to hold positions of authority online.",
      "si": "අන්තර් ජාලයේ පුද්ගලයන් බලධාරීන් ලෙස පෙනීසිටිය හැක."
    }
  },
  {
    "id": "SE-E-02",
    "skill": "SE",
    "stage": "easy",
    "num": 2,
    "prompt": {
      "en": "Someone with a bank logo in their photo requests your PIN. What is safest?",
      "si": "පින්තූරයේ බැංකුලාංඡනයක් ඇතිකෙ නෙ ක් PIN අංකය ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Ask a trusted organisation directly before responding",
        "si": "පිළිතුරුදීමට පෙර විශ්වාසදායක ආයතනයෙන්ම විමසන්න"
      },
      {
        "en": "Trust the uniform in a profile picture",
        "si": "පැතිකඩ පින්තූරයේ නිල ඇඳුම විශ්වාස කරන්න"
      },
      {
        "en": "Give private details to avoid trouble",
        "si": "ගැටලුවක් නො වීමට පෞ ද්ගලික විස්තර දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Authority and identity",
    "explanation": {
      "en": "People can pretend to hold positions of authority online.",
      "si": "අන්තර් ජාලයේ පුද්ගලයන් බලධාරීන් ලෙස පෙනීසිටිය හැක."
    }
  },
  {
    "id": "SE-E-03",
    "skill": "SE",
    "stage": "easy",
    "num": 3,
    "prompt": {
      "en": "A caller says they are from your school but you do not recognise them. What is safest?",
      "si": "පාසලෙන් කියන නමුත් ඔබ නො හඳුනන කෙ නෙ ක් අමතයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Trust the uniform in a profile picture",
        "si": "පැතිකඩ පින්තූරයේ නිල ඇඳුම විශ්වාස කරන්න"
      },
      {
        "en": "Give private details to avoid trouble",
        "si": "ගැටලුවක් නො වීමට පෞ ද්ගලික විස්තර දෙන්න"
      },
      {
        "en": "Ask a trusted organisation directly before responding",
        "si": "පිළිතුරුදීමට පෙර විශ්වාසදායක ආයතනයෙන්ම විමසන්න"
      }
    ],
    "answer": 2,
    "concept": "Authority and identity",
    "explanation": {
      "en": "People can pretend to hold positions of authority online.",
      "si": "අන්තර් ජාලයේ පුද්ගලයන් බලධාරීන් ලෙස පෙනීසිටිය හැක."
    }
  },
  {
    "id": "SE-E-04",
    "skill": "SE",
    "stage": "easy",
    "num": 4,
    "prompt": {
      "en": "A message says “Hurry, or you lose your account!” What is a safe response?",
      "si": "ඉක්මන් කරන්න, නැත්නම් ගිණුම නැතිවේ !” කියන පණිවිඩයක් ලැබේ . ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Panic and follow every instruction",
        "si": "කලබල වීසියලුඋපදෙස් අනුගමනය කරන්න"
      },
      {
        "en": "Take time to verify the story",
        "si": "කතාව තහවුරුකිරීමට කාලය ගන්න"
      },
      {
        "en": "Share your password to end the call",
        "si": "ඇමතුම නවත්වන්න මුරපදය දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Fear and pressure",
    "explanation": {
      "en": "A legitimate request can withstand reasonable verification.",
      "si": "සැබෑඉල්ලීමක් සාධාරණ තහවුරුකිරීමක් ඉවසිය යුතුයි."
    }
  },
  {
    "id": "SE-E-05",
    "skill": "SE",
    "stage": "easy",
    "num": 5,
    "prompt": {
      "en": "A caller shouts and demands money immediately. What should you do?",
      "si": "ඇමතුම්කරුවෙකුකෑගසාවහාම මුදල් ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Take time to verify the story",
        "si": "කතාව තහවුරුකිරීමට කාලය ගන්න"
      },
      {
        "en": "Panic and follow every instruction",
        "si": "කලබල වීසියලුඋපදෙස් අනුගමනය කරන්න"
      },
      {
        "en": "Share your password to end the call",
        "si": "ඇමතුම නවත්වන්න මුරපදය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Fear and pressure",
    "explanation": {
      "en": "A legitimate request can withstand reasonable verification.",
      "si": "සැබෑඉල්ලීමක් සාධාරණ තහවුරුකිරීමක් ඉවසිය යුතුයි."
    }
  },
  {
    "id": "SE-E-06",
    "skill": "SE",
    "stage": "easy",
    "num": 6,
    "prompt": {
      "en": "A person says “Do not think; click now!” What is safest?",
      "si": "කෙ නෙ ක් හිතන්න එපා; දැන්ම ඔබන්න!” කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Panic and follow every instruction",
        "si": "කලබල වීසියලුඋපදෙස් අනුගමනය කරන්න"
      },
      {
        "en": "Share your password to end the call",
        "si": "ඇමතුම නවත්වන්න මුරපදය දෙන්න"
      },
      {
        "en": "Take time to verify the story",
        "si": "කතාව තහවුරුකිරීමට කාලය ගන්න"
      }
    ],
    "answer": 2,
    "concept": "Fear and pressure",
    "explanation": {
      "en": "A legitimate request can withstand reasonable verification.",
      "si": "සැබෑඉල්ලීමක් සාධාරණ තහවුරුකිරීමක් ඉවසිය යුතුයි."
    }
  },
  {
    "id": "SE-E-07",
    "skill": "SE",
    "stage": "easy",
    "num": 7,
    "prompt": {
      "en": "A message promises a free gift if you open a strange link. What should you do?",
      "si": "අමුතුලින්ක් එකක් ඇරියො ත් නො මිලේ තෑග්ගක් ලැබෙන බව පණිවිඩයක් කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Share it with ten people",
        "si": "තවත් දස දෙනෙ කුට යවන්න"
      },
      {
        "en": "Do not open the unexpected gift link",
        "si": "නො සිතූතෑගිලින්ක් එක නො අරින්න"
      },
      {
        "en": "Enter your password to see the gift",
        "si": "තෑග්ග බැලීමට මුරපදය ඇතුළත් කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Gifts and curiosity",
    "explanation": {
      "en": "Curiosity should not override verification.",
      "si": "කුතුහලය නිසාතහවුරුකිරීම මග නො හැරිය යුතුයි."
    }
  },
  {
    "id": "SE-E-08",
    "skill": "SE",
    "stage": "easy",
    "num": 8,
    "prompt": {
      "en": "A website offers a free phone if you enter your password. What is safest?",
      "si": "මුරපදය දුන්නො ත් නො මිලේ දුරකථනයක් දෙන බව අඩවියක් කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Do not open the unexpected gift link",
        "si": "නො සිතූතෑගිලින්ක් එක නො අරින්න"
      },
      {
        "en": "Share it with ten people",
        "si": "තවත් දස දෙනෙ කුට යවන්න"
      },
      {
        "en": "Enter your password to see the gift",
        "si": "තෑග්ග බැලීමට මුරපදය ඇතුළත් කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Gifts and curiosity",
    "explanation": {
      "en": "Curiosity should not override verification.",
      "si": "කුතුහලය නිසාතහවුරුකිරීම මග නො හැරිය යුතුයි."
    }
  },
  {
    "id": "SE-E-09",
    "skill": "SE",
    "stage": "easy",
    "num": 9,
    "prompt": {
      "en": "An unknown app promises free mobile data. Should you install it immediately?",
      "si": "නො දන්නාඇප් එකක් නො මිලේ දත්ත ලබාදෙන බව කියයි. එය වහාම ස්ථාපනය කළ යුතුද?"
    },
    "options": [
      {
        "en": "Share it with ten people",
        "si": "තවත් දස දෙනෙ කුට යවන්න"
      },
      {
        "en": "Enter your password to see the gift",
        "si": "තෑග්ග බැලීමට මුරපදය ඇතුළත් කරන්න"
      },
      {
        "en": "Do not open the unexpected gift link",
        "si": "නො සිතූතෑගිලින්ක් එක නො අරින්න"
      }
    ],
    "answer": 2,
    "concept": "Gifts and curiosity",
    "explanation": {
      "en": "Curiosity should not override verification.",
      "si": "කුතුහලය නිසාතහවුරුකිරීම මග නො හැරිය යුතුයි."
    }
  },
  {
    "id": "SE-E-10",
    "skill": "SE",
    "stage": "easy",
    "num": 10,
    "prompt": {
      "en": "A big red pop-up tells you to call a number to save your phone. What should you do?",
      "si": "දුරකථනය බේරාගැනීමට අංකයකට කතාකරන්න විශාල රතුඋත්පතන පණිවිඩයක් කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Call the number inside the alarming pop-up",
        "si": "බිය ගන්වන උත්පතන පණිවිඩයේ අංකයට අමතන්න"
      },
      {
        "en": "Close the pop-up and contact official support if needed",
        "si": "උත්පතන පණිවිඩය වසාඅවශ්‍ය නම් නිල සහාය අමතන්න"
      },
      {
        "en": "Give the caller control of your phone",
        "si": "ඇමතුම්කරුට දුරකථනය පාලනය කිරීමට දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Fake technical support",
    "explanation": {
      "en": "A webpage warning is not proof that a caller can fix your device.",
      "si": "වෙබ් පිටුවේ අනතුරුඇඟවීමකින් ඇමතුම්කරුට උපාංගය අලුත්වැඩියාකළ හැකිබව තහවුරු නො වේ"
    }
  },
  {
    "id": "SE-E-11",
    "skill": "SE",
    "stage": "easy",
    "num": 11,
    "prompt": {
      "en": "Someone calls you unexpectedly to repair your email. What is safest?",
      "si": "ඊමේල් එක අලුත්වැඩියාකිරීමට නො සිතූඇමතුමක් එයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Close the pop-up and contact official support if needed",
        "si": "උත්පතන පණිවිඩය වසාඅවශ්‍ය නම් නිල සහාය අමතන්න"
      },
      {
        "en": "Call the number inside the alarming pop-up",
        "si": "බිය ගන්වන උත්පතන පණිවිඩයේ අංකයට අමතන්න"
      },
      {
        "en": "Give the caller control of your phone",
        "si": "ඇමතුම්කරුට දුරකථනය පාලනය කිරීමට දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Fake technical support",
    "explanation": {
      "en": "A webpage warning is not proof that a caller can fix your device.",
      "si": "වෙබ් පිටුවේ අනතුරුඇඟවීමකින් ඇමතුම්කරුට උපාංගය අලුත්වැඩියාකළ හැකිබව තහවුරු නො වේ"
    }
  },
  {
    "id": "SE-E-12",
    "skill": "SE",
    "stage": "easy",
    "num": 12,
    "prompt": {
      "en": "A stranger asks to see your entire phone screen to “help”. What should you do?",
      "si": "උදව් කිරීමට නො දන්නාකෙ නෙ ක් දුරකථන තිරයම පෙන්වන්න කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Call the number inside the alarming pop-up",
        "si": "බිය ගන්වන උත්පතන පණිවිඩයේ අංකයට අමතන්න"
      },
      {
        "en": "Give the caller control of your phone",
        "si": "ඇමතුම්කරුට දුරකථනය පාලනය කිරීමට දෙන්න"
      },
      {
        "en": "Close the pop-up and contact official support if needed",
        "si": "උත්පතන පණිවිඩය වසාඅවශ්‍ය නම් නිල සහාය අමතන්න"
      }
    ],
    "answer": 2,
    "concept": "Fake technical support",
    "explanation": {
      "en": "A webpage warning is not proof that a caller can fix your device.",
      "si": "වෙබ් පිටුවේ අනතුරුඇඟවීමකින් ඇමතුම්කරුට උපාංගය අලුත්වැඩියාකළ හැකිබව තහවුරු නො වේ"
    }
  },
  {
    "id": "SE-E-13",
    "skill": "SE",
    "stage": "easy",
    "num": 13,
    "prompt": {
      "en": "Your friend’s photo appears on an account asking for your OTP. What should you do?",
      "si": "මිතුරාගේ පින්තූරයක් ඇතිගිණුමක් OTP ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Send a verification code immediately",
        "si": "වහාම තහවුරුකිරීමේ කේ තයක් යවන්න"
      },
      {
        "en": "Call the person using a number you already know",
        "si": "කලින්ම දන්නාඅංකයකින් ඒ පුද්ගලයාඅමතන්න"
      },
      {
        "en": "Believe it because several accounts reposted it",
        "si": "ගිණුම් කිහිපයක් නැවත පළ කළ නිසාවිශ්වාස කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Friends, family and social proof",
    "explanation": {
      "en": "Popularity does not guarantee authenticity.",
      "si": "ජනප්‍රිය බව පමණක් සැබෑබව තහවුරුනො කරයි."
    }
  },
  {
    "id": "SE-E-14",
    "skill": "SE",
    "stage": "easy",
    "num": 14,
    "prompt": {
      "en": "A new number claims to be your mother and asks for money. What is safest?",
      "si": "නව අංකයකින් මම ඔබේ අම්මා කියාමුදල් ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Call the person using a number you already know",
        "si": "කලින්ම දන්නාඅංකයකින් ඒ පුද්ගලයාඅමතන්න"
      },
      {
        "en": "Send a verification code immediately",
        "si": "වහාම තහවුරුකිරීමේ කේ තයක් යවන්න"
      },
      {
        "en": "Believe it because several accounts reposted it",
        "si": "ගිණුම් කිහිපයක් නැවත පළ කළ නිසාවිශ්වාස කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Friends, family and social proof",
    "explanation": {
      "en": "Popularity does not guarantee authenticity.",
      "si": "ජනප්‍රිය බව පමණක් සැබෑබව තහවුරුනො කරයි."
    }
  },
  {
    "id": "SE-E-15",
    "skill": "SE",
    "stage": "easy",
    "num": 15,
    "prompt": {
      "en": "A post has many likes but asks for your bank login. What should you do?",
      "si": "පළ කිරීමකට බො හෝ likes තිබුණත් බැංකුපිවිසුම ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Send a verification code immediately",
        "si": "වහාම තහවුරුකිරීමේ කේ තයක් යවන්න"
      },
      {
        "en": "Believe it because several accounts reposted it",
        "si": "ගිණුම් කිහිපයක් නැවත පළ කළ නිසාවිශ්වාස කරන්න"
      },
      {
        "en": "Call the person using a number you already know",
        "si": "කලින්ම දන්නාඅංකයකින් ඒ පුද්ගලයාඅමතන්න"
      }
    ],
    "answer": 2,
    "concept": "Friends, family and social proof",
    "explanation": {
      "en": "Popularity does not guarantee authenticity.",
      "si": "ජනප්‍රිය බව පමණක් සැබෑබව තහවුරුනො කරයි."
    }
  },
  {
    "id": "SE-H-01",
    "skill": "SE",
    "stage": "hard",
    "num": 1,
    "prompt": {
      "en": "An email appears to come from the head of your organisation requesting an urgent confidential payment. What should you do?",
      "si": "ආයතන ප්‍රධානියාගෙන් වගේ පෙනෙ න ඊමේල් එකක් හදිසිරහසිගත ගෙවීමක් ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Trust the employee badge photograph alone",
        "si": "සේවක හැඳුනුම්පත් ඡායාරූපය පමණක් විශ්වාස කරන්න"
      },
      {
        "en": "Override policy because the request sounds urgent",
        "si": "ඉල්ලීම හදිසිනිසාප්‍රතිපත්තිය මග හරින්න"
      },
      {
        "en": "Use the company’s official directory and follow verification procedure",
        "si": "සමාගමේ නිල නාමාවලිය සහ තහවුරුකිරීමේ ක්‍රියාවලිය භාවිත කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Authority and identity",
    "explanation": {
      "en": "Attackers can imitate senior staff and support workers; established procedures reduce risk.",
      "si": "ප්‍රහාරකයන් ජ්‍යෙෂ්ඨ සේවකයන් සහ සහාය සේවකයන් අනුකරණය කළ හැක; නියමිත ක්‍රම අවදානම අඩුකරයි."
    }
  },
  {
    "id": "SE-H-02",
    "skill": "SE",
    "stage": "hard",
    "num": 2,
    "prompt": {
      "en": "A person sends a photograph of an ID badge and asks you to bypass an established verification process. What is safest?",
      "si": "හැඳුනුම්පත් ඡායාරූපයක් එවානියමිත තහවුරුකිරීම මග හරින්න කෙ නෙ ක් ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Trust the employee badge photograph alone",
        "si": "සේවක හැඳුනුම්පත් ඡායාරූපය පමණක් විශ්වාස කරන්න"
      },
      {
        "en": "Use the company’s official directory and follow verification procedure",
        "si": "සමාගමේ නිල නාමාවලිය සහ තහවුරුකිරීමේ ක්‍රියාවලිය භාවිත කරන්න"
      },
      {
        "en": "Override policy because the request sounds urgent",
        "si": "ඉල්ලීම හදිසිනිසාප්‍රතිපත්තිය මග හරින්න"
      }
    ],
    "answer": 1,
    "concept": "Authority and identity",
    "explanation": {
      "en": "Attackers can imitate senior staff and support workers; established procedures reduce risk.",
      "si": "ප්‍රහාරකයන් ජ්‍යෙෂ්ඨ සේවකයන් සහ සහාය සේවකයන් අනුකරණය කළ හැක; නියමිත ක්‍රම අවදානම අඩුකරයි."
    }
  },
  {
    "id": "SE-H-03",
    "skill": "SE",
    "stage": "hard",
    "num": 3,
    "prompt": {
      "en": "A voice call imitates an IT administrator and requests a password reset by an unrecognised URL. What should you do? IT",
      "si": "පරිපාලකයෙකුලෙස හඬින් පෙනීසිට නො හුරු URL එකකින් මුරපදය වෙනස් කරන්න කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Use the company’s official directory and follow verification procedure",
        "si": "සමාගමේ නිල නාමාවලිය සහ තහවුරුකිරීමේ ක්‍රියාවලිය භාවිත කරන්න"
      },
      {
        "en": "Trust the employee badge photograph alone",
        "si": "සේවක හැඳුනුම්පත් ඡායාරූපය පමණක් විශ්වාස කරන්න"
      },
      {
        "en": "Override policy because the request sounds urgent",
        "si": "ඉල්ලීම හදිසිනිසාප්‍රතිපත්තිය මග හරින්න"
      }
    ],
    "answer": 0,
    "concept": "Authority and identity",
    "explanation": {
      "en": "Attackers can imitate senior staff and support workers; established procedures reduce risk.",
      "si": "ප්‍රහාරකයන් ජ්‍යෙෂ්ඨ සේවකයන් සහ සහාය සේවකයන් අනුකරණය කළ හැක; නියමිත ක්‍රම අවදානම අඩුකරයි."
    }
  },
  {
    "id": "SE-H-04",
    "skill": "SE",
    "stage": "hard",
    "num": 4,
    "prompt": {
      "en": "A “limited-time compliance audit” threatens a fine unless you disclose customer information immediately. What is safest?",
      "si": "සීමිත කාල පරීක්ෂාවක් කියාවහාම පාරිභෝ ගික තො රතුරුනො දුන්නො ත් දඩයක් දෙන බව තර්ජ නය කරයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Accept an artificial deadline as proof",
        "si": "කෘත්‍රිම කාල සීමාව සාක්ෂියක් ලෙස පිළිගන්න"
      },
      {
        "en": "Skip normal approvals because the caller sounds distressed",
        "si": "ඇමතුම්කරුකනස්සල්ලෙන් නිසාසාමාන්‍ය අනුමැතිය මග හරින්න"
      },
      {
        "en": "Document the request and confirm it independently despite the deadline",
        "si": "කාල සීමාව තිබුණත් ඉල්ලීම සටහන් කර ස්වාධීනව තහවුරුකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Fear and pressure",
    "explanation": {
      "en": "Artificial urgency is designed to suppress independent checking.",
      "si": "කෘත්‍රිම හදිසිය ස්වාධීන පරීක්ෂාව නවත්වන්න සැලසුම් කර ඇත."
    }
  },
  {
    "id": "SE-H-05",
    "skill": "SE",
    "stage": "hard",
    "num": 5,
    "prompt": {
      "en": "A message uses a genuine recent incident to insist that normal financial approvals must be skipped. What do you do?",
      "si": "සැබෑමෑත සිදුවීමක් යො දාසාමාන්‍ය මුදල් අනුමැතිය මග හැරිය යුතුබව පණිවිඩයක් කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Accept an artificial deadline as proof",
        "si": "කෘත්‍රිම කාල සීමාව සාක්ෂියක් ලෙස පිළිගන්න"
      },
      {
        "en": "Document the request and confirm it independently despite the deadline",
        "si": "කාල සීමාව තිබුණත් ඉල්ලීම සටහන් කර ස්වාධීනව තහවුරුකරන්න"
      },
      {
        "en": "Skip normal approvals because the caller sounds distressed",
        "si": "ඇමතුම්කරුකනස්සල්ලෙන් නිසාසාමාන්‍ය අනුමැතිය මග හරින්න"
      }
    ],
    "answer": 1,
    "concept": "Fear and pressure",
    "explanation": {
      "en": "Artificial urgency is designed to suppress independent checking.",
      "si": "කෘත්‍රිම හදිසිය ස්වාධීන පරීක්ෂාව නවත්වන්න සැලසුම් කර ඇත."
    }
  },
  {
    "id": "SE-H-06",
    "skill": "SE",
    "stage": "hard",
    "num": 6,
    "prompt": {
      "en": "An emotional caller says a relative is injured but forbids you from calling anyone else. What is safest?",
      "si": "ඥාතියෙකුතුවාල වීඇතිබව හැඟීම්බර ඇමතුම්කරුවෙකුකියන අතර වෙනත් කිසිවෙකුට කතානො කරන්න කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Document the request and confirm it independently despite the deadline",
        "si": "කාල සීමාව තිබුණත් ඉල්ලීම සටහන් කර ස්වාධීනව තහවුරුකරන්න"
      },
      {
        "en": "Accept an artificial deadline as proof",
        "si": "කෘත්‍රිම කාල සීමාව සාක්ෂියක් ලෙස පිළිගන්න"
      },
      {
        "en": "Skip normal approvals because the caller sounds distressed",
        "si": "ඇමතුම්කරුකනස්සල්ලෙන් නිසාසාමාන්‍ය අනුමැතිය මග හරින්න"
      }
    ],
    "answer": 0,
    "concept": "Fear and pressure",
    "explanation": {
      "en": "Artificial urgency is designed to suppress independent checking.",
      "si": "කෘත්‍රිම හදිසිය ස්වාධීන පරීක්ෂාව නවත්වන්න සැලසුම් කර ඇත."
    }
  },
  {
    "id": "SE-H-07",
    "skill": "SE",
    "stage": "hard",
    "num": 7,
    "prompt": {
      "en": "An unknown USB drive labelled “staff salaries” is found near your workplace. What is safest?",
      "si": "සේවක වැටුප් ලෙස නම් කළ නො දන්නා USB එකක් සේවාස්ථානය අසල හමුවේ . ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Open an unknown USB drive to identify its owner",
        "si": "අයිතිකරුහඳුනාගැනීමට නො දන්නා USB එක අරින්න"
      },
      {
        "en": "Grant all requested app permissions for a discount",
        "si": "වට්ටමට ඇප් එක ඉල්ලන සියලුඅවසර දෙන්න"
      },
      {
        "en": "Check the source and permissions before using the offered resource",
        "si": "දීමනාව භාවිතයට පෙර මූලාශ්‍රය සහ අවසර පරීක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Gifts and curiosity",
    "explanation": {
      "en": "Bait can appear as a file, device, free service or attractive reward.",
      "si": "ඇමක් ගො නුවක්, උපාංගයක්, නො මිලේ සේවාවක් හෝ ත්‍යාගයක් ලෙස පෙනිය හැක."
    }
  },
  {
    "id": "SE-H-08",
    "skill": "SE",
    "stage": "hard",
    "num": 8,
    "prompt": {
      "en": "A “free exam answer” file demands broad device permissions. What should you do?",
      "si": "නො මිලේ විභාග පිළිතුරු ගො නුවක් උපාංගයට පුළුල් අවසර ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Open an unknown USB drive to identify its owner",
        "si": "අයිතිකරුහඳුනාගැනීමට නො දන්නා USB එක අරින්න"
      },
      {
        "en": "Check the source and permissions before using the offered resource",
        "si": "දීමනාව භාවිතයට පෙර මූලාශ්‍රය සහ අවසර පරීක්ෂාකරන්න"
      },
      {
        "en": "Grant all requested app permissions for a discount",
        "si": "වට්ටමට ඇප් එක ඉල්ලන සියලුඅවසර දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Gifts and curiosity",
    "explanation": {
      "en": "Bait can appear as a file, device, free service or attractive reward.",
      "si": "ඇමක් ගො නුවක්, උපාංගයක්, නො මිලේ සේවාවක් හෝ ත්‍යාගයක් ලෙස පෙනිය හැක."
    }
  },
  {
    "id": "SE-H-09",
    "skill": "SE",
    "stage": "hard",
    "num": 9,
    "prompt": {
      "en": "A software extension promises a discount if you allow it to read every webpage. What is safest?",
      "si": "සෑම වෙබ් පිටුවක්ම කියවීමට ඉඩ දුන්නො ත් වට්ටමක් දෙන බව මෘදුකාංග දිගුවක් කියයි. ආරක්ෂිතම දේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Check the source and permissions before using the offered resource",
        "si": "දීමනාව භාවිතයට පෙර මූලාශ්‍රය සහ අවසර පරීක්ෂාකරන්න"
      },
      {
        "en": "Open an unknown USB drive to identify its owner",
        "si": "අයිතිකරුහඳුනාගැනීමට නො දන්නා USB එක අරින්න"
      },
      {
        "en": "Grant all requested app permissions for a discount",
        "si": "වට්ටමට ඇප් එක ඉල්ලන සියලුඅවසර දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Gifts and curiosity",
    "explanation": {
      "en": "Bait can appear as a file, device, free service or attractive reward.",
      "si": "ඇමක් ගො නුවක්, උපාංගයක්, නො මිලේ සේවාවක් හෝ ත්‍යාගයක් ලෙස පෙනිය හැක."
    }
  },
  {
    "id": "SE-H-10",
    "skill": "SE",
    "stage": "hard",
    "num": 10,
    "prompt": {
      "en": "You accidentally grant remote desktop access to an unexpected tech-support caller. What should you do?",
      "si": "නො සිතූතාක්ෂණික ඇමතුම්කරුවෙකුට වැරදීමකින් දුරස්ථ පාලන ප්‍රවේශය දීඇත. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Continue because the remote helper seems polite",
        "si": "දුරස්ථ සහායකයාකරුණාවන්ත නිසාදිගටම කරගෙන යන්න"
      },
      {
        "en": "Send banking statements to finish the repair",
        "si": "අලුත්වැඩියාව අවසන් කිරීමට බැංකුප්‍රකාශ යවන්න"
      },
      {
        "en": "Stop remote access, disconnect if necessary and seek trusted technical help",
        "si": "දුරස්ථ ප්‍රවේශය නවතාඅවශ්‍ය නම් සම්බන්ධතාව විසන්ධිකර විශ්වාසදායක තාක්ෂණික උදව් ලබාගන්න"
      }
    ],
    "answer": 2,
    "concept": "Fake technical support",
    "explanation": {
      "en": "Remote-access scams can expose devices and accounts even when the conversation sounds friendly.",
      "si": "දුරස්ථ ප්‍රවේශ වංචාවකින් සංවාදය මිත්‍රශීලීවුවත් උපාංග සහ ගිණුම් හෙළිවිය හැක."
    }
  },
  {
    "id": "SE-H-11",
    "skill": "SE",
    "stage": "hard",
    "num": 11,
    "prompt": {
      "en": "A fake helpdesk request asks you to disable antivirus protection during an online banking session. What is safest?",
      "si": "ව් ‍යාජ සහාය සේවාවක් අන්තර් ජාල බැංකුභාවිතයේදී antivirus නවත්වන්න කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Continue because the remote helper seems polite",
        "si": "දුරස්ථ සහායකයාකරුණාවන්ත නිසාදිගටම කරගෙන යන්න"
      },
      {
        "en": "Stop remote access, disconnect if necessary and seek trusted technical help",
        "si": "දුරස්ථ ප්‍රවේශය නවතාඅවශ්‍ය නම් සම්බන්ධතාව විසන්ධිකර විශ්වාසදායක තාක්ෂණික උදව් ලබාගන්න"
      },
      {
        "en": "Send banking statements to finish the repair",
        "si": "අලුත්වැඩියාව අවසන් කිරීමට බැංකුප්‍රකාශ යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Fake technical support",
    "explanation": {
      "en": "Remote-access scams can expose devices and accounts even when the conversation sounds friendly.",
      "si": "දුරස්ථ ප්‍රවේශ වංචාවකින් සංවාදය මිත්‍රශීලීවුවත් උපාංග සහ ගිණුම් හෙළිවිය හැක."
    }
  },
  {
    "id": "SE-H-12",
    "skill": "SE",
    "stage": "hard",
    "num": 12,
    "prompt": {
      "en": "A website warning connects you to a caller who wants payment to remove a supposed virus. What should you do?",
      "si": "වෙබ් අනතුරුඇඟවීමකින් සම්බන්ධ වන ඇමතුම්කරුවෙකුවෛරසයක් ඉවත් කිරීමට මුදල් ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Stop remote access, disconnect if necessary and seek trusted technical help",
        "si": "දුරස්ථ ප්‍රවේශය නවතාඅවශ්‍ය නම් සම්බන්ධතාව විසන්ධිකර විශ්වාසදායක තාක්ෂණික උදව් ලබාගන්න"
      },
      {
        "en": "Continue because the remote helper seems polite",
        "si": "දුරස්ථ සහායකයාකරුණාවන්ත නිසාදිගටම කරගෙන යන්න"
      },
      {
        "en": "Send banking statements to finish the repair",
        "si": "අලුත්වැඩියාව අවසන් කිරීමට බැංකුප්‍රකාශ යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Fake technical support",
    "explanation": {
      "en": "Remote-access scams can expose devices and accounts even when the conversation sounds friendly.",
      "si": "දුරස්ථ ප්‍රවේශ වංචාවකින් සංවාදය මිත්‍රශීලීවුවත් උපාංග සහ ගිණුම් හෙළිවිය හැක."
    }
  },
  {
    "id": "SE-H-13",
    "skill": "SE",
    "stage": "hard",
    "num": 13,
    "prompt": {
      "en": "You receive an audio message that closely resembles your manager asking to buy vouchers secretly. What is safest?",
      "si": "කළමනාකරුගේ හඬට ඉතාසමාන පණිවිඩයක් රහසේ වවුචර් ගන්න කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Assume a realistic voice note is sufficient proof",
        "si": "සැබෑලෙස ඇසෙන හඬ පණිවිඩය ප්‍රමාණවත් සාක්ෂියක් ලෙස සිතන්න"
      },
      {
        "en": "Pay secretly because the story sounds emotional",
        "si": "කතාව හැඟීම්බර නිසාරහසින් මුදල් ගෙවන්න"
      },
      {
        "en": "Check through an established family or workplace channel and protect privacy",
        "si": "පවුලේ හෝ සේවාස්ථානයේ දන්නාක්‍රමයකින් තහවුරුකර පෞ ද්ගලිකත්වය රකින්න"
      }
    ],
    "answer": 2,
    "concept": "Friends, family and social proof",
    "explanation": {
      "en": "Manipulated voices and coordinated accounts may add false credibility to requests.",
      "si": "වෙනස් කළ හඬ සහ සම්බන්ධිත ගිණුම් ඉල්ලීම්වලට ව් ‍යාජ විශ්වාසයක් ලබාදිය හැක."
    }
  },
  {
    "id": "SE-H-14",
    "skill": "SE",
    "stage": "hard",
    "num": 14,
    "prompt": {
      "en": "An acquaintance’s account posts a dramatic emergency and multiple coordinated accounts confirm it. What should you do?",
      "si": "හඳුනන කෙ නෙ කුගේ ගිණුමක හදිසිසිදුවීමක් පළ වන අතර ගිණුම් කිහිපයක් එකම දේතහවුරුකරයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Assume a realistic voice note is sufficient proof",
        "si": "සැබෑලෙස ඇසෙන හඬ පණිවිඩය ප්‍රමාණවත් සාක්ෂියක් ලෙස සිතන්න"
      },
      {
        "en": "Check through an established family or workplace channel and protect privacy",
        "si": "පවුලේ හෝ සේවාස්ථානයේ දන්නාක්‍රමයකින් තහවුරුකර පෞ ද්ගලිකත්වය රකින්න"
      },
      {
        "en": "Pay secretly because the story sounds emotional",
        "si": "කතාව හැඟීම්බර නිසාරහසින් මුදල් ගෙවන්න"
      }
    ],
    "answer": 1,
    "concept": "Friends, family and social proof",
    "explanation": {
      "en": "Manipulated voices and coordinated accounts may add false credibility to requests.",
      "si": "වෙනස් කළ හඬ සහ සම්බන්ධිත ගිණුම් ඉල්ලීම්වලට ව් ‍යාජ විශ්වාසයක් ලබාදිය හැක."
    }
  },
  {
    "id": "SE-H-15",
    "skill": "SE",
    "stage": "hard",
    "num": 15,
    "prompt": {
      "en": "A video call appears to show someone you know, but they request an uncharacteristic confidential transfer. What is safest?",
      "si": "වීඩියෝ ඇමතුමේ දන්නාකෙ නෙ ක් වගේ පෙනුණත් ඔහුට අසාමාන්‍ය රහසිගත මුදල් මාරුවක් ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Check through an established family or workplace channel and protect privacy",
        "si": "පවුලේ හෝ සේවාස්ථානයේ දන්නාක්‍රමයකින් තහවුරුකර පෞ ද්ගලිකත්වය රකින්න"
      },
      {
        "en": "Assume a realistic voice note is sufficient proof",
        "si": "සැබෑලෙස ඇසෙන හඬ පණිවිඩය ප්‍රමාණවත් සාක්ෂියක් ලෙස සිතන්න"
      },
      {
        "en": "Pay secretly because the story sounds emotional",
        "si": "කතාව හැඟීම්බර නිසාරහසින් මුදල් ගෙවන්න"
      }
    ],
    "answer": 0,
    "concept": "Friends, family and social proof",
    "explanation": {
      "en": "Manipulated voices and coordinated accounts may add false credibility to requests.",
      "si": "වෙනස් කළ හඬ සහ සම්බන්ධිත ගිණුම් ඉල්ලීම්වලට ව් ‍යාජ විශ්වාසයක් ලබාදිය හැක. ආරක්ෂිත අන්තර් ජාල භාවිතය දිලානිදන්නාසේවාවක් සො යනවා. ඇයට සමාන ලෙස පෙනෙ න වෙබ් අඩවිදෙකක් හමු වෙනවා. ලාංඡනය හුරුපුරුදුවුණත් වෙබ් ලිපිනය හො ඳින් පරීක්ෂාකරන්න. අකුරක වෙනසක් වැදගත් වෙන්න පුළුවන්. බ්‍රවුසර අනතුරුඇඟවීම්, නො දන්නාබාගැනීම් සහ පො දු ජාල ගැනත් පරිස්සම් වෙන්න. දිලානිවිශ්වාසදායක නිල ලකුණ භාවිත කරනවා. දැන් ඔබත් ප්‍රශ්න පහළො වක් කරමු. අන්තර් ජාලයටත් රථවාහන ලාම්පුවගේ සංඥාතියෙනවා. අපිනවතින්න ඕන වෙලාව හඳුනාගමු. නො දන්නාබාගැනීම් සහ සැක ගෙවීම් ලින්ක් දුටුවො ත් නවතින්න. වෙබ් ලිපිනය සහ නම පරීක්ෂාකරන්න. අවශ්‍ය නම් විශ්වාසදායක කෙ නෙ කුගෙන් අහන්න. නිල සේවාවට සෘජුව පිවිසෙන්න, ආරක්ෂිත යාවත්කාලීන භාවිත කරන්න. දැන් පහසුප්‍රශ්න කරමු. අගුළුසලකුණ තිබුණත් අදාළ නැතිවසමක් ඇතිව් ‍යාජ පිටුවක් විය හැක. එකේ හුරුපුරුදුනමක් තිබුණත් සැබෑවසම වෙනස් වෙන්න පුළුවන්. සම්පූර්ණ ලිපිනය බලන්න. දිගුවකට ඉල්ලන අවසර සහ වලින් එන අමුතුසහතික ඉල්ලීම් හො ඳින් පරීක්ෂාකරන්න. පො දුඋපාංගවලින් ඉවත් වන්න. අවශ්‍ය නැතිඅවසර ඉවත් කරන්න. දැන් අභියෝ ගාත්මක ප්‍රශ්න බලමු. ප්‍රශ්න බැංකුව"
    }
  },
  {
    "id": "SB-N-01",
    "skill": "SB",
    "stage": "normal",
    "num": 1,
    "prompt": {
      "en": "A search result for your bank leads to a website with a slightly different spelling. What should you do?",
      "si": "බැංකුව සෙවූවිට අකුරුටිකක් වෙනස් වෙබ් අඩවියකට යො මුවෙයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Trust any result marked as an advert",
        "si": "දැන්වීමක් ලෙස ලකුණුවූඕනෑම ප්‍රතිඵලයක් විශ්වාස කරන්න"
      },
      {
        "en": "Check the exact site address and navigate through a trusted route",
        "si": "වෙබ් ලිපිනය හරියට පරීක්ෂාකර විශ්වාසදායක මාර්ග යකින් පිවිසෙන්න"
      },
      {
        "en": "Enter credentials into a lookalike website",
        "si": "සමාන ලෙස පෙනෙ න අඩවියකට පිවිසුම් තො රතුරුදෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Website addresses and search",
    "explanation": {
      "en": "Similar-looking domains and sponsored results can mislead people.",
      "si": "සමාන වසම් නාම සහ ප්‍රචාරිත ප්‍රතිඵල මිනිසුන් රවටාගත හැක."
    }
  },
  {
    "id": "SB-N-02",
    "skill": "SB",
    "stage": "normal",
    "num": 2,
    "prompt": {
      "en": "A sponsored result appears above the official government website. How should you decide which to open?",
      "si": "නිල රාජ්‍ය අඩවියට ඉහළින් ප්‍රචාරිත සෙවුම් ප්‍රතිඵලයක් පෙනේ . කුමන එක විවෘත කළ යුතුද?"
    },
    "options": [
      {
        "en": "Check the exact site address and navigate through a trusted route",
        "si": "වෙබ් ලිපිනය හරියට පරීක්ෂාකර විශ්වාසදායක මාර්ග යකින් පිවිසෙන්න"
      },
      {
        "en": "Trust any result marked as an advert",
        "si": "දැන්වීමක් ලෙස ලකුණුවූඕනෑම ප්‍රතිඵලයක් විශ්වාස කරන්න"
      },
      {
        "en": "Enter credentials into a lookalike website",
        "si": "සමාන ලෙස පෙනෙ න අඩවියකට පිවිසුම් තො රතුරුදෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Website addresses and search",
    "explanation": {
      "en": "Similar-looking domains and sponsored results can mislead people.",
      "si": "සමාන වසම් නාම සහ ප්‍රචාරිත ප්‍රතිඵල මිනිසුන් රවටාගත හැක."
    }
  },
  {
    "id": "SB-N-03",
    "skill": "SB",
    "stage": "normal",
    "num": 3,
    "prompt": {
      "en": "A message sends a short URL claiming to lead to a familiar mobile-wallet website. What is safest?",
      "si": "කෙ ටි URL එකක් හුරුපුරුදුවො ලට් වෙබ් අඩවියට යන බව පණිවිඩයක් කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Trust any result marked as an advert",
        "si": "දැන්වීමක් ලෙස ලකුණුවූඕනෑම ප්‍රතිඵලයක් විශ්වාස කරන්න"
      },
      {
        "en": "Enter credentials into a lookalike website",
        "si": "සමාන ලෙස පෙනෙ න අඩවියකට පිවිසුම් තො රතුරුදෙන්න"
      },
      {
        "en": "Check the exact site address and navigate through a trusted route",
        "si": "වෙබ් ලිපිනය හරියට පරීක්ෂාකර විශ්වාසදායක මාර්ග යකින් පිවිසෙන්න"
      }
    ],
    "answer": 2,
    "concept": "Website addresses and search",
    "explanation": {
      "en": "Similar-looking domains and sponsored results can mislead people.",
      "si": "සමාන වසම් නාම සහ ප්‍රචාරිත ප්‍රතිඵල මිනිසුන් රවටාගත හැක."
    }
  },
  {
    "id": "SB-N-04",
    "skill": "SB",
    "stage": "normal",
    "num": 4,
    "prompt": {
      "en": "A shopping website shows a padlock but asks for unusual personal details. How do you judge it?",
      "si": "සාප්පුඅඩවියක අගුළුසලකුණ තිබුණත් අසාමාන්‍ය පෞ ද්ගලික විස්තර ඉල්ලයි. කුමක් සිතිය යුතුද?"
    },
    "options": [
      {
        "en": "Assume any padlock proves the seller is honest",
        "si": "අගුළුසලකුණක් තිබුණාම විකුණුම්කරුඅවංකයිකියාසිතන්න"
      },
      {
        "en": "Treat HTTPS as connection protection, not proof that the site is genuine HTTPS",
        "si": "යනුසම්බන්ධතාවේ ආරක්ෂාවක් මිස අඩවිය සැබෑබවට සාක්ෂියක් නො වන බව හඳුනාගන්න"
      },
      {
        "en": "Ignore suspicious requests because the page loads",
        "si": "පිටුව පූරණය වන නිසාසැක සහිත ඉල්ලීම් නො සලකාහරින්න"
      }
    ],
    "answer": 1,
    "concept": "HTTPS and warning signs",
    "explanation": {
      "en": "A malicious site can also use encrypted HTTPS.",
      "si": "හානිකර අඩවියකටත් සංකේ තනය භාවිත කළ හැක."
    }
  },
  {
    "id": "SB-N-05",
    "skill": "SB",
    "stage": "normal",
    "num": 5,
    "prompt": {
      "en": "A new site begins with https:// but its name does not match the real charity. What do you do?",
      "si": "නව අඩවියක් :// https ලෙස පටන්ගත්තත් නම සැබෑපුණ්‍යායතනයට නො ගැළපේ . කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Treat HTTPS as connection protection, not proof that the site is genuine HTTPS",
        "si": "යනුසම්බන්ධතාවේ ආරක්ෂාවක් මිස අඩවිය සැබෑබවට සාක්ෂියක් නො වන බව හඳුනාගන්න"
      },
      {
        "en": "Assume any padlock proves the seller is honest",
        "si": "අගුළුසලකුණක් තිබුණාම විකුණුම්කරුඅවංකයිකියාසිතන්න"
      },
      {
        "en": "Ignore suspicious requests because the page loads",
        "si": "පිටුව පූරණය වන නිසාසැක සහිත ඉල්ලීම් නො සලකාහරින්න"
      }
    ],
    "answer": 0,
    "concept": "HTTPS and warning signs",
    "explanation": {
      "en": "A malicious site can also use encrypted HTTPS.",
      "si": "හානිකර අඩවියකටත් සංකේ තනය භාවිත කළ හැක."
    }
  },
  {
    "id": "SB-N-06",
    "skill": "SB",
    "stage": "normal",
    "num": 6,
    "prompt": {
      "en": "Your browser displays a warning that the site may steal information. What is safest?",
      "si": "වෙබ් අඩවිය තො රතුරුසො රකම් කළ හැකිබව බ්‍රවුසරය අනතුරුඅඟවයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Assume any padlock proves the seller is honest",
        "si": "අගුළුසලකුණක් තිබුණාම විකුණුම්කරුඅවංකයිකියාසිතන්න"
      },
      {
        "en": "Ignore suspicious requests because the page loads",
        "si": "පිටුව පූරණය වන නිසාසැක සහිත ඉල්ලීම් නො සලකාහරින්න"
      },
      {
        "en": "Treat HTTPS as connection protection, not proof that the site is genuine HTTPS",
        "si": "යනුසම්බන්ධතාවේ ආරක්ෂාවක් මිස අඩවිය සැබෑබවට සාක්ෂියක් නො වන බව හඳුනාගන්න"
      }
    ],
    "answer": 2,
    "concept": "HTTPS and warning signs",
    "explanation": {
      "en": "A malicious site can also use encrypted HTTPS.",
      "si": "හානිකර අඩවියකටත් සංකේ තනය භාවිත කළ හැක."
    }
  },
  {
    "id": "SB-N-07",
    "skill": "SB",
    "stage": "normal",
    "num": 7,
    "prompt": {
      "en": "A pop-up says “Install this update” while you read a news article. What should you do?",
      "si": "ප්‍රවෘත්තිලිපියක් කියවන විට මේ යාවත්කාලීනය ස්ථාපනය කරන්න කියන උත්පතනයක් එයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Install every pop-up download",
        "si": "පෙනෙ න සෑම උත්පතන බාගැනීමක්ම ස්ථාපනය කරන්න"
      },
      {
        "en": "Download software only from official or trusted sources",
        "si": "මෘදුකාංග නිල හෝ විශ්වාසදායක මූලාශ්‍රවලින් පමණක් බාගන්න"
      },
      {
        "en": "Disable security checks to install faster",
        "si": "ඉක්මනින් ස්ථාපනය කිරීමට ආරක්ෂක පරීක්ෂානවත්වන්න"
      }
    ],
    "answer": 1,
    "concept": "Downloads and extensions",
    "explanation": {
      "en": "Unknown downloads can contain harmful software.",
      "si": "නො හඳුනන බාගැනීම් තුළ හානිකර මෘදුකාංග තිබිය හැක."
    }
  },
  {
    "id": "SB-N-08",
    "skill": "SB",
    "stage": "normal",
    "num": 8,
    "prompt": {
      "en": "You need a PDF reader and find several unofficial download sites. What is safest? PDF",
      "si": "කියවනයක් අවශ්‍ය යි; නිල නො වන බාගැනීම් අඩවිකිහිපයක් දකියි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Download software only from official or trusted sources",
        "si": "මෘදුකාංග නිල හෝ විශ්වාසදායක මූලාශ්‍රවලින් පමණක් බාගන්න"
      },
      {
        "en": "Install every pop-up download",
        "si": "පෙනෙ න සෑම උත්පතන බාගැනීමක්ම ස්ථාපනය කරන්න"
      },
      {
        "en": "Disable security checks to install faster",
        "si": "ඉක්මනින් ස්ථාපනය කිරීමට ආරක්ෂක පරීක්ෂානවත්වන්න"
      }
    ],
    "answer": 0,
    "concept": "Downloads and extensions",
    "explanation": {
      "en": "Unknown downloads can contain harmful software.",
      "si": "නො හඳුනන බාගැනීම් තුළ හානිකර මෘදුකාංග තිබිය හැක."
    }
  },
  {
    "id": "SB-N-09",
    "skill": "SB",
    "stage": "normal",
    "num": 9,
    "prompt": {
      "en": "A free game download asks you to disable browser protection. What should you do?",
      "si": "නො මිලේ ක්‍රීඩාවක් බාගැනීමට බ්‍රවුසර් ආරක්ෂාව නවත්වන්න කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Install every pop-up download",
        "si": "පෙනෙ න සෑම උත්පතන බාගැනීමක්ම ස්ථාපනය කරන්න"
      },
      {
        "en": "Disable security checks to install faster",
        "si": "ඉක්මනින් ස්ථාපනය කිරීමට ආරක්ෂක පරීක්ෂානවත්වන්න"
      },
      {
        "en": "Download software only from official or trusted sources",
        "si": "මෘදුකාංග නිල හෝ විශ්වාසදායක මූලාශ්‍රවලින් පමණක් බාගන්න"
      }
    ],
    "answer": 2,
    "concept": "Downloads and extensions",
    "explanation": {
      "en": "Unknown downloads can contain harmful software.",
      "si": "නො හඳුනන බාගැනීම් තුළ හානිකර මෘදුකාංග තිබිය හැක."
    }
  },
  {
    "id": "SB-N-10",
    "skill": "SB",
    "stage": "normal",
    "num": 10,
    "prompt": {
      "en": "Two Wi-Fi networks at a café have almost identical names. What should you do?",
      "si": "කැෆේ එකක - Wi Fi ජාල දෙකකට ඉතාසමාන නම් ඇත. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Disable the phone lock on public Wi-Fi",
        "si": "පො දු - Wi Fi හිදුරකථන අගුල ඉවත් කරන්න"
      },
      {
        "en": "Avoid sensitive tasks on untrusted networks and keep your device protected",
        "si": "විශ්වාස නො කරන ජාලවල සංවේදීකටයුතුවළකාඋපාංගය ආරක්ෂාකරන්න"
      },
      {
        "en": "Trust every hotspot using a café name",
        "si": "කැෆේ නමක් ඇතිසෑම hotspot එකක්ම විශ්වාස කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Shared devices and public Wi-Fi",
    "explanation": {
      "en": "Untrusted networks and shared devices require extra care.",
      "si": "විශ්වාස නො කරන ජාල සහ පො දුඋපාංග භාවිතයේදීඅමතර පරිස්සමක් අවශ්‍ය යි."
    }
  },
  {
    "id": "SB-N-11",
    "skill": "SB",
    "stage": "normal",
    "num": 11,
    "prompt": {
      "en": "A public computer asks whether to remember your bank password. What is safest?",
      "si": "පො දුපරිගණකයක් බැංකුමුරපදය මතක තබාගන්නද කියාඅසයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Avoid sensitive tasks on untrusted networks and keep your device protected",
        "si": "විශ්වාස නො කරන ජාලවල සංවේදීකටයුතුවළකාඋපාංගය ආරක්ෂාකරන්න"
      },
      {
        "en": "Disable the phone lock on public Wi-Fi",
        "si": "පො දු - Wi Fi හිදුරකථන අගුල ඉවත් කරන්න"
      },
      {
        "en": "Trust every hotspot using a café name",
        "si": "කැෆේ නමක් ඇතිසෑම hotspot එකක්ම විශ්වාස කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Shared devices and public Wi-Fi",
    "explanation": {
      "en": "Untrusted networks and shared devices require extra care.",
      "si": "විශ්වාස නො කරන ජාල සහ පො දුඋපාංග භාවිතයේදීඅමතර පරිස්සමක් අවශ්‍ය යි."
    }
  },
  {
    "id": "SB-N-12",
    "skill": "SB",
    "stage": "normal",
    "num": 12,
    "prompt": {
      "en": "An open Wi-Fi network redirects you to an unfamiliar page requesting your banking password. What should you do?",
      "si": "විවෘත - Wi Fi ජාලයක් බැංකුමුරපදය ඉල්ලන නො හුරුපිටුවකට යො මුකරයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Disable the phone lock on public Wi-Fi",
        "si": "පො දු - Wi Fi හිදුරකථන අගුල ඉවත් කරන්න"
      },
      {
        "en": "Trust every hotspot using a café name",
        "si": "කැෆේ නමක් ඇතිසෑම hotspot එකක්ම විශ්වාස කරන්න"
      },
      {
        "en": "Avoid sensitive tasks on untrusted networks and keep your device protected",
        "si": "විශ්වාස නො කරන ජාලවල සංවේදීකටයුතුවළකාඋපාංගය ආරක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Shared devices and public Wi-Fi",
    "explanation": {
      "en": "Untrusted networks and shared devices require extra care.",
      "si": "විශ්වාස නො කරන ජාල සහ පො දුඋපාංග භාවිතයේදීඅමතර පරිස්සමක් අවශ්‍ය යි."
    }
  },
  {
    "id": "SB-N-13",
    "skill": "SB",
    "stage": "normal",
    "num": 13,
    "prompt": {
      "en": "Your browser tells you that a security update is available. What should you do?",
      "si": "බ්‍රවුසරයේ ආරක්ෂක යාවත්කාලීනයක් ඇතිබව පෙන්වයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Ignore all security updates",
        "si": "සියලුආරක්ෂක යාවත්කාලීන නො සලකාහරින්න"
      },
      {
        "en": "Keep the browser updated and review privacy permissions",
        "si": "බ්‍රවුසරය යාවත්කාලීන කර පෞ ද්ගලිකත්ව අවසර පරීක්ෂාකරන්න"
      },
      {
        "en": "Give location access to every website",
        "si": "සෑම අඩවියකටම ස්ථාන ප්‍රවේශය දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Updates and privacy",
    "explanation": {
      "en": "Updates fix security flaws, and permissions should match a site’s purpose.",
      "si": "යාවත්කාලීන දුර්ව ලතානිවැරදිකරයි; අවසර අඩවියේ අරමුණට ගැළපිය යුතුයි."
    }
  },
  {
    "id": "SB-N-14",
    "skill": "SB",
    "stage": "normal",
    "num": 14,
    "prompt": {
      "en": "A recipe website asks for your precise location and microphone access. What is safest?",
      "si": "ආහාර වට්ටෝ රුඅඩවියක් නිවැරදිස්ථානය සහ මයික්‍රෆෝ න අවසර ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Keep the browser updated and review privacy permissions",
        "si": "බ්‍රවුසරය යාවත්කාලීන කර පෞ ද්ගලිකත්ව අවසර පරීක්ෂාකරන්න"
      },
      {
        "en": "Ignore all security updates",
        "si": "සියලුආරක්ෂක යාවත්කාලීන නො සලකාහරින්න"
      },
      {
        "en": "Give location access to every website",
        "si": "සෑම අඩවියකටම ස්ථාන ප්‍රවේශය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Updates and privacy",
    "explanation": {
      "en": "Updates fix security flaws, and permissions should match a site’s purpose.",
      "si": "යාවත්කාලීන දුර්ව ලතානිවැරදිකරයි; අවසර අඩවියේ අරමුණට ගැළපිය යුතුයි."
    }
  },
  {
    "id": "SB-N-15",
    "skill": "SB",
    "stage": "normal",
    "num": 15,
    "prompt": {
      "en": "Many websites keep asking to send notifications. What should you do?",
      "si": "වෙබ් අඩවිබො හො මයක් දැනුම්දීම් යවන්න අවසර ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Ignore all security updates",
        "si": "සියලුආරක්ෂක යාවත්කාලීන නො සලකාහරින්න"
      },
      {
        "en": "Give location access to every website",
        "si": "සෑම අඩවියකටම ස්ථාන ප්‍රවේශය දෙන්න"
      },
      {
        "en": "Keep the browser updated and review privacy permissions",
        "si": "බ්‍රවුසරය යාවත්කාලීන කර පෞ ද්ගලිකත්ව අවසර පරීක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Updates and privacy",
    "explanation": {
      "en": "Updates fix security flaws, and permissions should match a site’s purpose.",
      "si": "යාවත්කාලීන දුර්ව ලතානිවැරදිකරයි; අවසර අඩවියේ අරමුණට ගැළපිය යුතුයි."
    }
  },
  {
    "id": "SB-E-01",
    "skill": "SB",
    "stage": "easy",
    "num": 1,
    "prompt": {
      "en": "You want to open your bank. Should you use a saved official bookmark or a strange link?",
      "si": "බැංකුවට පිවිසීමට සුරැකිනිල ලකුණද අමුතුලින්ක් එකක්ද භාවිත කළ යුතුද?"
    },
    "options": [
      {
        "en": "Click the first unfamiliar search result",
        "si": "පළමුනො හුරුසෙවුම් ප්‍රතිඵලය ඔබන්න"
      },
      {
        "en": "Share passwords with search pages",
        "si": "සෙවුම් පිටුවලට මුරපද දෙන්න"
      },
      {
        "en": "Open the site from your saved trusted bookmark or official app",
        "si": "විශ්වාසදායකව සුරැකිලකුණෙ න් හෝ නිල ඇප් එකෙ න් පිවිසෙන්න"
      }
    ],
    "answer": 2,
    "concept": "Website addresses and search",
    "explanation": {
      "en": "Known bookmarks reduce the chance of choosing a misleading website.",
      "si": "දන්නාපිටුසලකුණුභාවිතයෙන් වැරදිඅඩවියක් තෝ රාගැනීමේ අවදානම අඩුවේ"
    }
  },
  {
    "id": "SB-E-02",
    "skill": "SB",
    "stage": "easy",
    "num": 2,
    "prompt": {
      "en": "A website name is spelled differently from the service you know. What is safest?",
      "si": "අඩවියේ නම ඔබ දන්නාසේවාවේ නමට වඩාවෙනස් ලෙස ලියාඇත. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Click the first unfamiliar search result",
        "si": "පළමුනො හුරුසෙවුම් ප්‍රතිඵලය ඔබන්න"
      },
      {
        "en": "Open the site from your saved trusted bookmark or official app",
        "si": "විශ්වාසදායකව සුරැකිලකුණෙ න් හෝ නිල ඇප් එකෙ න් පිවිසෙන්න"
      },
      {
        "en": "Share passwords with search pages",
        "si": "සෙවුම් පිටුවලට මුරපද දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Website addresses and search",
    "explanation": {
      "en": "Known bookmarks reduce the chance of choosing a misleading website.",
      "si": "දන්නාපිටුසලකුණුභාවිතයෙන් වැරදිඅඩවියක් තෝ රාගැනීමේ අවදානම අඩුවේ"
    }
  },
  {
    "id": "SB-E-03",
    "skill": "SB",
    "stage": "easy",
    "num": 3,
    "prompt": {
      "en": "A message sends a short link to claim a gift. What should you do?",
      "si": "තෑග්ගක් ලබාගන්න කෙ ටිලින්ක් එකක් පණිවිඩයකින් එයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Open the site from your saved trusted bookmark or official app",
        "si": "විශ්වාසදායකව සුරැකිලකුණෙ න් හෝ නිල ඇප් එකෙ න් පිවිසෙන්න"
      },
      {
        "en": "Click the first unfamiliar search result",
        "si": "පළමුනො හුරුසෙවුම් ප්‍රතිඵලය ඔබන්න"
      },
      {
        "en": "Share passwords with search pages",
        "si": "සෙවුම් පිටුවලට මුරපද දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Website addresses and search",
    "explanation": {
      "en": "Known bookmarks reduce the chance of choosing a misleading website.",
      "si": "දන්නාපිටුසලකුණුභාවිතයෙන් වැරදිඅඩවියක් තෝ රාගැනීමේ අවදානම අඩුවේ"
    }
  },
  {
    "id": "SB-E-04",
    "skill": "SB",
    "stage": "easy",
    "num": 4,
    "prompt": {
      "en": "A website shows a lock icon. Does that alone mean the seller is honest?",
      "si": "අඩවියක අගුළුසලකුණක් පෙනේ . එය පමණක් විකුණුම්කරුඅවංකයිකියනවාද?"
    },
    "options": [
      {
        "en": "Bypass every browser warning",
        "si": "සියලුබ්‍රවුසර් අනතුරුඇඟවීම් මග හරින්න"
      },
      {
        "en": "Enter your password to clear the warning",
        "si": "අනතුරුඇඟවීම ඉවත් කිරීමට මුරපදය දෙන්න"
      },
      {
        "en": "Leave if the browser warns you that the site is dangerous",
        "si": "බ්‍රවුසරය අඩවිය අනතුරුදායකයිකියාඅනතුරුඇඟවුවො ත් ඉවත් වන්න"
      }
    ],
    "answer": 2,
    "concept": "HTTPS and warning signs",
    "explanation": {
      "en": "Browser security warnings deserve attention.",
      "si": "බ්‍රවුසර ආරක්ෂක අනතුරුඇඟවීම් සැලකිල්ලෙන් බැලිය යුතුයි."
    }
  },
  {
    "id": "SB-E-05",
    "skill": "SB",
    "stage": "easy",
    "num": 5,
    "prompt": {
      "en": "Your browser displays a big red danger warning. What should you do?",
      "si": "බ්‍රවුසරය විශාල රතුඅනතුරුඇඟවීමක් පෙන්වයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Bypass every browser warning",
        "si": "සියලුබ්‍රවුසර් අනතුරුඇඟවීම් මග හරින්න"
      },
      {
        "en": "Leave if the browser warns you that the site is dangerous",
        "si": "බ්‍රවුසරය අඩවිය අනතුරුදායකයිකියාඅනතුරුඇඟවුවො ත් ඉවත් වන්න"
      },
      {
        "en": "Enter your password to clear the warning",
        "si": "අනතුරුඇඟවීම ඉවත් කිරීමට මුරපදය දෙන්න"
      }
    ],
    "answer": 1,
    "concept": "HTTPS and warning signs",
    "explanation": {
      "en": "Browser security warnings deserve attention.",
      "si": "බ්‍රවුසර ආරක්ෂක අනතුරුඇඟවීම් සැලකිල්ලෙන් බැලිය යුතුයි."
    }
  },
  {
    "id": "SB-E-06",
    "skill": "SB",
    "stage": "easy",
    "num": 6,
    "prompt": {
      "en": "A website tells you its security certificate has a problem. What is safest?",
      "si": "අඩවියේ ආරක්ෂක සහතිකයට ගැටලුවක් ඇතිබව පෙනේ . ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Leave if the browser warns you that the site is dangerous",
        "si": "බ්‍රවුසරය අඩවිය අනතුරුදායකයිකියාඅනතුරුඇඟවුවො ත් ඉවත් වන්න"
      },
      {
        "en": "Bypass every browser warning",
        "si": "සියලුබ්‍රවුසර් අනතුරුඇඟවීම් මග හරින්න"
      },
      {
        "en": "Enter your password to clear the warning",
        "si": "අනතුරුඇඟවීම ඉවත් කිරීමට මුරපදය දෙන්න"
      }
    ],
    "answer": 0,
    "concept": "HTTPS and warning signs",
    "explanation": {
      "en": "Browser security warnings deserve attention.",
      "si": "බ්‍රවුසර ආරක්ෂක අනතුරුඇඟවීම් සැලකිල්ලෙන් බැලිය යුතුයි."
    }
  },
  {
    "id": "SB-E-07",
    "skill": "SB",
    "stage": "easy",
    "num": 7,
    "prompt": {
      "en": "A random webpage offers a free app file. Should you install it immediately?",
      "si": "අහඹුවෙබ් පිටුවක් නො මිලේ ඇප් ගො නුවක් ලබාදෙයි. වහාම ස්ථාපනය කළ යුතුද?"
    },
    "options": [
      {
        "en": "Open it because it says free",
        "si": "නො මිලේ කියන නිසාඅරින්න"
      },
      {
        "en": "Send it to a friend to test",
        "si": "පරීක්ෂාවට මිතුරෙකුට යවන්න"
      },
      {
        "en": "Do not install the unexpected file",
        "si": "නො සිතූගො නුව ස්ථාපනය නො කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Downloads and extensions",
    "explanation": {
      "en": "Unexpected installers and attachments require verification.",
      "si": "නො සිතූස්ථාපන ගො නුසහ ඇමුණුම් තහවුරුකළ යුතුයි."
    }
  },
  {
    "id": "SB-E-08",
    "skill": "SB",
    "stage": "easy",
    "num": 8,
    "prompt": {
      "en": "A message asks you to download a file you did not expect. What do you do?",
      "si": "ඔබ බලාපො රො ත්තුනො වූගො නුවක් බාගන්න පණිවිඩයක් ඉල්ලයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Open it because it says free",
        "si": "නො මිලේ කියන නිසාඅරින්න"
      },
      {
        "en": "Do not install the unexpected file",
        "si": "නො සිතූගො නුව ස්ථාපනය නො කරන්න"
      },
      {
        "en": "Send it to a friend to test",
        "si": "පරීක්ෂාවට මිතුරෙකුට යවන්න"
      }
    ],
    "answer": 1,
    "concept": "Downloads and extensions",
    "explanation": {
      "en": "Unexpected installers and attachments require verification.",
      "si": "නො සිතූස්ථාපන ගො නුසහ ඇමුණුම් තහවුරුකළ යුතුයි."
    }
  },
  {
    "id": "SB-E-09",
    "skill": "SB",
    "stage": "easy",
    "num": 9,
    "prompt": {
      "en": "A free-video page asks you to turn off browser security. What is safest?",
      "si": "නො මිලේ වීඩියෝ පිටුවක් බ්‍රවුසර් ආරක්ෂාව නවත්වන්න කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Do not install the unexpected file",
        "si": "නො සිතූගො නුව ස්ථාපනය නො කරන්න"
      },
      {
        "en": "Open it because it says free",
        "si": "නො මිලේ කියන නිසාඅරින්න"
      },
      {
        "en": "Send it to a friend to test",
        "si": "පරීක්ෂාවට මිතුරෙකුට යවන්න"
      }
    ],
    "answer": 0,
    "concept": "Downloads and extensions",
    "explanation": {
      "en": "Unexpected installers and attachments require verification.",
      "si": "නො සිතූස්ථාපන ගො නුසහ ඇමුණුම් තහවුරුකළ යුතුයි."
    }
  },
  {
    "id": "SB-E-10",
    "skill": "SB",
    "stage": "easy",
    "num": 10,
    "prompt": {
      "en": "You see “CafeFreeWiFi” and “Cafe_Free_WiFi” at a café. What should you do?",
      "si": "කැෆේ එකක ” CafeFreeWiFi “ සහ _ _ ” Cafe Free WiFi ලෙස ජාල දෙකක් පෙනේ . කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Connect to the strongest unknown network",
        "si": "වැඩිම සංඥාඇතිනො දන්නාජාලයට සම්බන්ධ වන්න"
      },
      {
        "en": "Share banking credentials to join Wi-Fi - Wi Fi",
        "si": "වෙත එක්වීමට බැංකුතො රතුරුදෙන්න"
      },
      {
        "en": "Ask staff for the correct network name before connecting",
        "si": "සම්බන්ධ වීමට පෙර නිවැරදිජාල නම සේවකයන්ගෙන් විමසන්න"
      }
    ],
    "answer": 2,
    "concept": "Shared devices and public Wi-Fi",
    "explanation": {
      "en": "A familiar hotspot name can be imitated.",
      "si": "හුරුපුරුදු නමක් අනුකරණය කළ හැක."
    }
  },
  {
    "id": "SB-E-11",
    "skill": "SB",
    "stage": "easy",
    "num": 11,
    "prompt": {
      "en": "An unknown Wi-Fi hotspot requests your ATM PIN. What is safest?",
      "si": "නො දන්නා - Wi Fi ජාලයක් ATM PIN එක ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Connect to the strongest unknown network",
        "si": "වැඩිම සංඥාඇතිනො දන්නාජාලයට සම්බන්ධ වන්න"
      },
      {
        "en": "Ask staff for the correct network name before connecting",
        "si": "සම්බන්ධ වීමට පෙර නිවැරදිජාල නම සේවකයන්ගෙන් විමසන්න"
      },
      {
        "en": "Share banking credentials to join Wi-Fi - Wi Fi",
        "si": "වෙත එක්වීමට බැංකුතො රතුරුදෙන්න"
      }
    ],
    "answer": 1,
    "concept": "Shared devices and public Wi-Fi",
    "explanation": {
      "en": "A familiar hotspot name can be imitated.",
      "si": "හුරුපුරුදු නමක් අනුකරණය කළ හැක."
    }
  },
  {
    "id": "SB-E-12",
    "skill": "SB",
    "stage": "easy",
    "num": 12,
    "prompt": {
      "en": "A public library computer offers to remember your password. What do you do?",
      "si": "පුස්තකාල පො දුපරිගණකයක් මුරපදය මතක තබාගන්නද අසයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Ask staff for the correct network name before connecting",
        "si": "සම්බන්ධ වීමට පෙර නිවැරදිජාල නම සේවකයන්ගෙන් විමසන්න"
      },
      {
        "en": "Connect to the strongest unknown network",
        "si": "වැඩිම සංඥාඇතිනො දන්නාජාලයට සම්බන්ධ වන්න"
      },
      {
        "en": "Share banking credentials to join Wi-Fi - Wi Fi",
        "si": "වෙත එක්වීමට බැංකුතො රතුරුදෙන්න"
      }
    ],
    "answer": 0,
    "concept": "Shared devices and public Wi-Fi",
    "explanation": {
      "en": "A familiar hotspot name can be imitated.",
      "si": "හුරුපුරුදු නමක් අනුකරණය කළ හැක."
    }
  },
  {
    "id": "SB-E-13",
    "skill": "SB",
    "stage": "easy",
    "num": 13,
    "prompt": {
      "en": "A trusted browser update is ready. What should you do?",
      "si": "විශ්වාසදායක බ්‍රවුසර් යාවත්කාලීනයක් සූදානම්ය. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Download updates from random messages",
        "si": "අහඹුපණිවිඩවලින් යාවත්කාලීන බාගන්න"
      },
      {
        "en": "Turn off all warnings permanently",
        "si": "සියලුඅනතුරුඇඟවීම් සදහටම නවත්වන්න"
      },
      {
        "en": "Install trusted browser updates when available",
        "si": "ලැබෙන විට විශ්වාසදායක බ්‍රවුසර් යාවත්කාලීන ස්ථාපනය කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Updates and privacy",
    "explanation": {
      "en": "Official updates help keep browsing safer.",
      "si": "නිල යාවත්කාලීන අන්තර් ජාල භාවිතය වඩාආරක්ෂිත කරයි."
    }
  },
  {
    "id": "SB-E-14",
    "skill": "SB",
    "stage": "easy",
    "num": 14,
    "prompt": {
      "en": "A simple news website wants to know your exact home location. What is safest?",
      "si": "සරල ප්‍රවෘත්තිඅඩවියක් ඔබේ නිවසේ නිවැරදිස්ථානය ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Download updates from random messages",
        "si": "අහඹුපණිවිඩවලින් යාවත්කාලීන බාගන්න"
      },
      {
        "en": "Install trusted browser updates when available",
        "si": "ලැබෙන විට විශ්වාසදායක බ්‍රවුසර් යාවත්කාලීන ස්ථාපනය කරන්න"
      },
      {
        "en": "Turn off all warnings permanently",
        "si": "සියලුඅනතුරුඇඟවීම් සදහටම නවත්වන්න"
      }
    ],
    "answer": 1,
    "concept": "Updates and privacy",
    "explanation": {
      "en": "Official updates help keep browsing safer.",
      "si": "නිල යාවත්කාලීන අන්තර් ජාල භාවිතය වඩාආරක්ෂිත කරයි."
    }
  },
  {
    "id": "SB-E-15",
    "skill": "SB",
    "stage": "easy",
    "num": 15,
    "prompt": {
      "en": "A website asks to send notifications every day. Must you allow it?",
      "si": "වෙබ් අඩවියක් දිනපතාදැනුම්දීම් යවන්න ඉල්ලයි. අනිවාර්ය යෙන් අවසර දිය යුතුද?"
    },
    "options": [
      {
        "en": "Install trusted browser updates when available",
        "si": "ලැබෙන විට විශ්වාසදායක බ්‍රවුසර් යාවත්කාලීන ස්ථාපනය කරන්න"
      },
      {
        "en": "Download updates from random messages",
        "si": "අහඹුපණිවිඩවලින් යාවත්කාලීන බාගන්න"
      },
      {
        "en": "Turn off all warnings permanently",
        "si": "සියලුඅනතුරුඇඟවීම් සදහටම නවත්වන්න"
      }
    ],
    "answer": 0,
    "concept": "Updates and privacy",
    "explanation": {
      "en": "Official updates help keep browsing safer.",
      "si": "නිල යාවත්කාලීන අන්තර් ජාල භාවිතය වඩාආරක්ෂිත කරයි."
    }
  },
  {
    "id": "SB-H-01",
    "skill": "SB",
    "stage": "hard",
    "num": 1,
    "prompt": {
      "en": "A search advert uses your bank’s logo but its actual registered domain differs by one letter. What is safest?",
      "si": "සෙවුම් දැන්වීමේ බැංකුලාංඡනය තිබුණත් සැබෑවසම් නාමය අකුරකින් වෙනස්ය. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Inspect the full registered domain, not merely familiar words in the URL URL",
        "si": "එකේ හුරුපුරුදුවචන පමණක් නො ව සම්පූර්ණ වසම් නාමය පරීක්ෂාකරන්න"
      },
      {
        "en": "Assume a familiar brand in a long URL is enough",
        "si": "දිග URL එකක සන්නාම නමක් තිබීම ප්‍රමාණවත් කියාසිතන්න"
      },
      {
        "en": "Trust a shortened URL without knowing its destination",
        "si": "ගමනාන්තය නො දැන කෙ ටි URL එකක් විශ්වාස කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Website addresses and search",
    "explanation": {
      "en": "Attackers can insert brand names into unrelated domains or misleading subdomains.",
      "si": "ප්‍රහාරකයන් අදාළ නො වන වසම් තුළ හුරුපුරුදුනම් ඇතුළත් කළ හැක."
    }
  },
  {
    "id": "SB-H-02",
    "skill": "SB",
    "stage": "hard",
    "num": 2,
    "prompt": {
      "en": "A URL contains your bank’s name as a subdomain of an unrelated site. What should you do? URL",
      "si": "එකක බැංකුනම අදාළ නො වන අඩවියක උපවසමක් ලෙස පෙනේ . කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Assume a familiar brand in a long URL is enough",
        "si": "දිග URL එකක සන්නාම නමක් තිබීම ප්‍රමාණවත් කියාසිතන්න"
      },
      {
        "en": "Trust a shortened URL without knowing its destination",
        "si": "ගමනාන්තය නො දැන කෙ ටි URL එකක් විශ්වාස කරන්න"
      },
      {
        "en": "Inspect the full registered domain, not merely familiar words in the URL URL",
        "si": "එකේ හුරුපුරුදුවචන පමණක් නො ව සම්පූර්ණ වසම් නාමය පරීක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Website addresses and search",
    "explanation": {
      "en": "Attackers can insert brand names into unrelated domains or misleading subdomains.",
      "si": "ප්‍රහාරකයන් අදාළ නො වන වසම් තුළ හුරුපුරුදුනම් ඇතුළත් කළ හැක."
    }
  },
  {
    "id": "SB-H-03",
    "skill": "SB",
    "stage": "hard",
    "num": 3,
    "prompt": {
      "en": "A QR code on a poster opens a shortened sign-in link for a public service. What is safest?",
      "si": "පෝ ස්ටරයක QR කේ තය පො දුසේවාවකට කෙ ටිපිවිසුම් ලින්ක් එකක් අරියි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Assume a familiar brand in a long URL is enough",
        "si": "දිග URL එකක සන්නාම නමක් තිබීම ප්‍රමාණවත් කියාසිතන්න"
      },
      {
        "en": "Inspect the full registered domain, not merely familiar words in the URL URL",
        "si": "එකේ හුරුපුරුදුවචන පමණක් නො ව සම්පූර්ණ වසම් නාමය පරීක්ෂාකරන්න"
      },
      {
        "en": "Trust a shortened URL without knowing its destination",
        "si": "ගමනාන්තය නො දැන කෙ ටි URL එකක් විශ්වාස කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Website addresses and search",
    "explanation": {
      "en": "Attackers can insert brand names into unrelated domains or misleading subdomains.",
      "si": "ප්‍රහාරකයන් අදාළ නො වන වසම් තුළ හුරුපුරුදුනම් ඇතුළත් කළ හැක."
    }
  },
  {
    "id": "SB-H-04",
    "skill": "SB",
    "stage": "hard",
    "num": 4,
    "prompt": {
      "en": "An https:// page contains a convincing bank logo but its domain belongs to an unfamiliar company. What can you conclude? :// https",
      "si": "පිටුවක සැබෑවගේ බැංකුලාංඡනයක් ඇත; වසම නො හුරුසමාගමකට අයත්ය. නිගමනය කුමක්ද?"
    },
    "options": [
      {
        "en": "Check both the certificate warning and the organisation’s genuine address",
        "si": "සහතික අනතුරුඇඟවීමත් ආයතනයේ සැබෑලිපිනයත් පරීක්ෂාකරන්න"
      },
      {
        "en": "Click advanced and proceed without checking",
        "si": "පරීක්ෂානො කර Advanced ඔබාඉදිරියට යන්න"
      },
      {
        "en": "Assume an expired certificate means your payment succeeded",
        "si": "කල් ඉකුත් සහතිකයක් ගෙවීම සාර්ථ ක බවට ලකුණක් ලෙස සිතන්න"
      }
    ],
    "answer": 0,
    "concept": "HTTPS and warning signs",
    "explanation": {
      "en": "Certificate problems can indicate a broken secure connection; stop sensitive activity.",
      "si": "සහතික ගැටලුආරක්ෂිත සම්බන්ධතාවේ දෝෂ දැක්විය හැක; සංවේදීක්‍රියානවත්වන්න."
    }
  },
  {
    "id": "SB-H-05",
    "skill": "SB",
    "stage": "hard",
    "num": 5,
    "prompt": {
      "en": "Your browser reports a certificate-name mismatch when you open a payment portal. What should you do?",
      "si": "ගෙවීම් අඩවියක් අරිද්දීසහතිකයේ නම නො ගැළපෙන බව බ්‍රවුසරය කියයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Click advanced and proceed without checking",
        "si": "පරීක්ෂානො කර Advanced ඔබාඉදිරියට යන්න"
      },
      {
        "en": "Assume an expired certificate means your payment succeeded",
        "si": "කල් ඉකුත් සහතිකයක් ගෙවීම සාර්ථ ක බවට ලකුණක් ලෙස සිතන්න"
      },
      {
        "en": "Check both the certificate warning and the organisation’s genuine address",
        "si": "සහතික අනතුරුඇඟවීමත් ආයතනයේ සැබෑලිපිනයත් පරීක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "HTTPS and warning signs",
    "explanation": {
      "en": "Certificate problems can indicate a broken secure connection; stop sensitive activity.",
      "si": "සහතික ගැටලුආරක්ෂිත සම්බන්ධතාවේ දෝෂ දැක්විය හැක; සංවේදීක්‍රියානවත්වන්න."
    }
  },
  {
    "id": "SB-H-06",
    "skill": "SB",
    "stage": "hard",
    "num": 6,
    "prompt": {
      "en": "A website with a valid HTTPS connection requests an OTP to view a news article. What is safest? HTTPS",
      "si": "ක්‍රියාකරන ප්‍රවෘත්තිඅඩවියක් ලිපියක් බැලීමට OTP ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Click advanced and proceed without checking",
        "si": "පරීක්ෂානො කර Advanced ඔබාඉදිරියට යන්න"
      },
      {
        "en": "Check both the certificate warning and the organisation’s genuine address",
        "si": "සහතික අනතුරුඇඟවීමත් ආයතනයේ සැබෑලිපිනයත් පරීක්ෂාකරන්න"
      },
      {
        "en": "Assume an expired certificate means your payment succeeded",
        "si": "කල් ඉකුත් සහතිකයක් ගෙවීම සාර්ථ ක බවට ලකුණක් ලෙස සිතන්න"
      }
    ],
    "answer": 1,
    "concept": "HTTPS and warning signs",
    "explanation": {
      "en": "Certificate problems can indicate a broken secure connection; stop sensitive activity.",
      "si": "සහතික ගැටලුආරක්ෂිත සම්බන්ධතාවේ දෝෂ දැක්විය හැක; සංවේදීක්‍රියානවත්වන්න."
    }
  },
  {
    "id": "SB-H-07",
    "skill": "SB",
    "stage": "hard",
    "num": 7,
    "prompt": {
      "en": "A browser extension claims to compare prices but requests access to read all websites and account data. What is safest?",
      "si": "මිල සැසඳීමේ දිගුවක් සියලුඅඩවිසහ ගිණුම් දත්ත කියවීමට අවසර ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Review permissions, publisher and necessity before installing",
        "si": "ස්ථාපනයට පෙර අවසර, නිෂ්පාදකයාසහ අවශ්‍ය තාව පරීක්ෂාකරන්න"
      },
      {
        "en": "Give an extension access to every website automatically",
        "si": "දිගුවකට සෑම වෙබ් අඩවියකටම ප්‍රවේශය ස්වයංක්‍රීයව දෙන්න"
      },
      {
        "en": "Disable browser protection to run the extension",
        "si": "දිගුව ක්‍රියාත්මක කිරීමට බ්‍රවුසර් ආරක්ෂාව නවත්වන්න"
      }
    ],
    "answer": 0,
    "concept": "Downloads and extensions",
    "explanation": {
      "en": "Over-permissioned extensions can read sensitive browsing data.",
      "si": "අධික අවසර ඇතිදිගුසංවේදීඅන්තර් ජාල දත්ත කියවිය හැක."
    }
  },
  {
    "id": "SB-H-08",
    "skill": "SB",
    "stage": "hard",
    "num": 8,
    "prompt": {
      "en": "A “security fix” download is hosted on a newly created file-sharing domain, not the software company’s page. What should you do?",
      "si": "ආරක්ෂක නිවැරදිකිරීම ගො නුව මෘදුකාංග සමාගමෙන් නො ව නව ගො නුබෙදාගැනීමේ අඩවියක ඇත. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Give an extension access to every website automatically",
        "si": "දිගුවකට සෑම වෙබ් අඩවියකටම ප්‍රවේශය ස්වයංක්‍රීයව දෙන්න"
      },
      {
        "en": "Disable browser protection to run the extension",
        "si": "දිගුව ක්‍රියාත්මක කිරීමට බ්‍රවුසර් ආරක්ෂාව නවත්වන්න"
      },
      {
        "en": "Review permissions, publisher and necessity before installing",
        "si": "ස්ථාපනයට පෙර අවසර, නිෂ්පාදකයාසහ අවශ්‍ය තාව පරීක්ෂාකරන්න"
      }
    ],
    "answer": 2,
    "concept": "Downloads and extensions",
    "explanation": {
      "en": "Over-permissioned extensions can read sensitive browsing data.",
      "si": "අධික අවසර ඇතිදිගුසංවේදීඅන්තර් ජාල දත්ත කියවිය හැක."
    }
  },
  {
    "id": "SB-H-09",
    "skill": "SB",
    "stage": "hard",
    "num": 9,
    "prompt": {
      "en": "A free document converter requests access to your entire browser history. What is safest?",
      "si": "නො මිලේ ලේඛන පරිවර්තකයක් මුළුබ්‍රවුසර් ඉතිහාසයට ප්‍රවේශය ඉල්ලයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Give an extension access to every website automatically",
        "si": "දිගුවකට සෑම වෙබ් අඩවියකටම ප්‍රවේශය ස්වයංක්‍රීයව දෙන්න"
      },
      {
        "en": "Review permissions, publisher and necessity before installing",
        "si": "ස්ථාපනයට පෙර අවසර, නිෂ්පාදකයාසහ අවශ්‍ය තාව පරීක්ෂාකරන්න"
      },
      {
        "en": "Disable browser protection to run the extension",
        "si": "දිගුව ක්‍රියාත්මක කිරීමට බ්‍රවුසර් ආරක්ෂාව නවත්වන්න"
      }
    ],
    "answer": 1,
    "concept": "Downloads and extensions",
    "explanation": {
      "en": "Over-permissioned extensions can read sensitive browsing data.",
      "si": "අධික අවසර ඇතිදිගුසංවේදීඅන්තර් ජාල දත්ත කියවිය හැක."
    }
  },
  {
    "id": "SB-H-10",
    "skill": "SB",
    "stage": "hard",
    "num": 10,
    "prompt": {
      "en": "A public Wi-Fi portal requests you install a certificate before browsing. What is safest?",
      "si": "පො දු - Wi Fi පිවිසුම් පිටුවක් බ්‍රවුස් කිරීමට පෙර සහතිකයක් ස්ථාපනය කරන්න කියයි. ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Prefer a trusted mobile connection for sensitive actions; sign out on shared devices",
        "si": "සංවේදීකටයුතුවලට විශ්වාසදායක ජංගම සම්බන්ධතාවක් තෝ රාපො දුඋපාංගවලින් ඉවත් වන්න"
      },
      {
        "en": "Save passwords on a shared library computer",
        "si": "පුස්තකාල පො දුපරිගණකයක මුරපද සුරකින්න"
      },
      {
        "en": "Approve unexpected captive-portal certificate warnings",
        "si": "නො සිතූජාල පිවිසුම් සහතික අනතුරුඇඟවීම් අනුමත කරන්න"
      }
    ],
    "answer": 0,
    "concept": "Shared devices and public Wi-Fi",
    "explanation": {
      "en": "Shared devices can retain sessions; network portals and lookalike hotspots need scrutiny.",
      "si": "පො දුඋපාංගවල පිවිසුම් සැසිඉතිරිවිය හැක; ජාල පිවිසුම් සහ ව් ‍යාජ පරීක්ෂාකරන්න."
    }
  },
  {
    "id": "SB-H-11",
    "skill": "SB",
    "stage": "hard",
    "num": 11,
    "prompt": {
      "en": "You logged into email on a shared computer. What should you do before leaving?",
      "si": "පො දුපරිගණකයක ඊමේල් වෙත පිවිසීඇත. පිටත්ව යාමට පෙර කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Save passwords on a shared library computer",
        "si": "පුස්තකාල පො දුපරිගණකයක මුරපද සුරකින්න"
      },
      {
        "en": "Approve unexpected captive-portal certificate warnings",
        "si": "නො සිතූජාල පිවිසුම් සහතික අනතුරුඇඟවීම් අනුමත කරන්න"
      },
      {
        "en": "Prefer a trusted mobile connection for sensitive actions; sign out on shared devices",
        "si": "සංවේදීකටයුතුවලට විශ්වාසදායක ජංගම සම්බන්ධතාවක් තෝ රාපො දුඋපාංගවලින් ඉවත් වන්න"
      }
    ],
    "answer": 2,
    "concept": "Shared devices and public Wi-Fi",
    "explanation": {
      "en": "Shared devices can retain sessions; network portals and lookalike hotspots need scrutiny.",
      "si": "පො දුඋපාංගවල පිවිසුම් සැසිඉතිරිවිය හැක; ජාල පිවිසුම් සහ ව් ‍යාජ පරීක්ෂාකරන්න."
    }
  },
  {
    "id": "SB-H-12",
    "skill": "SB",
    "stage": "hard",
    "num": 12,
    "prompt": {
      "en": "A fake hotspot has the exact same name as the café’s Wi-Fi but an unexpected login screen. What is safest?",
      "si": "කැෆේ - Wi Fi නමම ඇතිව් ‍යාජ ජාලයක නො සිතූපිවිසුම් තිරයක් පෙනේ . ආරක්ෂිතම දේකුමක්ද?"
    },
    "options": [
      {
        "en": "Save passwords on a shared library computer",
        "si": "පුස්තකාල පො දුපරිගණකයක මුරපද සුරකින්න"
      },
      {
        "en": "Prefer a trusted mobile connection for sensitive actions; sign out on shared devices",
        "si": "සංවේදීකටයුතුවලට විශ්වාසදායක ජංගම සම්බන්ධතාවක් තෝ රාපො දුඋපාංගවලින් ඉවත් වන්න"
      },
      {
        "en": "Approve unexpected captive-portal certificate warnings",
        "si": "නො සිතූජාල පිවිසුම් සහතික අනතුරුඇඟවීම් අනුමත කරන්න"
      }
    ],
    "answer": 1,
    "concept": "Shared devices and public Wi-Fi",
    "explanation": {
      "en": "Shared devices can retain sessions; network portals and lookalike hotspots need scrutiny.",
      "si": "පො දුඋපාංගවල පිවිසුම් සැසිඉතිරිවිය හැක; ජාල පිවිසුම් සහ ව් ‍යාජ පරීක්ෂාකරන්න."
    }
  },
  {
    "id": "SB-H-13",
    "skill": "SB",
    "stage": "hard",
    "num": 13,
    "prompt": {
      "en": "A website you visited once retains camera and location permission. What should you do?",
      "si": "වරක් බැලූඅඩවියකට කැමරාව සහ ස්ථාන අවසර තවම ඇත. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Review site permissions and remove access no longer needed",
        "si": "අඩවිඅවසර පරීක්ෂාකර අවශ්‍ය නො වන ප්‍රවේශ ඉවත් කරන්න"
      },
      {
        "en": "Allow every site to send notifications and read location",
        "si": "සෑම අඩවියකටම දැනුම්දීම් සහ ස්ථානය කියවීමට දෙන්න"
      },
      {
        "en": "Treat browser privacy settings as unrelated to security",
        "si": "බ්‍රවුසර් පෞ ද්ගලිකත්ව සැකසුම් ආරක්ෂාවට අදාළ නැතැයිසිතන්න"
      }
    ],
    "answer": 0,
    "concept": "Updates and privacy",
    "explanation": {
      "en": "Unnecessary site permissions increase opportunities for tracking and abuse.",
      "si": "අනවශ්‍ය අඩවිඅවසර නිරීක්ෂණයට සහ අවභාවිතයට අවස්ථාවැඩිකරයි."
    }
  },
  {
    "id": "SB-H-14",
    "skill": "SB",
    "stage": "hard",
    "num": 14,
    "prompt": {
      "en": "An outdated browser is missing important security fixes, but a pop-up offers an unofficial patch. What should you do?",
      "si": "පරණ බ්‍රවුසරයකට ආරක්ෂක නිවැරදිකිරීම් නැත; උත්පතන පණිවිඩයක් නිල නො වන patch එකක් දෙයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Allow every site to send notifications and read location",
        "si": "සෑම අඩවියකටම දැනුම්දීම් සහ ස්ථානය කියවීමට දෙන්න"
      },
      {
        "en": "Treat browser privacy settings as unrelated to security",
        "si": "බ්‍රවුසර් පෞ ද්ගලිකත්ව සැකසුම් ආරක්ෂාවට අදාළ නැතැයිසිතන්න"
      },
      {
        "en": "Review site permissions and remove access no longer needed",
        "si": "අඩවිඅවසර පරීක්ෂාකර අවශ්‍ය නො වන ප්‍රවේශ ඉවත් කරන්න"
      }
    ],
    "answer": 2,
    "concept": "Updates and privacy",
    "explanation": {
      "en": "Unnecessary site permissions increase opportunities for tracking and abuse.",
      "si": "අනවශ්‍ය අඩවිඅවසර නිරීක්ෂණයට සහ අවභාවිතයට අවස්ථාවැඩිකරයි."
    }
  },
  {
    "id": "SB-H-15",
    "skill": "SB",
    "stage": "hard",
    "num": 15,
    "prompt": {
      "en": "A browser extension you no longer use still reads data on every website. What should you do?",
      "si": "භාවිත නො කරන දිගුවක් තවම සෑම අඩවියකම දත්ත කියවයි. කළ යුත්තේ කුමක්ද?"
    },
    "options": [
      {
        "en": "Allow every site to send notifications and read location",
        "si": "සෑම අඩවියකටම දැනුම්දීම් සහ ස්ථානය කියවීමට දෙන්න"
      },
      {
        "en": "Review site permissions and remove access no longer needed",
        "si": "අඩවිඅවසර පරීක්ෂාකර අවශ්‍ය නො වන ප්‍රවේශ ඉවත් කරන්න"
      },
      {
        "en": "Treat browser privacy settings as unrelated to security",
        "si": "බ්‍රවුසර් පෞ ද්ගලිකත්ව සැකසුම් ආරක්ෂාවට අදාළ නැතැයිසිතන්න"
      }
    ],
    "answer": 1,
    "concept": "Updates and privacy",
    "explanation": {
      "en": "Unnecessary site permissions increase opportunities for tracking and abuse.",
      "si": "අනවශ්‍ය අඩවිඅවසර නිරීක්ෂණයට සහ අවභාවිතයට අවස්ථාවැඩිකරයි."
    }
  }
]

export type StoryboardBeat = { en: string; si: string }
export type LearningStoryboard = { title: BilingualText; duration: string; objective: BilingualText; beats: StoryboardBeat[] }

export const storyboards: Record<string, Record<LearningStage, LearningStoryboard>> = {
  'Phishing': {
    normal: { title: { en: 'The Message That Looked Like My Bank', si: 'බැංකුවෙන් ආවා සේ පෙනුණු පණිවිඩය' }, duration: '90–120 sec', objective: { en: 'Recognise urgency, unfamiliar links and requests for secrets.', si: 'හදිසිය, නොදන්නා සබැඳි සහ රහස් තොරතුරු ඉල්ලීම් හඳුනාගන්න.' }, beats: [{ en: 'Nadeesha in Colombo receives a fictional bank SMS.', si: 'කොළඹ නදීෂාට බැංකුවෙන් ආවා සේ පෙනෙන මනඃකල්පිත SMS පණිවිඩයක් ලැබේ.' }, { en: 'A threat and an unfamiliar link ask her to act quickly. These are warning signs.', si: 'තර්ජනයක් සහ නොදන්නා සබැඳියක් ඉක්මනින් ක්‍රියා කරන්න කියයි. මේවා අනතුරු ලකුණුය.' }, { en: 'She closes the message and checks directly in the official bank app.', si: 'ඇය පණිවිඩය වසා නිල බැංකු යෙදුමෙන්ම තොරතුරු පරීක්ෂා කරයි.' }] },
    easy: { title: { en: 'Pause, Check, Protect — A Simple Story', si: 'නවතින්න, පරීක්ෂා කරන්න, ආරක්ෂා වෙන්න' }, duration: '90–120 sec', objective: { en: 'Practise a safe response one step at a time.', si: 'ආරක්ෂිත ප්‍රතිචාරයක් පියවරෙන් පියවර පුහුණු වන්න.' }, beats: [{ en: 'Sumana receives a parcel-fee SMS, but she ordered nothing. First, pause.', si: 'සුමනා කිසිවක් ඇණවුම් නොකළත් පාර්සල් ගාස්තුවක් ඉල්ලන SMS එකක් ලබයි. මුලින් නවතින්න.' }, { en: 'Do not send money, passwords or OTPs through an unexpected message.', si: 'නොසිතූ පණිවිඩයකින් මුදල්, මුරපද හෝ OTP කේත යවන්න එපා.' }, { en: 'Open the service yourself using an official app or website.', si: 'නිල යෙදුමක් හෝ වෙබ් අඩවියක් ඔබම විවෘත කර සේවාව පරීක්ෂා කරන්න.' }] },
    hard: { title: { en: 'The Convincing Fake', si: 'විශ්වාසදායක ලෙස පෙනෙන ව්‍යාජය' }, duration: '100–130 sec', objective: { en: 'Question sender identity, HTTPS, QR codes and what to do after exposure.', si: 'යවන්නාගේ අනන්‍යතාව, HTTPS, QR කේත සහ තොරතුරු හෙළිවූ පසු කළ යුතු දේ සලකා බලන්න.' }, beats: [{ en: 'A familiar thread can still contain a fake; names and logos can be imitated.', si: 'හුරුපුරුදු පණිවිඩ පෙළක වුවද ව්‍යාජ පණිවිඩ තිබිය හැක; නම් සහ ලාංඡන අනුකරණය කළ හැක.' }, { en: 'A padlock or QR code does not prove that a website or request is genuine.', si: 'අගුළු සලකුණක් හෝ QR කේතයක් තිබීමෙන් අඩවිය හෝ ඉල්ලීම සැබෑ බව තහවුරු නොවේ.' }, { en: 'If you shared a password, change it through the real service and review account security.', si: 'මුරපදය හෙළි කළේ නම් සැබෑ සේවාවෙන් එය වෙනස් කර ගිණුමේ ආරක්ෂාව පරීක්ෂා කරන්න.' }] }
  },
  'Online scams': {
    normal: { title: { en: 'The Marketplace Bargain', si: 'වෙළඳපොළේ අඩු මිල' }, duration: '90–120 sec', objective: { en: 'Spot pressure and unsafe payment requests in online offers.', si: 'අන්තර්ජාල දීමනාවල පීඩනය සහ අනාරක්ෂිත ගෙවීම් ඉල්ලීම් හඳුනාගන්න.' }, beats: [{ en: 'Amali sees a phone offered at a surprisingly low price online.', si: 'අමාලිට අන්තර්ජාලයේ ඉතා අඩු මිලකට දුරකථනයක් විකිණීමට ඇති බව පෙනේ.' }, { en: 'The seller asks for a private transfer and urges her to hurry.', si: 'විකුණුම්කරු පුද්ගලික ගිණුමකට මුදල් යවන්න කියා ඉක්මන් කරයි.' }, { en: 'She checks the seller independently and uses a protected payment route.', si: 'ඇය විකුණුම්කරු ස්වාධීනව පරීක්ෂා කර ආරක්ෂිත ගෙවීම් මාර්ගයක් භාවිත කරයි.' }] },
    easy: { title: { en: 'Stop Before You Pay', si: 'ගෙවීමට පෙර නවතින්න' }, duration: '90–120 sec', objective: { en: 'Use Stop, Check, Protect for prizes, fees and payment requests.', si: 'ත්‍යාග, ගාස්තු සහ ගෙවීම් ඉල්ලීම් සඳහා නවතින්න, පරීක්ෂා කරන්න, ආරක්ෂා වෙන්න යන පියවර භාවිත කරන්න.' }, beats: [{ en: 'Kusum receives a prize message even though she entered no competition.', si: 'කුසුම් කිසිදු තරගයකට සහභාගී නොවූවත් ත්‍යාගයක් ලැබුණු බව පණිවිඩයක් ලබයි.' }, { en: 'The message asks for a fee and card details. Do not rush to pay.', si: 'පණිවිඩය ගාස්තුවක් සහ කාඩ්පත් තොරතුරු ඉල්ලයි. ඉක්මනින් ගෙවන්න එපා.' }, { en: 'Check the offer through an official channel you find yourself.', si: 'ඔබම සොයාගත් නිල මාර්ගයකින් දීමනාව පරීක්ෂා කරන්න.' }] },
    hard: { title: { en: 'The Screenshot That Lied', si: 'රැවටූ තිර රුව' }, duration: '100–130 sec', objective: { en: 'Verify payments, reviews and investment claims using independent evidence.', si: 'ගෙවීම්, අදහස් සහ ආයෝජන පොරොන්දු ස්වාධීන සාක්ෂි මගින් තහවුරු කරන්න.' }, beats: [{ en: 'A transfer screenshot looks convincing, but the real account shows no payment.', si: 'මුදල් මාරු කළ බව පෙන්වන තිර රුව විශ්වාසදායක ලෙස පෙනුණත් සැබෑ ගිණුමේ ගෙවීමක් නැත.' }, { en: 'Copied reviews, fake delivery links and off-platform requests can mislead.', si: 'පිටපත් කළ අදහස්, ව්‍යාජ බෙදාහැරීමේ සබැඳි සහ වේදිකාවෙන් පිටත ඉල්ලීම් රැවටිය හැක.' }, { en: 'Never pay another withdrawal fee based only on a displayed profit.', si: 'තිරයේ පෙන්වන ලාභයක් පමණක් විශ්වාස කර මුදල් ලබාගැනීමේ තවත් ගාස්තුවක් ගෙවන්න එපා.' }] }
  },
  'OTP safety': {
    normal: { title: { en: 'Six Digits, One Big Decision', si: 'අංක හයයි, වැදගත් තීරණයක්' }, duration: '90–120 sec', objective: { en: 'Protect OTPs and check what action a code approves.', si: 'OTP කේත ආරක්ෂා කර කේතය කුමන ක්‍රියාවක් අනුමත කරන්නේදැයි පරීක්ෂා කරන්න.' }, beats: [{ en: 'Tharushi receives a code while signing in to her bank app.', si: 'තරුෂි බැංකු යෙදුමට පිවිසෙන විට කේතයක් ලැබේ.' }, { en: 'A caller claiming to be a bank worker asks her to read it aloud. She refuses.', si: 'බැංකු සේවකයෙකු යැයි කියන ඇමතුම්කරු කේතය කියන්න කියයි. ඇය එය ප්‍රතික්ෂේප කරයි.' }, { en: 'She checks the code purpose and uses it only for an action she started.', si: 'කේතයේ අරමුණ පරීක්ෂා කර ඇය ආරම්භ කළ ක්‍රියාවකට පමණක් එය භාවිත කරයි.' }] },
    easy: { title: { en: 'My Code Is Mine', si: 'මගේ කේතය මගේමයි' }, duration: '90–120 sec', objective: { en: 'Keep codes private and seek help through official services.', si: 'කේත රහසිගතව තබා නිල සේවාවලින් උපකාර ලබාගන්න.' }, beats: [{ en: 'Grandfather receives a one-time code on his phone.', si: 'සීයාගේ දුරකථනයට එක්වරක් භාවිත කරන කේතයක් ලැබේ.' }, { en: 'A caller asks for it. He says no and ends the conversation.', si: 'ඇමතුම්කරු කේතය ඉල්ලයි. ඔහු එපා කියා සංවාදය අවසන් කරයි.' }, { en: 'If worried, he checks the official app or contacts official support.', si: 'කනස්සල්ලක් ඇත්නම් ඔහු නිල යෙදුම පරීක්ෂා කර නිල සහාය අමතයි.' }] },
    hard: { title: { en: 'The Fake Refund Approval', si: 'ව්‍යාජ මුදල් ආපසු ගෙවීමේ අනුමැතිය' }, duration: '100–130 sec', objective: { en: 'Distinguish sign-in codes from payment approvals and respond to unexpected codes.', si: 'පිවිසුම් කේත සහ ගෙවීම් අනුමැති වෙන්කර හඳුනාගෙන නොසිතූ කේතවලට ප්‍රතිචාර දක්වන්න.' }, beats: [{ en: 'A caller promises a refund, but the app shows an outgoing payment approval.', si: 'ඇමතුම්කරු මුදල් ආපසු දෙන බව කියයි. එහෙත් යෙදුම පෙන්වන්නේ පිටතට යන ගෙවීමක් අනුමත කිරීමකි.' }, { en: 'Read the action, amount and recipient; caller ID alone is not proof.', si: 'ක්‍රියාව, මුදල සහ ලබන්නා කියවන්න. පෙනෙන ඇමතුම් අංකය පමණක් සාක්ෂියක් නොවේ.' }, { en: 'Reject an unknown approval and secure the account through the real service.', si: 'නොදන්නා අනුමැතිය ප්‍රතික්ෂේප කර සැබෑ සේවාවෙන් ගිණුම ආරක්ෂා කරන්න.' }] }
  },
  'Password safety': {
    normal: { title: { en: 'The Same Password Everywhere?', si: 'හැම තැනම එකම මුරපදයද?' }, duration: '90–120 sec', objective: { en: 'Learn why unique passwords, managers and extra sign-in protection matter.', si: 'වෙනස් මුරපද, මුරපද කළමනාකරුවන් සහ අමතර පිවිසුම් ආරක්ෂාව වැදගත් වන්නේ ඇයිදැයි ඉගෙනගන්න.' }, beats: [{ en: 'Ravi uses one short password for email, shopping and social media.', si: 'රවී ඊමේල්, සාප්පු සහ සමාජ මාධ්‍ය සඳහා එකම කෙටි මුරපදය භාවිත කරයි.' }, { en: 'If one service is breached, the reused password can put other accounts at risk.', si: 'එක් සේවාවක දත්ත හෙළිවුවහොත් නැවත භාවිත කළ මුරපදය අනෙක් ගිණුම් අවදානමට ලක් කරයි.' }, { en: 'He chooses unique passwords and enables a second sign-in step where available.', si: 'ඔහු වෙනස් මුරපද තෝරාගෙන හැකි තැන්වල දෙවන පිවිසුම් පියවරක් සක්‍රිය කරයි.' }] },
    easy: { title: { en: 'Three Words, One Stronger Lock', si: 'වචන තුනක්, ශක්තිමත් අගුලක්' }, duration: '90–120 sec', objective: { en: 'Build simple, private password and device-lock habits.', si: 'සරල, රහසිගත මුරපද සහ උපාංග අගුළු පුරුදු ගොඩනගන්න.' }, beats: [{ en: 'Nirmala chooses 123456, which is easy to guess.', si: 'නිර්මලා 123456 තෝරයි. එය අනුමාන කිරීම පහසුය.' }, { en: 'Choose a longer unique passphrase; avoid names and birthdays.', si: 'දිගු හා වෙනස් මුර වාක්‍යයක් තෝරන්න. නම් සහ උපන්දිනයන් භාවිත නොකරන්න.' }, { en: 'Keep passwords private, lock your phone and consider a trusted manager.', si: 'මුරපද රහසිගතව තබා දුරකථනය අගුළු දමන්න. විශ්වාසදායක කළමනාකරුවෙකු භාවිත කිරීම සලකා බලන්න.' }] },
    hard: { title: { en: 'When a Strong Password Is Not Enough', si: 'ශක්තිමත් මුරපදයක් පමණක් ප්‍රමාණවත්ද?' }, duration: '100–130 sec', objective: { en: 'Consider reuse, passkeys, recovery methods and active sessions.', si: 'නැවත භාවිතය, passkey, ප්‍රතිසාධන ක්‍රම සහ සක්‍රිය සැසි සලකා බලන්න.' }, beats: [{ en: 'A long password can still be risky when reused across sites.', si: 'දිගු මුරපදයක් වුවද අඩවි කිහිපයක නැවත භාවිත කළහොත් අවදානම් විය හැක.' }, { en: 'Use a passkey when available, otherwise unique passwords plus two-step verification.', si: 'හැකි විට passkey භාවිත කරන්න; නැත්නම් වෙනස් මුරපද සහ දෙපියවර තහවුරු කිරීම යොදාගන්න.' }, { en: 'Review recovery details and unfamiliar signed-in devices too.', si: 'ප්‍රතිසාධන තොරතුරු සහ නොහඳුනන පිවිසි උපාංගද පරීක්ෂා කරන්න.' }] }
  },
  'Social engineering': {
    normal: { title: { en: 'The Caller Who Sounded Official', si: 'නිල ලෙස කතා කළ ඇමතුම්කරු' }, duration: '90–120 sec', objective: { en: 'Recognise authority claims, pressure and impersonation.', si: 'බලධාරී බව පෙන්වීම, පීඩනය සහ වෙනත් අයෙකු ලෙස පෙනී සිටීම හඳුනාගන්න.' }, beats: [{ en: 'Isuru receives a call from someone claiming to be an official.', si: 'නිලධාරියෙකු යැයි කියන කෙනෙකුගෙන් ඉසුරුට ඇමතුමක් ලැබේ.' }, { en: 'A badge, threat or deadline does not prove who is calling.', si: 'ලාංඡනයක්, තර්ජනයක් හෝ කාලසීමාවක් ඇමතුම්කරු කවුදැයි තහවුරු නොකරයි.' }, { en: 'He ends the call and verifies through a known official route.', si: 'ඔහු ඇමතුම අවසන් කර දන්නා නිල මාර්ගයකින් ඉල්ලීම තහවුරු කරයි.' }] },
    easy: { title: { en: 'Stop, Think, Ask', si: 'නවතින්න, සිතන්න, අසන්න' }, duration: '90–120 sec', objective: { en: 'Slow down when a message uses fear, urgency or an attractive gift.', si: 'බිය, හදිසිය හෝ ආකර්ෂණීය තෑග්ගක් භාවිත වන විට ඉක්මන් නොවී සිතන්න.' }, beats: [{ en: 'A gift message and a frightening call arrive at the same time.', si: 'තෑගි පණිවිඩයක් සහ බිය ගන්වන ඇමතුමක් එකවර ලැබේ.' }, { en: 'Official roles, gifts and urgent deadlines can all be impersonation tactics.', si: 'නිලධාරීන් ලෙස පෙනී සිටීම, තෑගි සහ හදිසි කාලසීමා වංචා උපක්‍රම විය හැක.' }, { en: 'Use a number you already trust to check the story.', si: 'කතාව පරීක්ෂා කිරීමට ඔබ දැනටමත් විශ්වාස කරන අංකයක් භාවිත කරන්න.' }] },
    hard: { title: { en: 'The Boss’s Voice Note', si: 'ලොක්කාගේ හඬ පණිවිඩය' }, duration: '100–130 sec', objective: { en: 'Verify unusual requests despite familiar voices, remote-support claims or social proof.', si: 'හුරුපුරුදු හඬක්, දුරස්ථ සහාය ඉල්ලීමක් හෝ බොහෝ දෙනාගේ සහාය පෙනුණත් අසාමාන්‍ය ඉල්ලීම් තහවුරු කරන්න.' }, beats: [{ en: 'A voice note that sounds like a manager asks for a secret payment.', si: 'කළමනාකරුගේ හඬට සමාන හඬ පණිවිඩයක් රහසිගත ගෙවීමක් ඉල්ලයි.' }, { en: 'Voices, images and sender names can be imitated; fake support may ask for remote access.', si: 'හඬ, රූප සහ යවන්නාගේ නම් අනුකරණය කළ හැක. ව්‍යාජ සහාය දුරස්ථ ප්‍රවේශය ඉල්ලිය හැක.' }, { en: 'Follow established verification and approval steps even under pressure.', si: 'පීඩනයක් තිබුණත් නියමිත තහවුරු කිරීමේ සහ අනුමැතියේ පියවර අනුගමනය කරන්න.' }] }
  },
  'Safe browsing': {
    normal: { title: { en: 'Two Websites, One Familiar Logo', si: 'එක සමාන වෙබ් අඩවි දෙකක්' }, duration: '90–120 sec', objective: { en: 'Check addresses, downloads and browser warnings before acting.', si: 'ක්‍රියා කිරීමට පෙර වෙබ් ලිපින, බාගැනීම් සහ බ්‍රවුසර අනතුරු ඇඟවීම් පරීක්ෂා කරන්න.' }, beats: [{ en: 'Dilani finds two similar-looking websites while searching for a familiar service.', si: 'දන්නා සේවාවක් සොයන විට දිලානිට සමාන ලෙස පෙනෙන වෙබ් අඩවි දෙකක් හමුවේ.' }, { en: 'A familiar logo is not enough; inspect the exact website address.', si: 'හුරුපුරුදු ලාංඡනයක් පමණක් ප්‍රමාණවත් නැත. නිවැරදි වෙබ් ලිපිනය පරීක්ෂා කරන්න.' }, { en: 'She uses a saved official bookmark and avoids unexpected downloads.', si: 'ඇය සුරැකි නිල පිටු සලකුණක් භාවිත කර නොසිතූ බාගැනීම්වලින් වළකියි.' }] },
    easy: { title: { en: 'The Safe Browsing Traffic Lights', si: 'ආරක්ෂිත බ්‍රවුසින්හි සංඥා පහන්' }, duration: '90–120 sec', objective: { en: 'Use stop, check and go decisions for links, Wi-Fi and updates.', si: 'සබැඳි, Wi-Fi සහ යාවත්කාලීන සඳහා නවතින්න, පරීක්ෂා කරන්න සහ ඉදිරියට යන්න යන තීරණ භාවිත කරන්න.' }, beats: [{ en: 'An unfamiliar link or download is a red signal: stop.', si: 'නොහඳුනන සබැඳියක් හෝ බාගැනීමක් රතු සංඥාවකි: නවතින්න.' }, { en: 'Check the site address and ask staff for the correct Wi-Fi name.', si: 'වෙබ් ලිපිනය පරීක්ෂා කර නිවැරදි Wi-Fi නම සේවකයෙකුගෙන් අසන්න.' }, { en: 'Use official services and trusted updates.', si: 'නිල සේවා සහ විශ්වාසදායක යාවත්කාලීන භාවිත කරන්න.' }] },
    hard: { title: { en: 'A Padlock Is Not a Passport', si: 'අගුළු සලකුණක් අනන්‍යතා සාක්ෂියක් නොවේ' }, duration: '100–130 sec', objective: { en: 'Evaluate HTTPS, registered domains, permissions and shared-device sessions.', si: 'HTTPS, ලියාපදිංචි වසම්, අවසර සහ පොදු උපාංගවල සැසි පරීක්ෂා කරන්න.' }, beats: [{ en: 'A fake site can use HTTPS while its address belongs to an unrelated domain.', si: 'ව්‍යාජ අඩවියක් HTTPS භාවිත කළත් එහි ලිපිනය අදාළ නොවන වසමකට අයත් විය හැක.' }, { en: 'Review extension permissions and unexpected certificate warnings before continuing.', si: 'ඉදිරියට යාමට පෙර දිගුවල අවසර සහ නොසිතූ සහතික අනතුරු ඇඟවීම් පරීක්ෂා කරන්න.' }, { en: 'Sign out from shared devices and remove permissions you no longer need.', si: 'පොදු උපාංගවලින් ඉවත් වී අවශ්‍ය නොවන අවසර ඉවත් කරන්න.' }] }
  }
}
