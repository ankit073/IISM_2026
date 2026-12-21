/* =====================================================================
   INCI-IISM 2026 - RESULTS            <<< THIS IS THE ONLY FILE YOU UPDATE >>>
   =====================================================================
   Every page of the website reads this file. Pool tables, semi-final and
   final line-ups, medal winners, Best Athlete, athletics and overall
   championship are all worked out from it, using the INCI-IISM 2026 rulebook.

   TEAM MATCHES:  RESULT(match no, "WINNER", "score");
     WINNER  institute code (or name):
             CEBS  IISc  BER  BPL  KOL  MOH  PUNE  TVM  TPT  NISER
             "DRAW" drawn pool match (cricket, football, kho-kho, carrom)
             "NR"   not played / no result, 1 point each (cricket, basketball,
                    kho-kho pool matches only, as the rulebook allows)
             leave "" while the match is not finished
     score   optional, shown on the site. Order does not matter.
             Football / basketball / kho-kho / kabaddi: "3-1"  (goal / point difference)
             Walkover / technical forfeit: "W/O" (football counts 2-0, basketball 20-0)
             Volleyball: sets "2-1" (pool points 3/2/1/0 depend on it); add set
                         scores for the point ratio: "2-1 (25-20, 18-25, 15-11)"
             Carrom: boards + board points (tie-break = total point difference):
                     "2-1 (25-18, 12-25, 25-20)"
             Cricket: any text, e.g. "142/6 v 120/9"
     Knock-out matches (semi-finals, bronze, final) work the same way: write the
     winner's code; the site already knows who is playing from the pool results.

   ATHLETICS:  ATHLETICS("100m", "Boys", [1st, 2nd, 3rd, 4th], [names], [marks]);
               institute codes in the first list. Athlete names are needed for
               the Best Athlete award (gold 5, silver 3, bronze 1); marks optional.
   MARCH PAST: MARCH_PAST([1st, 2nd, 3rd, 4th]);
   TIME CHANGE: RESCHEDULE(match no, "2026-12-17", "09:00", "10:15");

   After saving, refresh the website. Open admin.html to check for mistakes
   (wrong code, winner not playing in that match ...), or to fill results by
   clicking instead of typing.
   ===================================================================== */

UPDATED("22 Dec, 03:12");   // shown on the site as the last update time


/* ---------------- Tue 15 Dec ---------------- */
RESULT(1,   "PUNE", "111/8 v 115/3 Pune won by 7 wickets");   // Cricket boys, Pool B: IISc v IISER Pune
RESULT(2,   "TVM", "1-0");   // Football boys, Pool A: IISER Thiruvananthapuram v IISER Mohali
RESULT(3,   "DRAW", "0-0");   // Football girls, Pool B: IISER Thiruvananthapuram v IISER Berhampur
RESULT(4,   "PUNE", "Pune won by 1 points and an innings");   // Kho-Kho girls, Pool B: IISER Pune v IISc
RESULT(5,   "BPL", "45-41");   // Kabaddi boys, Pool A: IISER Bhopal v IISER Kolkata
RESULT(6,   "KOL", "IISER Kolkata won by 3 points");   // Kho-Kho girls, Pool A: IISER Mohali v IISER Kolkata
RESULT(7,   "BER", "2-0 (25-21, 25-15)");   // Volleyball girls, Pool B: IISER Berhampur v IISER Thiruvananthapuram
RESULT(8,   "KOL", "14 - 8");   // Kho-Kho boys, Pool C: IISER Kolkata v IISER Thiruvananthapuram
RESULT(9,   "DRAW", "0-0");   // Football girls, Pool A: IISER Kolkata v IISc
RESULT(10,  "TVM", "53-29");   // Basketball girls, Pool A: IISER Thiruvananthapuram v NISER
RESULT(11,  "BER", "30-55");   // Kabaddi boys, Pool B: NISER v IISER Berhampur
RESULT(12,  "KOL", "43-45");   // Basketball boys, Pool C: IISER Pune v IISER Kolkata
RESULT(13,  "IISc", "07 - 11");   // Kho-Kho boys, Pool A: IISc v IISER Berhampur
RESULT(14,  "KOL", "46-06");   // Basketball girls, Pool B: IISER Kolkata v IISER Pune
RESULT(15,  "PUNE", "0-4");   // Football boys, Pool C: IISER Berhampur v IISER Pune
RESULT(16,  "IISc", "44-53");   // Basketball boys, Pool A: NISER v IISc
RESULT(17,  "KOL", "94/10 v 93/7 IISER Kolkata won by 1 run");   // Cricket boys, Pool A: IISER Kolkata v IISER Mohali
RESULT(18,  "KOL", "1-2 (25-19, 23-25, 10-25)");   // Volleyball girls, Pool B: NISER v IISER Kolkata
RESULT(19,  "TVM", "54-46");   // Basketball boys, Pool B: IISER Thiruvananthapuram v IISER Berhampur
RESULT(20,  "IISc", "2-0 (25-8, 25-14)");   // Volleyball girls, Pool A: IISc v IISER Pune
RESULT(21,  "IISc", "2-0 (25-10, 25-11)");   // Volleyball boys, Pool A: IISc v IISER Kolkata
RESULT(22,  "BER", "2-0 (25-18, 25-16)");   // Volleyball boys, Pool B: IISER Berhampur v IISER Pune
RESULT(23,  "PUNE", "3-0");   // Carrom mixed, Pool A: IISER Pune v IISER Bhopal
RESULT(24,  "IISc", "3-0");   // Carrom mixed, Pool B: IISc v NISER
RESULT(25,  "BER", "3-0");   // Carrom mixed, Pool A: IISER Berhampur v IISER Kolkata

