export const mockSteps = {
  register: [
    {
      id: 'reg-1',
      title: 'Check Eligibility',
      description: 'You must be an Indian citizen and 18 years of age or older on the qualifying date to register as a voter.',
      tip: 'You can check your name in the electoral roll on the official ECI website.',
      checklist: ['Verify age is 18+', 'Confirm Indian citizenship', 'Check if already registered']
    },
    {
      id: 'reg-2',
      title: 'Visit NVSP Portal',
      description: 'Go to the National Voters\' Service Portal (NVSP) or download the Voter Helpline App.',
      tip: 'NVSP is the official portal for all voter-related services in India.',
      checklist: ['Go to nvsp.in', 'Create an account', 'Keep mobile phone ready for OTP']
    },
    {
      id: 'reg-3',
      title: 'Fill Form 6',
      description: 'Select Form 6 for registration as a new voter and fill in your personal details correctly.',
      tip: 'Ensure your name and address match your supporting documents exactly.',
      checklist: ['Select Form 6', 'Fill personal details accurately', 'Enter family details (if any)']
    },
    {
      id: 'reg-4',
      title: 'Submit Documents',
      description: 'Upload your photograph, age proof, and address proof as per the requirements.',
      tip: 'Aadhar Card, PAN Card, or Passport are commonly accepted proofs.',
      checklist: ['Upload passport size photo', 'Upload age proof document', 'Upload address proof document', 'Submit the form']
    },
    {
      id: 'reg-5',
      title: 'Receive EPIC (Voter ID)',
      description: 'Once verified, your Elector\'s Photo Identity Card (EPIC) will be sent to your registered address.',
      tip: 'You can also download a digital version (e-EPIC) from the NVSP portal.',
      checklist: ['Note down reference ID', 'Track application status', 'Download e-EPIC (optional)']
    }
  ],
  voting: [
    {
      id: 'vote-1',
      title: 'Check Your Polling Booth',
      description: 'Find your assigned polling booth and serial number in the electoral roll.',
      tip: 'Use the Voter Helpline App or SMS your EPIC number to 1950 to find your booth.',
      checklist: ['Check name in voter list', 'Note down polling booth address', 'Note down serial number']
    },
    {
      id: 'vote-2',
      title: 'Carry Valid ID',
      description: 'Bring your original EPIC (Voter ID) or any of the 12 alternative photo IDs approved by the ECI.',
      tip: 'Alternative IDs include Aadhaar Card, PAN Card, Driving License, and Passport.',
      checklist: ['Keep physical Voter ID ready', 'Carry one backup ID (Aadhaar/PAN)', 'Ensure photo is clear']
    },
    {
      id: 'vote-3',
      title: 'Queue and Verification',
      description: 'Stand in the queue at your booth. First polling official will check your name and ID.',
      tip: 'The second official will mark your finger with ink and take your signature.',
      checklist: ['Show ID to first official', 'Get finger inked', 'Sign the register', 'Take voter slip']
    },
    {
      id: 'vote-4',
      title: 'Vote Using EVM',
      description: 'Go to the voting compartment and press the blue button next to the candidate of your choice on the EVM.',
      tip: 'A red light and a long beep will confirm that your vote has been recorded.',
      checklist: ['Go to voting compartment', 'Find candidate symbol', 'Press blue button', 'Listen for beep']
    },
    {
      id: 'vote-5',
      title: 'Ink Mark Confirmation',
      description: 'Verify the VVPAT slip through the glass window for 7 seconds and check your inked finger.',
      tip: 'The indelible ink mark is a proud symbol of your participation in democracy.',
      checklist: ['Look at VVPAT window', 'Verify printed symbol', 'Exit polling booth peacefully']
    }
  ],
  results: [
    {
      id: 'res-1',
      title: 'Votes Collected Securely',
      description: 'EVMs and VVPATs are sealed and moved to strong rooms under tight security.',
      tip: 'Strong rooms are monitored 24/7 by CCTV and security personnel.',
      checklist: ['Polls close at designated time', 'EVMs sealed by presiding officer', 'Transported to strong rooms']
    },
    {
      id: 'res-2',
      title: 'Counting by ECI',
      description: 'The Election Commission of India (ECI) supervises the counting process at designated centers.',
      tip: 'Counting agents of all candidates are present to ensure transparency.',
      checklist: ['Strong rooms opened in presence of agents', 'Postal ballots counted first', 'EVM votes counted round by round']
    },
    {
      id: 'res-3',
      title: 'Results Announced',
      description: 'The results are updated in real-time on the official ECI results portal.',
      tip: 'Winning candidates are officially certified by the Returning Officer.',
      checklist: ['Final tally confirmed', 'Winner declared by Returning Officer', 'Certificate of election issued']
    }
  ]
};

export const mockQuestions = [
  {
    id: 'q1',
    question: 'What is EPIC?',
    answer: 'EPIC stands for Elector\'s Photo Identity Card. It is commonly known as the Voter ID card issued by the Election Commission of India.'
  },
  {
    id: 'q2',
    question: 'Can I vote without voter ID?',
    answer: 'Yes, if your name is in the electoral roll, you can vote by showing any of the 12 alternative photo identity documents approved by the ECI, such as Aadhaar Card or PAN Card.'
  },
  {
    id: 'q3',
    question: 'Where do I check my polling booth?',
    answer: 'You can check your booth on the NVSP portal, the Voter Helpline App, or by sending an SMS "ECI <EPIC Number>" to 1950.'
  },
  {
    id: 'q4',
    question: 'Is online voting allowed in India?',
    answer: 'No, currently India only allows in-person voting using Electronic Voting Machines (EVMs) at designated polling stations. Online voting is not permitted for the general public.'
  }
];
