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

UPDATED("20 Dec, 22:32");   // shown on the site as the last update time


/* ---------------- Tue 15 Dec ---------------- */
RESULT(1,   "PUNE", "111/8 v 115/3 Pune won by 7 wickets");   // Cricket boys, Pool B: IISc v IISER Pune
RESULT(2,   "", "");   // Football boys, Pool A: IISER Thiruvananthapuram v IISER Mohali
RESULT(3,   "", "");   // Football girls, Pool B: IISER Thiruvananthapuram v IISER Berhampur
RESULT(4,   "PUNE", "Pune won by 1 points and an innings");   // Kho-Kho girls, Pool B: IISER Pune v IISc
RESULT(5,   "BPL", "45-41");   // Kabaddi boys, Pool A: IISER Bhopal v IISER Kolkata
RESULT(6,   "KOL", "IISER Kolkata won by 3 points");   // Kho-Kho girls, Pool A: IISER Mohali v IISER Kolkata
RESULT(7,   "BER", "2-0 (25-21, 25-15)");   // Volleyball girls, Pool B: IISER Berhampur v IISER Thiruvananthapuram
RESULT(8,   "KOL", "14 - 8");   // Kho-Kho boys, Pool C: IISER Kolkata v IISER Thiruvananthapuram
RESULT(9,   "", "");   // Football girls, Pool A: IISER Kolkata v IISc
RESULT(10,  "TVM", "53-29");   // Basketball girls, Pool A: IISER Thiruvananthapuram v NISER
RESULT(11,  "BER", "30-55");   // Kabaddi boys, Pool B: NISER v IISER Berhampur
RESULT(12,  "KOL", "46-06");   // Basketball boys, Pool C: IISER Pune v IISER Kolkata
RESULT(13,  "IISc", "07 - 11");   // Kho-Kho boys, Pool A: IISc v IISER Berhampur
RESULT(14,  "KOL", "46-06");   // Basketball girls, Pool B: IISER Kolkata v IISER Pune
RESULT(15,  "", "");   // Football boys, Pool C: IISER Berhampur v IISER Pune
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
RESULT(26,  "", "");   // Football boys, Pool C: NISER v IISER Berhampur
RESULT(27,  "", "");   // Kabaddi boys, Pool A: IISER Bhopal v IISER Thiruvananthapuram
RESULT(28,  "", "");   // Kho-Kho girls, Pool A: IISER Bhopal v IISER Thiruvananthapuram
RESULT(29,  "", "");   // Football girls, Pool B: IISER Pune v IISER Tirupati
RESULT(30,  "", "");   // Kabaddi boys, Pool A: IISER Mohali v IISER Kolkata
RESULT(31,  "", "");   // Football boys, Pool B: IISER Tirupati v IISc
RESULT(32,  "", "");   // Basketball girls, Pool A: IISER Mohali v IISc
RESULT(33,  "", "");   // Kho-Kho boys, Pool B: IISER Pune v IISER Bhopal
RESULT(34,  "", "");   // Volleyball girls, Pool B: IISER Thiruvananthapuram v NISER
RESULT(35,  "", "");   // Kho-Kho boys, Pool A: NISER v IISER Berhampur
RESULT(36,  "", "");   // Carrom mixed, Pool B: IISER Mohali v IISER Tirupati
RESULT(37,  "", "");   // Volleyball boys, Pool B: IISER Bhopal v IISER Thiruvananthapuram
RESULT(38,  "", "");   // Basketball boys, Pool A: IISER Tirupati v IISc
RESULT(39,  "", "");   // Basketball girls, Pool B: IISER Pune v IISER Tirupati
RESULT(40,  "", "");   // Football girls, Pool A: IISER Mohali v IISc
RESULT(41,  "", "");   // Football boys, Pool A: IISER Mohali v IISER Kolkata
RESULT(42,  "", "");   // Cricket boys, Pool B: IISER Pune v IISER Berhampur
RESULT(43,  "", "");   // Basketball boys, Pool B: IISER Thiruvananthapuram v IISER Mohali
RESULT(44,  "", "");   // Volleyball girls, Pool A: CEBS v IISER Mohali
RESULT(45,  "", "");   // Volleyball boys, Pool A: NISER v IISc
RESULT(46,  "", "");   // Kho-Kho girls, Pool B: IISER Pune v NISER
RESULT(47,  "", "");   // Kho-Kho boys, Pool B: IISER Mohali v IISER Bhopal
RESULT(48,  "", "");   // Volleyball girls, Pool A: IISc v IISER Tirupati
RESULT(49,  "", "");   // Kho-Kho boys, Pool C: IISER Thiruvananthapuram v IISER Tirupati
RESULT(50,  "", "");   // Volleyball boys, Pool A: CEBS v IISER Mohali
RESULT(51,  "", "");   // Cricket boys, Pool A: NISER v IISER Kolkata
RESULT(52,  "", "");   // Kho-Kho girls, Pool B: IISER Tirupati v IISc
RESULT(53,  "", "");   // Volleyball boys, Pool B: IISER Pune v IISER Tirupati
RESULT(54,  "", "");   // Volleyball girls, Pool B: IISER Berhampur v IISER Kolkata
RESULT(55,  "", "");   // Carrom mixed, Pool A: CEBS v IISER Berhampur
RESULT(56,  "", "");   // Carrom mixed, Pool B: IISc v IISER Thiruvananthapuram
RESULT(57,  "", "");   // Carrom mixed, Pool A: IISER Pune v IISER Kolkata