/* ---------------- Wed 16 Dec ---------------- */
RESULT(26,  "NISER", "2-0");   // Football boys, Pool C: NISER v IISER Berhampur
RESULT(27,  "BPL", "71-27");   // Kabaddi boys, Pool A: IISER Bhopal v IISER Thiruvananthapuram
RESULT(28,  "BPL", "17-5");   // Kho-Kho girls, Pool A: IISER Bhopal v IISER Thiruvananthapuram
RESULT(29,  "DRAW", "0-0");   // Football girls, Pool B: IISER Pune v IISER Tirupati
RESULT(30,  "MOH", "60-56");   // Kabaddi boys, Pool A: IISER Mohali v IISER Kolkata
RESULT(31,  "IISc", "0-2");   // Football boys, Pool B: IISER Tirupati v IISc
RESULT(32,  "IISc", "15-31");   // Basketball girls, Pool A: IISER Mohali v IISc
RESULT(33,  "BPL", "13-14");   // Kho-Kho boys, Pool B: IISER Pune v IISER Bhopal
RESULT(34,  "TVM", "2-0 (25-23, 25-23)");   // Volleyball girls, Pool B: IISER Thiruvananthapuram v NISER
RESULT(35,  "NISER", "10-9");   // Kho-Kho boys, Pool A: NISER v IISER Berhampur
RESULT(36,  "TPT", "1-2");   // Carrom mixed, Pool B: IISER Mohali v IISER Tirupati
RESULT(37,  "BPL", "2-0 (25-15, 25-17)");   // Volleyball boys, Pool B: IISER Bhopal v IISER Thiruvananthapuram
RESULT(38,  "IISc", "22-40");   // Basketball boys, Pool A: IISER Tirupati v IISc
RESULT(39,  "TPT", "4-43");   // Basketball girls, Pool B: IISER Pune v IISER Tirupati
RESULT(40,  "DRAW", "0-0");   // Football girls, Pool A: IISER Mohali v IISc
RESULT(41,  "MOH", "2-0");   // Football boys, Pool A: IISER Mohali v IISER Kolkata
RESULT(42,  "PUNE", "83/1(7.4) v 81/3(15)   IISER Pune won by 9 wickets");   // Cricket boys, Pool B: IISER Pune v IISER Berhampur
RESULT(43,  "MOH", "36-51");   // Basketball boys, Pool B: IISER Thiruvananthapuram v IISER Mohali
RESULT(44,  "MOH", "0-2 (9-25, 14-25)");   // Volleyball girls, Pool A: CEBS v IISER Mohali
RESULT(45,  "IISc", "0-2 (15-25, 15-25)");   // Volleyball boys, Pool A: NISER v IISc
RESULT(46,  "PUNE", "8-5");   // Kho-Kho girls, Pool B: IISER Pune v NISER
RESULT(47,  "DRAW", "15-15");   // Kho-Kho boys, Pool B: IISER Mohali v IISER Bhopal
RESULT(48,  "IISc", "2-0 (25-13, 25-15)");   // Volleyball girls, Pool A: IISc v IISER Tirupati
RESULT(49,  "TPT", "7-10");   // Kho-Kho boys, Pool C: IISER Thiruvananthapuram v IISER Tirupati
RESULT(50,  "MOH", "0-2 (15-25, 14-25)");   // Volleyball boys, Pool A: CEBS v IISER Mohali
RESULT(51,  "NISER", "102/10(15) v 78/10(12.1)  NISER won by 24 runs");   // Cricket boys, Pool A: NISER v IISER Kolkata
RESULT(52,  "IISc", "7-9");   // Kho-Kho girls, Pool B: IISER Tirupati v IISc
RESULT(53,  "TPT", "1-2 (25-19, 24-26, 22-25)");   // Volleyball boys, Pool B: IISER Pune v IISER Tirupati
RESULT(54,  "BER", "2-0 (25-10, 25-23)");   // Volleyball girls, Pool B: IISER Berhampur v IISER Kolkata
RESULT(55,  "CEBS", "2-1");   // Carrom mixed, Pool A: CEBS v IISER Berhampur
RESULT(56,  "IISc", "3-0");   // Carrom mixed, Pool B: IISc v IISER Thiruvananthapuram
RESULT(57,  "PUNE", "3-0");   // Carrom mixed, Pool A: IISER Pune v IISER Kolkata

