/* =====================================================================
   INCI-IISM 2026 - SETTINGS
   Points, institute names and scoring rules, taken from the
   INCI-IISM 2026 Sports Rulebook. Change only if the organisers change them.
   ===================================================================== */
window.INCI_CONFIG = {

  site: {
    title: "INCI-IISM 2026",
    tagline: "Inter IISER, NISER, CEBS & IISc Sports Meet",
    host: "Hosted by IISER Mohali",
    dates: "15 to 21 December 2026",
    footerNote: "",          // e.g. "Results maintained by the INCI-IISM media team"
    refreshSeconds: 120      // open pages re-check results.js this often
  },

  /* code = what you type in results.js. You can also type the name or the city. */
  institutes: [
    { code: "CEBS",  name: "CEBS",                     short: "CEBS" },
    { code: "IISc",  name: "IISc",                     short: "IISc" },
    { code: "BER",   name: "IISER Berhampur",          short: "Berhampur", aliases: ["Brahmapur"] },
    { code: "BPL",   name: "IISER Bhopal",             short: "Bhopal" },
    { code: "KOL",   name: "IISER Kolkata",            short: "Kolkata" },
    { code: "MOH",   name: "IISER Mohali",             short: "Mohali" },
    { code: "PUNE",  name: "IISER Pune",               short: "Pune" },
    { code: "TVM",   name: "IISER Thiruvananthapuram", short: "Thiruvananthapuram", aliases: ["Trivandrum", "IISER TVM"] },
    { code: "TPT",   name: "IISER Tirupati",           short: "Tirupati" },
    { code: "NISER", name: "NISER",                    short: "NISER" }
  ],

  /* Championship points for gold (1st), silver (2nd), bronze (3rd) and 4th place.
     Rulebook, Match Formats (C) Point System. */
  points: {
    "Athletics (each event)":                                  [100,  80,  60,  40],
    "Carrom":                                                  [500,  400, 300, 200],
    "March Past":                                              [800,  640, 480, 320],
    "Basketball, Cricket, Football, Kabaddi, Kho-Kho, Volleyball": [1000, 800, 600, 400]
  },

  /* Which row of the points table each event uses. The team-sport row applies to
     boys and girls alike (the rulebook does not split it by gender). */
  eventPoints: {
    "CR-B": "Basketball, Cricket, Football, Kabaddi, Kho-Kho, Volleyball",
    "FB-B": "Basketball, Cricket, Football, Kabaddi, Kho-Kho, Volleyball",
    "FB-G": "Basketball, Cricket, Football, Kabaddi, Kho-Kho, Volleyball",
    "BB-B": "Basketball, Cricket, Football, Kabaddi, Kho-Kho, Volleyball",
    "BB-G": "Basketball, Cricket, Football, Kabaddi, Kho-Kho, Volleyball",
    "VB-B": "Basketball, Cricket, Football, Kabaddi, Kho-Kho, Volleyball",
    "VB-G": "Basketball, Cricket, Football, Kabaddi, Kho-Kho, Volleyball",
    "KK-B": "Basketball, Cricket, Football, Kabaddi, Kho-Kho, Volleyball",
    "KK-G": "Basketball, Cricket, Football, Kabaddi, Kho-Kho, Volleyball",
    "KB-B": "Basketball, Cricket, Football, Kabaddi, Kho-Kho, Volleyball",
    "KB-G": "Basketball, Cricket, Football, Kabaddi, Kho-Kho, Volleyball",
    "CM-X": "Carrom",
    "ATHLETICS": "Athletics (each event)",
    "MARCH_PAST": "March Past"
  },

  /* Pool-table rules per sport (rulebook).
     win / draw / loss / nr = pool points. nr = match not played (only where the rulebook allows it).
     tiebreak, applied in order after points:
       Diff = goal / point difference   F = goals / points scored
       SR = sets won / sets lost        RR = points won / points lost (volleyball set scores)
       BDiff = total point difference across all carrom boards
       H2H = results between the level teams      H2H2 = same, only when exactly two teams are level
       H2HDiff = point difference in the matches between the level teams
     If teams are still level after the list, the site asks the organisers' order (POOL_ORDER). */
  sportRules: {
    "Cricket": {
      win: 3, draw: 1, loss: 0, nr: 1, draws: true, noResult: true, tiebreak: [],
      nrLabel: "No result (1 point each)",
      rankText: "Points (win 3, draw 1, loss 0). The rulebook gives no tie-break for cricket, so teams level on points are placed in the order the organisers announce.",
      tieNote: "the rulebook gives no tie-break for cricket",
      scoreHint: "e.g. 142/6 v 120/9"
    },
    "Football": {
      win: 3, draw: 1, loss: 0, draws: true, tiebreak: ["Diff", "F"], walkover: [2, 0], forLabel: ["GF", "GA", "GD"],
      rankText: "Points (win 3, draw 1, loss 0), then goal difference, then goals scored. After that fair play and penalties decide, which the organisers announce. A technical forfeit counts as 3 points and +2 goal difference.",
      tieNote: "the next criteria are fair play and penalties",
      scoreHint: "goals, e.g. 2-1 or W/O"
    },
    "Basketball": {
      win: 3, draw: 0, loss: 0, nr: 1, draws: false, noResult: true, tiebreak: ["Diff"], walkover: [20, 0], forLabel: ["PF", "PA", "PD"],
      nrLabel: "Not played or cancelled (1 point each)",
      rankText: "Points (win 3, loss 0; match not played or cancelled 1 each), then point difference.",
      tieNote: "they also have the same point difference",
      scoreHint: "points, e.g. 48-41"
    },
    "Volleyball": {
      win: 3, draw: 0, loss: 0, draws: false, tiebreak: ["SR", "RR", "H2H2"],
      setPoints: { "2-0": [3, 0], "2-1": [2, 1], "3-0": [3, 0], "3-1": [3, 0], "3-2": [2, 1] },
      rankText: "Points (2-0 win 3, 2-1 win 2, 1-2 loss 1, 0-2 loss 0), then sets won divided by sets lost, then points won divided by points lost, then the winner of the match between two level teams.",
      tieNote: "set ratio, point ratio and head-to-head do not separate them (enter set scores for the point ratio)",
      scoreHint: "2-1 (25-20, 18-25, 15-11)"
    },
    "Kho-Kho": {
      win: 3, draw: 1, loss: 0, nr: 1, draws: true, noResult: true, tiebreak: [], forLabel: ["PF", "PA", "PD"],
      nrLabel: "Not played, rain etc. (1 point each)",
      rankText: "Points (win 3, draw 1, loss 0; match that cannot be played 1 each). The rulebook gives no tie-break for kho-kho, so teams level on points are placed in the order the organisers announce.",
      tieNote: "the rulebook gives no tie-break for kho-kho",
      scoreHint: "points, e.g. 12-9"
    },
    "Kabaddi": {
      win: 3, draw: 0, loss: 0, draws: false, tiebreak: ["H2H", "H2HDiff"], forLabel: ["PF", "PA", "PD"],
      rankText: "Points (win 3, loss 0; no draws), then the results between the level teams. In a circular three-way tie, point difference in the matches among those teams only.",
      tieNote: "the results and point difference between them do not separate them (check their scores are entered)",
      scoreHint: "points, e.g. 34-28"
    },
    "Carrom": {
      win: 3, draw: 1, loss: 0, draws: true, tiebreak: ["BDiff"], boards: true,
      rankText: "Points (win 3, draw 1, loss 0), then total point difference across all boards.",
      tieNote: "their total board-point difference is the same (enter board points, e.g. 2-1 (25-18, 12-25, 25-20))",
      scoreHint: "2-1 (25-18, 12-25, 25-20)"
    }
  },

  athletics: {
    events: [
      { key: "100m",     name: "100 m",         type: "Track" },
      { key: "200m",     name: "200 m",         type: "Track" },
      { key: "400m",     name: "400 m",         type: "Track" },
      { key: "Discus",   name: "Discus throw",  type: "Field" },
      { key: "Shot Put", name: "Shot put",      type: "Field" },
      { key: "Javelin",  name: "Javelin throw", type: "Field" }
    ],
    categories: ["Boys", "Girls"]
  },

  /* Best Athlete award (rulebook 8.4): points for gold, silver, bronze, 4th.
     Ties: more golds, then silvers, then bronzes. Uses the athlete names in ATHLETICS(...). */
  bestAthlete: { points: [5, 3, 1, 0] }
};