/* ---------------- Thu 17 Dec ---------------- */
RESULT(58,  "", "");   // Kabaddi boys, Pool A: IISER Thiruvananthapuram v IISER Mohali
RESULT(59,  "", "");   // Kho-Kho boys, Pool A: IISc v NISER
RESULT(60,  "", "");   // Kho-Kho girls, Pool A: IISER Kolkata v IISER Thiruvananthapuram
RESULT(61,  "", "");   // Volleyball boys, Pool A: IISER Kolkata v CEBS
RESULT(62,  "", "");   // Volleyball girls, Pool A: CEBS v IISER Tirupati
RESULT(63,  "", "");   // Kho-Kho girls, Pool A: IISER Bhopal v IISER Mohali
RESULT(64,  "", "");   // Basketball boys, Pool C: IISER Bhopal v IISER Pune
RESULT(65,  "", "");   // Kho-Kho boys, Pool C: IISER Kolkata v IISER Tirupati
RESULT(66,  "", "");   // Football girls, Pool A: IISc v IISER Bhopal
RESULT(67,  "", "");   // Kabaddi boys, Pool B: IISER Pune v IISER Berhampur
RESULT(68,  "", "");   // Football girls, Pool B: IISER Berhampur v IISER Pune
RESULT(69,  "", "");   // Cricket boys, Pool A: IISER Bhopal v IISER Mohali
RESULT(70,  "", "");   // Basketball boys, Pool A: NISER v IISER Tirupati
RESULT(71,  "", "");   // Basketball girls, Pool A: NISER v IISER Mohali
RESULT(72,  "", "");   // Football girls, Pool B: IISER Thiruvananthapuram v IISER Tirupati
RESULT(73,  "", "");   // Football boys, Pool A: IISER Thiruvananthapuram v IISER Kolkata
RESULT(74,  "", "");   // Kabaddi girls, Pool B: IISER Bhopal v IISER Pune
RESULT(75,  "", "");   // Carrom mixed, Pool A: IISER Pune v CEBS
RESULT(76,  "", "");   // Football girls, Pool A: IISER Kolkata v IISER Mohali
RESULT(77,  "", "");   // Basketball girls, Pool B: IISER Bhopal v IISER Pune
RESULT(78,  "", "");   // Kabaddi girls, Pool A: IISc v IISER Thiruvananthapuram
RESULT(79,  "", "");   // Football boys, Pool C: NISER v IISER Pune
RESULT(80,  "", "");   // Basketball boys, Pool B: IISER Berhampur v IISER Mohali
RESULT(81,  "", "");   // Cricket boys, Pool B: IISc v IISER Tirupati
RESULT(82,  "", "");   // Kho-Kho girls, Pool B: NISER v IISER Tirupati
RESULT(83,  "", "");   // Volleyball girls, Pool B: IISER Berhampur v IISER Bhopal
RESULT(84,  "", "");   // Basketball girls, Pool B: IISER Kolkata v IISER Tirupati
RESULT(85,  "", "");   // Basketball boys, Pool C: IISER Bhopal v IISER Kolkata
RESULT(86,  "", "");   // Kho-Kho boys, Pool B: IISER Pune v IISER Mohali
RESULT(87,  "", "");   // Volleyball boys, Pool A: NISER v IISER Mohali
RESULT(88,  "", "");   // Volleyball girls, Pool A: IISER Mohali v IISER Pune
RESULT(89,  "", "");   // Volleyball boys, Pool B: IISER Bhopal v IISER Berhampur
RESULT(90,  "", "");   // Volleyball girls, Pool B: IISER Kolkata v IISER Thiruvananthapuram
RESULT(91,  "", "");   // Carrom mixed, Pool B: IISER Mohali v IISER Thiruvananthapuram
RESULT(92,  "", "");   // Carrom mixed, Pool B: IISER Tirupati v NISER
RESULT(93,  "", "");   // Carrom mixed, Pool A: IISER Bhopal v IISER Berhampur