/* ---------------- Thu 17 Dec ---------------- */
RESULT(58,  "MOH", "37-63");   // Kabaddi boys, Pool A: IISER Thiruvananthapuram v IISER Mohali
RESULT(59,  "NISER", "8-9");   // Kho-Kho boys, Pool A: IISc v NISER
RESULT(60,  "KOL", "12-5");   // Kho-Kho girls, Pool A: IISER Kolkata v IISER Thiruvananthapuram
RESULT(61,  "KOL", "2-0 (25-14, 25-21)");   // Volleyball boys, Pool A: IISER Kolkata v CEBS
RESULT(62,  "TPT", "0-2 (9-25, 8-25)");   // Volleyball girls, Pool A: CEBS v IISER Tirupati
RESULT(63,  "BPL", "10-8");   // Kho-Kho girls, Pool A: IISER Bhopal v IISER Mohali
RESULT(64,  "BPL", "53-45");   // Basketball boys, Pool C: IISER Bhopal v IISER Pune
RESULT(65,  "KOL", "17-10");   // Kho-Kho boys, Pool C: IISER Kolkata v IISER Tirupati
RESULT(66,  "DRAW", "0-0");   // Football girls, Pool A: IISc v IISER Bhopal
RESULT(67,  "BER", "30-63");   // Kabaddi boys, Pool B: IISER Pune v IISER Berhampur
RESULT(68,  "PUNE", "0-1");   // Football girls, Pool B: IISER Berhampur v IISER Pune
RESULT(69,  "BPL", "102/8-82/9 (15 overs)");   // Cricket boys, Pool A: IISER Bhopal v IISER Mohali
RESULT(70,  "NISER", "47-27");   // Basketball boys, Pool A: NISER v IISER Tirupati
RESULT(71,  "NISER", "18-17");   // Basketball girls, Pool A: NISER v IISER Mohali
RESULT(72,  "DRAW", "0-0");   // Football girls, Pool B: IISER Thiruvananthapuram v IISER Tirupati
RESULT(73,  "TVM", "3-0");   // Football boys, Pool A: IISER Thiruvananthapuram v IISER Kolkata
RESULT(74,  "BPL", "");   // Kabaddi girls, Pool B: IISER Bhopal v IISER Pune
RESULT(75,  "PUNE", "3-0");   // Carrom mixed, Pool A: IISER Pune v CEBS
RESULT(76,  "MOH", "0-1");   // Football girls, Pool A: IISER Kolkata v IISER Mohali
RESULT(77,  "BPL", "18-10");   // Basketball girls, Pool B: IISER Bhopal v IISER Pune
RESULT(78,  "IISc", "62-34");   // Kabaddi girls, Pool A: IISc v IISER Thiruvananthapuram
RESULT(79,  "DRAW", "0-0");   // Football boys, Pool C: NISER v IISER Pune
RESULT(80,  "MOH", "50-76");   // Basketball boys, Pool B: IISER Berhampur v IISER Mohali
RESULT(81,  "IISc", "150/5-82/9 (15 overs)");   // Cricket boys, Pool B: IISc v IISER Tirupati
RESULT(82,  "TPT", "5-8");   // Kho-Kho girls, Pool B: NISER v IISER Tirupati
RESULT(83,  "BER", "2-0 (25-10, 25-19)");   // Volleyball girls, Pool B: IISER Berhampur v IISER Bhopal
RESULT(84,  "TPT", "26-35");   // Basketball girls, Pool B: IISER Kolkata v IISER Tirupati
RESULT(85,  "BPL", "47-36");   // Basketball boys, Pool C: IISER Bhopal v IISER Kolkata
RESULT(86,  "MOH", "9-11");   // Kho-Kho boys, Pool B: IISER Pune v IISER Mohali
RESULT(87,  "MOH", "0-2 (17-25, 21-25)");   // Volleyball boys, Pool A: NISER v IISER Mohali
RESULT(88,  "MOH", "2-0 (25-21, 25-15)");   // Volleyball girls, Pool A: IISER Mohali v IISER Pune
RESULT(89,  "BPL", "2-0 (25-12, 25-12)");   // Volleyball boys, Pool B: IISER Bhopal v IISER Berhampur
RESULT(90,  "TVM", "1-2 (10-25, 25-18, 20-25)");   // Volleyball girls, Pool B: IISER Kolkata v IISER Thiruvananthapuram
RESULT(91,  "MOH", "2-1");   // Carrom mixed, Pool B: IISER Mohali v IISER Thiruvananthapuram
RESULT(92,  "NISER", "1-2");   // Carrom mixed, Pool B: IISER Tirupati v NISER
RESULT(93,  "BER", "0-3");   // Carrom mixed, Pool A: IISER Bhopal v IISER Berhampur

