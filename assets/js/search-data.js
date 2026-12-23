// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// Add navigation and content to the search menu.
ninja.data = [
  {
    id: "nav-about-me",
    title: "About me",
    section: "Navigation",
    handler: () => {
      window.location.href = "/portfolio/#about";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "Research on strategic interaction under incomplete information and institutional design.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Published work and current research papers.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Academic CV of Doris Wang (王朵), M.A. student in Computational Social Science (Economics) at the University of Chicago. Research experience updated 23 December 2026.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Teaching experience at the University of Chicago.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "news-started-the-m-a-in-computational-social-science-economics-at-the-university-of-chicago-supported-by-the-gargoyle-research-scholarship-social-science-promise-scholarship-and-m-a-director-s-scholarship",
          title: 'Started the M.A. in Computational Social Science (Economics) at the University of Chicago,...',
          description: "",
          section: "News",},{id: "news-joined-as-teaching-assistant-for-econ-17100-introduction-to-international-trade-prof-timothy-hersey-at-uchicago-leading-weekly-discussion-sections",
          title: 'Joined as Teaching Assistant for ECON 17100: Introduction to International Trade (Prof. Timothy...',
          description: "",
          section: "News",},{id: "news-completed-the-first-punishment-on-demand-simulation-its-language-signal-rarely-intervened-which-motivated-a-sharper-comparison-between-a-contribution-history-rule-and-the-same-rule-plus-a-disclosed-language-warning",
          title: 'Completed the first Punishment on Demand simulation. Its language signal rarely intervened, which...',
          description: "",
          section: "News",},{id: "projects-calculation-tools-and-supply-chain-performance",
          title: 'Calculation Tools and Supply Chain Performance',
          description: "Do AI suppliers and retailers earn more together when both can use calculation tools?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/agentic_supply_chains/";
            },},{id: "projects-buying-information-when-its-use-is-delegated",
          title: 'Buying Information When Its Use Is Delegated',
          description: "When does helping an AI buyer choose which information to buy benefit its team? An experiment in a public goods game.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/buying-information/";
            },},{id: "projects-auditing-text-based-reward-signals",
          title: 'Auditing Text-Based Reward Signals',
          description: "Testing whether text-based rewards track scientific value in AI-driven scientific discovery",
          section: "Projects",handler: () => {
              window.location.href = "/projects/chorus_audit/";
            },},{id: "projects-news-coverage-fomc-minutes-and-stock-market-volatility",
          title: 'News Coverage, FOMC Minutes, and Stock Market Volatility',
          description: "Does the link between news and volatility hold up when the return window starts after the meeting?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/fomc_communication/";
            },},{id: "projects-team-composition-and-information-aggregation",
          title: 'Team Composition and Information Aggregation',
          description: "Do teams with the same evidence but different members agree on a host city?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/information_aggregation/";
            },},{id: "projects-group-stability-punishment-and-cooperation",
          title: 'Group Stability, Punishment, and Cooperation',
          description: "How much do people contribute when they keep the same partners or face penalties?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/kcl_dissertation/";
            },},{id: "projects-lstm-vs-arima-for-gold-forecasting",
          title: 'LSTM vs. ARIMA for Gold Forecasting',
          description: "Could a neural network forecast gold returns more accurately than a time series model?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/lstm_arima/";
            },},{id: "projects-language-monitoring-in-repeated-public-goods-games",
          title: 'Language Monitoring in Repeated Public Goods Games',
          description: "The opening cost of adding a language-triggered enforcement channel",
          section: "Projects",handler: () => {
              window.location.href = "/projects/punishment_on_demand/";
            },},{id: "projects-review-preferences-and-judgment-accuracy",
          title: 'Review Preferences and Judgment Accuracy',
          description: "Do readers prefer the reviews that best help them judge quality?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/review_information/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Duo_Wang_CV.pdf?v=20261223", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%64%6F%72%69%73%64%75%6F%77%61%6E%67@%75%63%68%69%63%61%67%6F.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/dorisduowang", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/duodoriswang", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