/* ---------------- Fri 18 Dec ---------------- */
RESULT(94,  "", "");   // Basketball boys, Runners-up league: Pool A runner-up v Pool B runner-up [A2 v B2]
RESULT(95,  "", "");   // Basketball girls, Pool B: IISER Tirupati v IISER Bhopal
RESULT(96,  "", "");   // Cricket boys, Pool B: IISc v IISER Berhampur
RESULT(97,  "", "");   // Kabaddi boys, Pool A: IISER Bhopal v IISER Mohali
RESULT(98,  "", "");   // Kho-Kho girls, Pool B: IISc v NISER
RESULT(99,  "", "");   // Volleyball girls, Pool A: IISER Pune v CEBS
RESULT(100, "", "");   // Volleyball boys, Pool B: IISER Tirupati v IISER Thiruvananthapuram
RESULT(101, "", "");   // Kho-Kho girls, Pool A: IISER Thiruvananthapuram v IISER Mohali
RESULT(102, "", "");   // Football boys, Runners-up league: Pool A runner-up v Pool C runner-up [A2 v C2]
RESULT(103, "", "");   // Kabaddi boys, Pool B: NISER v IISER Pune
RESULT(104, "", "");   // Kho-Kho boys, Runners-up league: Pool A runner-up v Pool B runner-up [A2 v B2]
RESULT(105, "", "");   // Basketball girls, Pool A: IISc v NISER
RESULT(106, "", "");   // Football girls, Pool A: IISER Kolkata v IISER Bhopal
RESULT(107, "", "");   // Football girls, Pool B: IISER Thiruvananthapuram v IISER Pune
RESULT(108, "", "");   // Kabaddi boys, Pool A: IISER Kolkata v IISER Thiruvananthapuram
RESULT(109, "", "");   // Kho-Kho girls, Pool A: IISER Bhopal v IISER Kolkata
RESULT(110, "", "");   // Kho-Kho boys, Runners-up league: Pool B runner-up v Pool C runner-up [B2 v C2]
RESULT(111, "", "");   // Cricket boys, Pool B: IISER Tirupati v IISER Pune
RESULT(112, "", "");   // Football boys, Pool B: IISER Bhopal v IISc
RESULT(113, "", "");   // Football girls, Pool B: IISER Tirupati v IISER Berhampur
RESULT(114, "", "");   // Basketball girls, Pool A: IISER Thiruvananthapuram v IISER Mohali
RESULT(115, "", "");   // Volleyball boys, Pool A: NISER v CEBS
RESULT(116, "", "");   // Kho-Kho boys, Runners-up league: Pool A runner-up v Pool C runner-up [A2 v C2]
RESULT(117, "", "");   // Kabaddi girls, Pool A: IISER Kolkata v IISc
RESULT(118, "", "");   // Kho-Kho girls, Pool B: IISER Pune v IISER Tirupati
RESULT(119, "", "");   // Volleyball girls, Pool B: IISER Berhampur v NISER
RESULT(120, "", "");   // Football boys, Semi-final 1: Pool A winner v Pool C winner [A1 v C1]
RESULT(121, "", "");   // Carrom mixed, Pool B: IISc v IISER Mohali
RESULT(122, "", "");   // Basketball boys, Runners-up league: Pool B runner-up v Pool C runner-up [B2 v C2]
RESULT(123, "", "");   // Football girls, Pool A: IISER Bhopal v IISER Mohali
RESULT(124, "", "");   // Cricket boys, Pool A: IISER Bhopal v NISER
RESULT(125, "", "");   // Volleyball boys, Pool B: IISER Tirupati v IISER Berhampur
RESULT(126, "", "");   // Kabaddi girls, Pool B: IISER Mohali v IISER Pune
RESULT(127, "", "");   // Kho-Kho boys, Semi-final 1: Pool A winner v Pool C winner [A1 v C1]
RESULT(128, "", "");   // Volleyball girls, Pool B: IISER Bhopal v IISER Kolkata
RESULT(129, "", "");   // Volleyball boys, Pool A: IISc v IISER Mohali
RESULT(130, "", "");   // Volleyball girls, Pool A: IISc v IISER Mohali
RESULT(131, "", "");   // Volleyball boys, Pool B: IISER Bhopal v IISER Pune
RESULT(132, "", "");   // Carrom mixed, Pool A: IISER Pune v IISER Berhampur
RESULT(133, "", "");   // Carrom mixed, Pool A: IISER Kolkata v CEBS
RESULT(134, "", "");   // Carrom mixed, Pool B: NISER v IISER Thiruvananthapuram