/* ---------------- Fri 18 Dec ---------------- */
RESULT(94,  "TVM", "49-53");   // Basketball boys, Runners-up league: NISER v IISER Thiruvananthapuram [A2 v B2]
RESULT(95,  "TPT", "40-8");   // Basketball girls, Pool B: IISER Tirupati v IISER Bhopal
RESULT(96,  "IISc", "180/5 - 132/7 (15 overs)");   // Cricket boys, Pool B: IISc v IISER Berhampur
RESULT(97,  "BPL", "57-45");   // Kabaddi boys, Pool A: IISER Bhopal v IISER Mohali
RESULT(98,  "IISc", "7-5");   // Kho-Kho girls, Pool B: IISc v NISER
RESULT(99,  "PUNE", "2-0 (25-14, 25-3)");   // Volleyball girls, Pool A: IISER Pune v CEBS
RESULT(100, "TPT", "2-1 (22-25, 25-14, 25-21)");   // Volleyball boys, Pool B: IISER Tirupati v IISER Thiruvananthapuram
RESULT(101, "MOH", "IISER Mohali Won by walkover");   // Kho-Kho girls, Pool A: IISER Thiruvananthapuram v IISER Mohali
RESULT(102, "MOH", "4-1");   // Football boys, Runners-up league: IISER Mohali v NISER [A2 v C2]
RESULT(103, "NISER", "63-25");   // Kabaddi boys, Pool B: NISER v IISER Pune
RESULT(104, "BPL", "");   // Kho-Kho boys, Runners-up league: IISc v IISER Bhopal [A2 v B2]
RESULT(105, "IISc", "31-12");   // Basketball girls, Pool A: IISc v NISER
RESULT(106, "DRAW", "");   // Football girls, Pool A: IISER Kolkata v IISER Bhopal
RESULT(107, "PUNE", "0-1");   // Football girls, Pool B: IISER Thiruvananthapuram v IISER Pune
RESULT(108, "KOL", "61-60");   // Kabaddi boys, Pool A: IISER Kolkata v IISER Thiruvananthapuram
RESULT(109, "BPL", "Won by 1 point and 3:10 min");   // Kho-Kho girls, Pool A: IISER Bhopal v IISER Kolkata
RESULT(110, "BPL", "");   // Kho-Kho boys, Runners-up league: IISER Bhopal v IISER Tirupati [B2 v C2]
RESULT(111, "PUNE", "104/7 (15 overs) - 107/8 (15 overs)");   // Cricket boys, Pool B: IISER Tirupati v IISER Pune
RESULT(112, "IISc", "2-5");   // Football boys, Pool B: IISER Bhopal v IISc
RESULT(113, "DRAW", "0-0");   // Football girls, Pool B: IISER Tirupati v IISER Berhampur
RESULT(114, "TVM", "29-22");   // Basketball girls, Pool A: IISER Thiruvananthapuram v IISER Mohali
RESULT(115, "NISER", "2-1 (25-22, 19-25, 25-20)");   // Volleyball boys, Pool A: NISER v CEBS
RESULT(116, "IISc", "5-4");   // Kho-Kho boys, Runners-up league: IISc v IISER Tirupati [A2 v C2]
RESULT(117, "IISc", "49-50");   // Kabaddi girls, Pool A: IISER Kolkata v IISc
RESULT(118, "PUNE", "4-3");   // Kho-Kho girls, Pool B: IISER Pune v IISER Tirupati
RESULT(119, "BER", "2-0 (25-12, 26-24)");   // Volleyball girls, Pool B: IISER Berhampur v NISER
RESULT(120, "PUNE", "1-1 (0-3 penalty shhootout)");   // Football boys, Semi-final 1: IISER Thiruvananthapuram v IISER Pune [A1 v C1]
RESULT(121, "IISc", "3-0");   // Carrom mixed, Pool B: IISc v IISER Mohali
RESULT(122, "KOL", "53-56");   // Basketball boys, Runners-up league: IISER Thiruvananthapuram v IISER Kolkata [B2 v C2]
RESULT(123, "BPL", "1-0");   // Football girls, Pool A: IISER Bhopal v IISER Mohali
RESULT(124, "NISER", "95/8 (15 overs) - 96/8 (13.3 overs)");   // Cricket boys, Pool A: IISER Bhopal v NISER
RESULT(125, "TPT", "2-1 (26-24, 20-25, 25-15)");   // Volleyball boys, Pool B: IISER Tirupati v IISER Berhampur
RESULT(126, "MOH", "");   // Kabaddi girls, Pool B: IISER Mohali v IISER Pune
RESULT(127, "KOL", "14-16");   // Kho-Kho boys, Semi-final 1: NISER v IISER Kolkata [A1 v C1]
RESULT(128, "KOL", "2-0 (19-25, 21-25)");   // Volleyball girls, Pool B: IISER Bhopal v IISER Kolkata
RESULT(129, "MOH", "0-2 (21-25, 23-25)");   // Volleyball boys, Pool A: IISc v IISER Mohali
RESULT(130, "IISc", "2-0 (25-7, 25-13)");   // Volleyball girls, Pool A: IISc v IISER Mohali
RESULT(131, "BPL", "2-0 (25-13, 25-15)");   // Volleyball boys, Pool B: IISER Bhopal v IISER Pune
RESULT(132, "PUNE", "3-0");   // Carrom mixed, Pool A: IISER Pune v IISER Berhampur
RESULT(133, "CEBS", "CEBS Won by walkover");   // Carrom mixed, Pool A: IISER Kolkata v CEBS
RESULT(134, "TVM", "1-2");   // Carrom mixed, Pool B: NISER v IISER Thiruvananthapuram

/* ---------------- Sat 19 Dec ---------------- */
RESULT(135, "TPT", "1-2 (penalty shootout)");   // Football boys, Pool B: IISER Bhopal v IISER Tirupati
RESULT(136, "NISER", "2-0 (25-23, 26-24)");   // Volleyball boys, Pool A: NISER v IISER Kolkata
RESULT(137, "TVM", "38-30");   // Basketball girls, Pool A: IISER Thiruvananthapuram v IISc
RESULT(138, "IISc", "0-2 (14-25, 14-25)");   // Volleyball boys, Pool A: CEBS v IISc
RESULT(139, "KOL", "43-59");   // Basketball boys, Runners-up league: NISER v IISER Kolkata [A2 v C2]
RESULT(140, "KOL", "");   // Basketball girls, Pool B: IISER Kolkata v IISER Bhopal
RESULT(141, "PUNE", "1-2");   // Football girls, Semi-final 2: IISER Mohali v IISER Pune [A2 v B1]
RESULT(142, "KOL", "52-36");   // Kabaddi boys, Semi-final qualifier: IISER Kolkata v NISER [A3 v B2]
RESULT(143, "IISc", "12-14");   // Kho-Kho girls, Semi-final 1: IISER Bhopal v IISc [A1 v B2]
RESULT(144, "BPL", "11-12");   // Kho-Kho boys, Semi-final 2: IISER Mohali v IISER Bhopal [B1 v D1]
RESULT(145, "TPT", "0-2 (18-25, 16-25)");   // Volleyball girls, Pool A: IISER Pune v IISER Tirupati
RESULT(146, "BER", "138/5 - 120/7 (15 over)");   // Cricket boys, Pool B: IISER Berhampur v IISER Tirupati
RESULT(147, "PUNE", "7-15");   // Kho-Kho girls, Semi-final 2: IISER Kolkata v IISER Pune [A2 v B1]
RESULT(148, "MOH", "2-1 (19-25, 30-28, 25-10)");   // Volleyball boys, Pool A: IISER Mohali v IISER Kolkata
RESULT(149, "TPT", "1-2 (penalty shootout)");   // Football girls, Semi-final 1: IISER Bhopal v IISER Tirupati [A1 v B2]
RESULT(150, "BPL", "1-2");   // Carrom mixed, Pool A: CEBS v IISER Bhopal
RESULT(151, "PUNE", "1-2 (18-25, 25-22, 7-25)");   // Volleyball boys, Pool B: IISER Thiruvananthapuram v IISER Pune
RESULT(152, "BPL", "69-31");   // Kabaddi girls, Pool B: IISER Bhopal v IISER Mohali
RESULT(153, "BPL", "47-68");   // Basketball boys, Semi-final 1: IISc v IISER Bhopal [A1 v C1]
RESULT(154, "IISc", "3-0");   // Carrom mixed, Pool B: IISc v IISER Tirupati
RESULT(155, "TPT", "5-0");   // Football boys, Runners-up league: IISER Tirupati v NISER [B2 v C2]
RESULT(156, "TVM", "58-33");   // Basketball girls, Semi-final 1: IISER Thiruvananthapuram v IISER Kolkata [A1 v B2]
RESULT(157, "KOL", "57-38");   // Kabaddi girls, Pool A: IISER Kolkata v IISER Thiruvananthapuram
RESULT(158, "NISER", "0-2 (11-25, 12-25)");   // Volleyball girls, Pool B: IISER Bhopal v NISER
RESULT(159, "MOH", "134/3 (12.1 over) - 130/5 (15 over)");   // Cricket boys, Pool A: IISER Mohali v NISER
RESULT(160, "BPL", "2-1 (24-26, 25-14, 25-16)");   // Volleyball boys, Pool B: IISER Bhopal v IISER Tirupati
RESULT(161, "MOH", "46-41");   // Basketball boys, Semi-final 2: IISER Mohali v IISER Kolkata [B1 v D1]
RESULT(162, "TPT", "2-1 (24-26, 25-13, 25-15)");   // Volleyball girls, Pool A: IISER Tirupati v IISER Mohali
RESULT(163, "TPT", "28-30");   // Basketball girls, Semi-final 2: IISc v IISER Tirupati [A2 v B1]
RESULT(164, "BER", "No Match");   // Volleyball boys, Pool B: IISER Berhampur v IISER Thiruvananthapuram
RESULT(165, "IISc", "2-0 (25-13, 25-8)");   // Volleyball girls, Pool A: IISc v CEBS
RESULT(166, "BPL", "92/9 - 90/7 (15 over)");   // Cricket boys, Pool A: IISER Bhopal v IISER Kolkata
RESULT(167, "TVM", "");   // Volleyball girls, Pool B: IISER Thiruvananthapuram v IISER Bhopal
RESULT(168, "BPL", "IISER Bhopal won by walkover");   // Carrom mixed, Pool A: IISER Kolkata v IISER Bhopal
RESULT(169, "TVM", "2-1");   // Carrom mixed, Pool B: IISER Thiruvananthapuram v IISER Tirupati
RESULT(170, "MOH", "1-2");   // Carrom mixed, Pool B: NISER v IISER Mohali