/* ---------------- Sat 19 Dec ---------------- */
RESULT(135, "", "");   // Football boys, Pool B: IISER Bhopal v IISER Tirupati
RESULT(136, "", "");   // Volleyball boys, Pool A: NISER v IISER Kolkata
RESULT(137, "", "");   // Basketball girls, Pool A: IISER Thiruvananthapuram v IISc
RESULT(138, "", "");   // Volleyball boys, Pool A: CEBS v IISc
RESULT(139, "", "");   // Basketball boys, Runners-up league: Pool A runner-up v Pool C runner-up [A2 v C2]
RESULT(140, "", "");   // Basketball girls, Pool B: IISER Kolkata v IISER Bhopal
RESULT(141, "", "");   // Football girls, Semi-final 2: Pool A runner-up v Pool B winner [A2 v B1]
RESULT(142, "", "");   // Kabaddi boys, Semi-final qualifier: Pool A third v Pool B runner-up [A3 v B2]
RESULT(143, "", "");   // Kho-Kho girls, Semi-final 1: Pool A winner v Pool B runner-up [A1 v B2]
RESULT(144, "", "");   // Kho-Kho boys, Semi-final 2: Pool B winner v Best runner-up [B1 v D1]
RESULT(145, "", "");   // Volleyball girls, Pool A: IISER Pune v IISER Tirupati
RESULT(146, "", "");   // Cricket boys, Pool B: IISER Berhampur v IISER Tirupati
RESULT(147, "", "");   // Kho-Kho girls, Semi-final 2: Pool A runner-up v Pool B winner [A2 v B1]
RESULT(148, "", "");   // Volleyball boys, Pool A: IISER Mohali v IISER Kolkata
RESULT(149, "", "");   // Football girls, Semi-final 1: Pool A winner v Pool B runner-up [A1 v B2]
RESULT(150, "", "");   // Carrom mixed, Pool A: CEBS v IISER Bhopal
RESULT(151, "", "");   // Volleyball boys, Pool B: IISER Thiruvananthapuram v IISER Pune
RESULT(152, "", "");   // Kabaddi girls, Pool B: IISER Bhopal v IISER Mohali
RESULT(153, "", "");   // Basketball boys, Semi-final 1: Pool A winner v Pool C winner [A1 v C1]
RESULT(154, "", "");   // Carrom mixed, Pool B: IISc v IISER Tirupati
RESULT(155, "", "");   // Football boys, Runners-up league: Pool B runner-up v Pool C runner-up [B2 v C2]
RESULT(156, "", "");   // Basketball girls, Semi-final 1: Pool A winner v Pool B runner-up [A1 v B2]
RESULT(157, "", "");   // Kabaddi girls, Pool A: IISER Kolkata v IISER Thiruvananthapuram
RESULT(158, "", "");   // Volleyball girls, Pool B: IISER Bhopal v NISER
RESULT(159, "", "");   // Cricket boys, Pool A: IISER Mohali v NISER
RESULT(160, "", "");   // Volleyball boys, Pool B: IISER Bhopal v IISER Tirupati
RESULT(161, "", "");   // Basketball boys, Semi-final 2: Pool B winner v Best runner-up [B1 v D1]
RESULT(162, "", "");   // Volleyball girls, Pool A: IISER Tirupati v IISER Mohali
RESULT(163, "", "");   // Basketball girls, Semi-final 2: Pool A runner-up v Pool B winner [A2 v B1]
RESULT(164, "", "");   // Volleyball boys, Pool B: IISER Berhampur v IISER Thiruvananthapuram
RESULT(165, "", "");   // Volleyball girls, Pool A: IISc v CEBS
RESULT(166, "", "");   // Cricket boys, Pool A: IISER Bhopal v IISER Kolkata
RESULT(167, "", "");   // Volleyball girls, Pool B: IISER Thiruvananthapuram v IISER Bhopal
RESULT(168, "", "");   // Carrom mixed, Pool A: IISER Kolkata v IISER Bhopal
RESULT(169, "", "");   // Carrom mixed, Pool B: IISER Thiruvananthapuram v IISER Tirupati
RESULT(170, "", "");   // Carrom mixed, Pool B: NISER v IISER Mohali

/* ---------------- Sun 20 Dec ---------------- */
RESULT(171, "", "");   // Football boys, Runners-up league: Pool A runner-up v Pool B runner-up [A2 v B2]
RESULT(172, "", "");   // Basketball girls, Bronze match: Loser SF 1 v Loser SF 2 [L-SF1 v L-SF2]
RESULT(173, "", "");   // Cricket boys, Semi-final 1: Pool A winner v Pool B runner-up [A1 v B2]
RESULT(174, "", "");   // Kabaddi boys, Semi-final 1: Pool A winner v Qualifier winner [A1 v SFQ-W]
RESULT(175, "", "");   // Kabaddi boys, Semi-final 2: Pool A runner-up v Pool B winner [A2 v B1]
RESULT(176, "", "");   // Volleyball boys, Semi-final 2: Pool A runner-up v Pool B winner [A2 v B1]
RESULT(177, "", "");   // Volleyball girls, Semi-final 2: Pool A runner-up v Pool B winner [A2 v B1]
RESULT(178, "", "");   // Basketball boys, Bronze match: Loser SF 1 v Loser SF 2 [L-SF1 v L-SF2]
RESULT(179, "", "");   // Football girls, Bronze match: Loser SF 1 v Loser SF 2 [L-SF1 v L-SF2]
RESULT(180, "", "");   // Football boys, Semi-final 2: Pool B winner v Best runner-up [B1 v D1]
RESULT(181, "", "");   // Kabaddi girls, Semi-final 1: Pool A winner v Pool B runner-up [A1 v B2]
RESULT(182, "", "");   // Volleyball boys, Semi-final 1: Pool A winner v Pool B runner-up [A1 v B2]
RESULT(183, "", "");   // Volleyball girls, Semi-final 1: Pool A winner v Pool B runner-up [A1 v B2]
RESULT(184, "", "");   // Football girls, Final: Winner SF 1 v Winner SF 2 [W-SF1 v W-SF2]
RESULT(185, "", "");   // Basketball girls, Final: Winner SF 1 v Winner SF 2 [W-SF1 v W-SF2]
RESULT(186, "", "");   // Kabaddi girls, Semi-final 2: Pool A runner-up v Pool B winner [A2 v B1]
RESULT(187, "", "");   // Cricket boys, Semi-final 2: Pool A runner-up v Pool B winner [A2 v B1]
RESULT(188, "", "");   // Basketball boys, Final: Winner SF 1 v Winner SF 2 [W-SF1 v W-SF2]
RESULT(189, "", "");   // Kabaddi boys, Bronze match: Loser SF 1 v Loser SF 2 [L-SF1 v L-SF2]
RESULT(190, "", "");   // Volleyball boys, Bronze match: Loser SF 1 v Loser SF 2 [L-SF1 v L-SF2]
RESULT(191, "", "");   // Volleyball girls, Bronze match: Loser SF 1 v Loser SF 2 [L-SF1 v L-SF2]
RESULT(192, "", "");   // Kho-Kho boys, Final: Winner SF 1 v Winner SF 2 [W-SF1 v W-SF2]
RESULT(193, "", "");   // Kho-Kho boys, Bronze match: Loser SF 1 v Loser SF 2 [L-SF1 v L-SF2]
RESULT(194, "", "");   // Kho-Kho girls, Final: Winner SF 1 v Winner SF 2 [W-SF1 v W-SF2]
RESULT(195, "", "");   // Kho-Kho girls, Bronze match: Loser SF 1 v Loser SF 2 [L-SF1 v L-SF2]
RESULT(196, "", "");   // Cricket boys, Bronze match: Loser SF 1 v Loser SF 2 [L-SF1 v L-SF2]
RESULT(197, "", "");   // Carrom mixed, Semi-final 2: Pool A runner-up v Pool B winner [A2 v B1]
RESULT(198, "", "");   // Carrom mixed, Semi-final 1: Pool A winner v Pool B runner-up [A1 v B2]