/* ---------------- Sun 20 Dec ---------------- */
RESULT(171, "TPT", "0-1");   // Football boys, Runners-up league: IISER Mohali v IISER Tirupati [A2 v B2]
RESULT(172, "KOL", "");   // Basketball girls, Bronze match: IISER Kolkata v IISc [L-SF1 v L-SF2]
RESULT(173, "IISc", "117/6 (15 over) - 93/10 (15 over)");   // Cricket boys, Semi-final 1: IISc v NISER [A1 v B2]
RESULT(174, "BPL", "68-42");   // Kabaddi boys, Semi-final 1: IISER Bhopal v IISER Kolkata [A1 v SFQ-W]
RESULT(175, "MOH", "47-40");   // Kabaddi boys, Semi-final 2: IISER Mohali v IISER Berhampur [A2 v B1]
RESULT(176, "BPL", "");   // Volleyball boys, Semi-final 2: IISc v IISER Bhopal [A2 v B1]
RESULT(177, "BER", "2-3 (20-25, 25-12, 14-25, 27-25, 9-15)");   // Volleyball girls, Semi-final 2: IISER Tirupati v IISER Berhampur [A2 v B1]
RESULT(178, "KOL", "");   // Basketball boys, Bronze match: IISc v IISER Kolkata [L-SF1 v L-SF2]
RESULT(179, "BPL", "2-1 (penalty shootout)");   // Football girls, Bronze match: IISER Bhopal v IISER Mohali [L-SF1 v L-SF2]
RESULT(180, "IISc", "1-0");   // Football boys, Semi-final 2: IISc v IISER Tirupati [B1 v D1]
RESULT(181, "IISc", "48-32");   // Kabaddi girls, Semi-final 1: IISc v IISER Mohali [A1 v B2]
RESULT(182, "MOH", "");   // Volleyball boys, Semi-final 1: IISER Mohali v IISER Tirupati [A1 v B2]
RESULT(183, "IISc", "3-0 (25-22, 25-10, 25-16)");   // Volleyball girls, Semi-final 1: IISc v IISER Thiruvananthapuram [A1 v B2]
RESULT(184, "TPT", "3-2 (penalty shootout)");   // Football girls, Final: IISER Tirupati v IISER Pune [W-SF1 v W-SF2]
RESULT(185, "TPT", "");   // Basketball girls, Final: IISER Thiruvananthapuram v IISER Tirupati [W-SF1 v W-SF2]
RESULT(186, "BPL", "29-58");   // Kabaddi girls, Semi-final 2: IISER Kolkata v IISER Bhopal [A2 v B1]
RESULT(187, "BPL", "98/10 (13.3 over) - 93/7 (15 over)");   // Cricket boys, Semi-final 2: IISER Bhopal v IISER Pune [A2 v B1]
RESULT(188, "BPL", "");   // Basketball boys, Final: IISER Bhopal v IISER Mohali [W-SF1 v W-SF2]
RESULT(189, "KOL", "");   // Kabaddi boys, Bronze match: IISER Kolkata v IISER Berhampur [L-SF1 v L-SF2]
RESULT(190, "IISc", "");   // Volleyball boys, Bronze match: IISER Tirupati v IISc [L-SF1 v L-SF2]
RESULT(191, "TPT", "");   // Volleyball girls, Bronze match: IISER Thiruvananthapuram v IISER Tirupati [L-SF1 v L-SF2]
RESULT(192, "BPL", "Won by 1 point");   // Kho-Kho boys, Final: IISER Kolkata v IISER Bhopal [W-SF1 v W-SF2]
RESULT(193, "MOH", "Won by 2 point and 1:20 min");   // Kho-Kho boys, Bronze match: NISER v IISER Mohali [L-SF1 v L-SF2]
RESULT(194, "PUNE", "Won by 5 points");   // Kho-Kho girls, Final: IISc v IISER Pune [W-SF1 v W-SF2]
RESULT(195, "BPL", "Won by 1 point and 2:20 min");   // Kho-Kho girls, Bronze match: IISER Bhopal v IISER Kolkata [L-SF1 v L-SF2]
RESULT(196, "PUNE", "78/8 (10 over) -81/0 (9 over)");   // Cricket boys, Bronze match: NISER v IISER Pune [L-SF1 v L-SF2]
RESULT(197, "IISc", "");   // Carrom mixed, Semi-final 2: IISc v IISER Berhampur [A2 v B1]
RESULT(198, "PUNE", "");   // Carrom mixed, Semi-final 1: IISER Pune v IISER Mohali [A1 v B2]

/* ---------------- Mon 21 Dec ---------------- */
RESULT(199, "MOH", "");   // Carrom mixed, Bronze match: IISER Mohali v IISER Berhampur [L-SF1 v L-SF2]
RESULT(200, "BPL", "");   // Cricket boys, Final: IISc v IISER Bhopal [W-SF1 v W-SF2]
RESULT(201, "TVM", "");   // Football boys, Bronze match: IISER Thiruvananthapuram v IISER Tirupati [L-SF1 v L-SF2]
RESULT(202, "KOL", "");   // Kabaddi girls, Bronze match: IISER Mohali v IISER Kolkata [L-SF1 v L-SF2]
RESULT(203, "BPL", "");   // Kabaddi girls, Final: IISc v IISER Bhopal [W-SF1 v W-SF2]
RESULT(204, "IISc", "");   // Volleyball girls, Final: IISc v IISER Berhampur [W-SF1 v W-SF2]
RESULT(205, "IISc", "");   // Carrom mixed, Final: IISER Pune v IISc [W-SF1 v W-SF2]
RESULT(206, "PUNE", "");   // Football boys, Final: IISER Pune v IISc [W-SF1 v W-SF2]
RESULT(207, "BPL", "");   // Volleyball boys, Final: IISER Mohali v IISER Bhopal [W-SF1 v W-SF2]
RESULT(208, "BPL", "");   // Kabaddi boys, Final: IISER Bhopal v IISER Mohali [W-SF1 v W-SF2]