/* ---------------- Mon 21 Dec ---------------- */
RESULT(199, "", "");   // Carrom mixed, Bronze match: Loser SF 1 v Loser SF 2 [L-SF1 v L-SF2]
RESULT(200, "", "");   // Cricket boys, Final: Winner SF 1 v Winner SF 2 [W-SF1 v W-SF2]
RESULT(201, "", "");   // Football boys, Bronze match: Loser SF 1 v Loser SF 2 [L-SF1 v L-SF2]
RESULT(202, "", "");   // Kabaddi girls, Bronze match: Loser SF 1 v Loser SF 2 [L-SF1 v L-SF2]
RESULT(203, "", "");   // Kabaddi girls, Final: Winner SF 1 v Winner SF 2 [W-SF1 v W-SF2]
RESULT(204, "", "");   // Volleyball girls, Final: Winner SF 1 v Winner SF 2 [W-SF1 v W-SF2]
RESULT(205, "", "");   // Carrom mixed, Final: Winner SF 1 v Winner SF 2 [W-SF1 v W-SF2]
RESULT(206, "", "");   // Football boys, Final: Winner SF 1 v Winner SF 2 [W-SF1 v W-SF2]
RESULT(207, "", "");   // Volleyball boys, Final: Winner SF 1 v Winner SF 2 [W-SF1 v W-SF2]
RESULT(208, "", "");   // Kabaddi boys, Final: Winner SF 1 v Winner SF 2 [W-SF1 v W-SF2]


/* ---------------- ATHLETICS (1st, 2nd, 3rd, 4th) ---------------- */
ATHLETICS("100m",     "Boys",  ["", "", "", ""], ["", "", "", ""]);
ATHLETICS("200m",     "Boys",  ["", "", "", ""], ["", "", "", ""]);
ATHLETICS("400m",     "Boys",  ["", "", "", ""], ["", "", "", ""]);
ATHLETICS("Discus",   "Boys",  ["", "", "", ""], ["", "", "", ""]);
ATHLETICS("Shot Put", "Boys",  ["", "", "", ""], ["", "", "", ""]);
ATHLETICS("Javelin",  "Boys",  ["", "", "", ""], ["", "", "", ""]);
ATHLETICS("100m",     "Girls", ["", "", "", ""], ["", "", "", ""]);
ATHLETICS("200m",     "Girls", ["", "", "", ""], ["", "", "", ""]);
ATHLETICS("400m",     "Girls", ["", "", "", ""], ["", "", "", ""]);
ATHLETICS("Discus",   "Girls", ["", "", "", ""], ["", "", "", ""]);
ATHLETICS("Shot Put", "Girls", ["", "", "", ""], ["", "", "", ""]);
ATHLETICS("Javelin",  "Girls", ["", "", "", ""], ["", "", "", ""]);


/* ---------------- MARCH PAST (1st, 2nd, 3rd, 4th) ---------------- */
MARCH_PAST(["IISc", "BPL", "PUNE", "NISER"]);


/* ---------------- TIME CHANGES (organising committee revisions) ---------------- */
// e.g. RESCHEDULE(2, "2026-12-17", "09:00", "10:15");   (matches 2, 3, 9 and 15 were moved from 15 Dec)


/* ---------------- ONLY IF NEEDED ----------------
   If two teams finish level and the tie is broken by something the site does not
   know (fair play, net run rate, toss ...), set the final order of that pool:
     POOL_ORDER("FB-B", "A", ["MOH", "KOL", "TVM"]);
   Event codes: CR-B FB-B FB-G BB-B BB-G VB-B VB-G KK-B KK-G KB-B KB-G CM-X
   ("RU" as the pool = runners-up league)

   If the organisers change a knock-out pairing, set the two teams by hand:
     TEAMS(173, "MOH", "IISc");
*/