/* ---------------- ATHLETICS (1st, 2nd, 3rd, 4th) ---------------- */
ATHLETICS("100m",     "Boys",  ["BPL", "NISER", "PUNE", "BPL"], ["Shiv Sundar", "Subhasish Nayak", "Abhiram Vinod", "Angshu Chakraborty"], ["11.00 sec", "11.50 sec", "11.90 sec", "12.10 sec"]);
ATHLETICS("200m",     "Boys",  ["BPL", "NISER", "PUNE", "BPL"], ["Shiv Sundar", "Subhasish Nayak", "Abhiram Vinod", "Angshu Chakraborty"], ["23.30 sec", "24.00 sec", "24.40 sec", "25.20 sec"]);
ATHLETICS("400m",     "Boys",  ["NISER", "KOL", "PUNE", "NISER"], ["Apurva Kumar Dahni", "Inoday Bhardwaj", "B Parthiban", "Ayush Singh"], ["55.80 sec", "56.50 sec", "57.10 sec", "57.50 sec"]);
ATHLETICS("Discus",   "Boys",  ["MOH", "BER", "MOH", "NISER"], ["Rinku", "Biswas", "Bhupal Singh", "Shubhdeep Das"], ["28.55m", "27.18m", "26.29m", "26.16m"]);
ATHLETICS("Shot Put", "Boys",  ["NISER", "BER", "MOH", "TPT"], ["Suryanasayan Nayak", "Biswas", "Sarthak", "Masala Gana Sai Supreeth"], ["9.76m", "9.14m", "8.74m", "8.70m"]);
ATHLETICS("Javelin",  "Boys",  ["BPL", "MOH", "NISER", "NISER"], ["Yuvraj Kumar", "Bhupal Singh", "Subhasish Nayak", "Siddhuram Rana"], ["43.72m", "43.20m", "39.80m", "39.32m"]);
ATHLETICS("100m",     "Girls", ["BPL", "KOL", "TVM", "PUNE"], ["R Samyukta", "Priyanka Kumari", "Pujita B", "Athulya P"], ["14.20 sec", "14.60 sec", "14.80 sec", "15.50 sec"]);
ATHLETICS("200m",     "Girls", ["BPL", "TVM", "NISER", "BPL"], ["R Samyukta", "Pujita B", "Madhu Shah", "Shruti Jain"], ["30.30 sec", "30.90 sec", "31.20 sec", "31.90 sec"]);
ATHLETICS("400m",     "Girls", ["BPL", "PUNE", "NISER", "PUNE"], ["Ayina P P", "Athulya P", "Madhu Shah", "Nidhi Bhagwat"], ["1:11.80", "1:12.80", "1:16.70", "1:19.00"]);
ATHLETICS("Discus",   "Girls", ["BER", "BPL", "NISER", "PUNE"], ["G Baby Sri", "Priya Sharma", "Neharika Varma", "Haritha"], ["27.50m", "19.92m", "18.78m", "18.62m"]);
ATHLETICS("Shot Put", "Girls", ["BER", "TVM", "BPL", "PUNE"], ["G Baby Sri", "Aradra S", "Guddeti Abhijna", "Haritha"], ["7.89m", "6.77m", "6.57m", "6.51m"]);
ATHLETICS("Javelin",  "Girls", ["NISER", "KOL", "BPL", "KOL"], ["Neharika Varma", "Urmila", "Priya Sharma", "Priyanka Kumari"], ["21.97m", "21.32m", "21.14m", "21.02m"]);


/* ---------------- MARCH PAST (1st, 2nd, 3rd, 4th) ---------------- */
MARCH_PAST(["IISc", "BPL", "PUNE", "NISER"]);


/* ---------------- TIME CHANGES (organising committee revisions) ---------------- */
RESCHEDULE(112, "2026-12-17", "13:25", "");   // Football boys, Pool B (timetable: Fri 18 Dec 13:25)


/* ---------------- SET BY HAND ---------------- */
TEAMS(104, "IISc", "BPL");
TEAMS(110, "BPL", "TPT");
TEAMS(144, "MOH", "BPL");
TEAMS(173, "IISc", "NISER");
TEAMS(187, "BPL", "PUNE");
TEAMS(197, "IISc", "BER");
TEAMS(198, "PUNE", "MOH");


/* ---------------- ONLY IF NEEDED ----------------
   If two teams finish level and the tie is broken by something the site does not
   know (fair play, net run rate, toss ...), set the final order of that pool:
     POOL_ORDER("FB-B", "A", ["MOH", "KOL", "TVM"]);
   Event codes: CR-B FB-B FB-G BB-B BB-G VB-B VB-G KK-B KK-G KB-B KB-G CM-X
   ("RU" as the pool = runners-up league)

   If the organisers change a knock-out pairing, set the two teams by hand:
     TEAMS(173, "MOH", "IISc");
*/
