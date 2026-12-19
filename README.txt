INCI-IISM 2026 WEBSITE
======================
Fixtures, results, winners and championship standings for the Inter IISER,
NISER, CEBS & IISc Sports Meet (IISER Mohali, 15-21 December 2026).

Built from:
  - Official Match Timetable (13 Dec 2026): all 208 matches
  - Athletics timetable (revision of 15 Dec 2026): athletics times and event programme,
    football (boys) final 10:45-13:00, football matches of 15 Dec moved to 16-18 Dec
  - INCI-IISM 2026 Sports Rulebook: points, formats, tie-breaks, Best Athlete, all rules


FILES
-----
  index.html        Home: playing now, up next, latest results, championship race
  schedule.html     Day-wise matches and athletics events (filters: sport, boys/girls, institute)
  sports.html       Sport-wise: pool tables, knock-out bracket, all fixtures, rules
  winners.html      1st to 4th of every event with points, Best Athlete, March Past
  athletics.html    Athletics programme (4 mornings), results, athletics championship, Best Athlete
  champions.html    Overall championship, points by sport, points table
  institutes.html   Each institute's matches, progress in every event, points
  rules.html        Rulebook: general regulations, formats, points, March Past, every sport
  admin.html        Results entry page (pick winners by clicking)

  js/results.js     <<< THE ONLY FILE YOU UPDATE >>>
  js/data.js        All matches, athletics programme, day notes and rulebook text
  js/config.js      Points table, institute names, scoring rules and tie-breaks
  js/app.js         The engine that works everything out (no need to touch)
  css/style.css     Design
  fonts/            Fonts (free licence, see fonts/LICENSE-fonts.txt)


UPDATING RESULTS - two ways
---------------------------
A) By clicking (easiest, works on a phone too)
   1. Open admin.html.
   2. For each finished match choose the winner and type the score.
      Fill athletics (1st-4th, with athlete names) and March Past in the second tab.
   3. Open the "Publish" tab and click "Download results.js".
   4. Put that file in the js folder in place of the old js/results.js.
   Your work is saved in that browser as a draft. "Preview draft on the site"
   shows the whole site with your draft before you publish (only on your device).

B) By typing in js/results.js (any text editor, or the GitHub website)
   Each match already has a line. Write the winner between the first quotes:

       RESULT(120, "MOH", "2-1");   // Football boys, Semi-final 1 ...

   Winner codes:  CEBS  IISc  BER  BPL  KOL  MOH  PUNE  TVM  TPT  NISER
   (names like "IISER Mohali" or "Mohali" also work)
   "DRAW"  drawn pool match (cricket, football, kho-kho, carrom)
   "NR"    not played / no result, 1 point each (cricket, basketball, kho-kho pool matches)

   Athletics:  ATHLETICS("100m", "Boys", ["BPL", "MOH", "KOL", "PUNE"], ["Ravi", "Amit", "Sam", "Joe"]);
   March Past: MARCH_PAST(["MOH", "BPL", "KOL", "PUNE"]);

Everything else updates by itself: pool tables, who plays the semi-finals and
finals (A1, B2, best runner-up, qualifier winner, winner/loser of SF), medal
winners, Best Athlete, athletics championship and overall championship.
Pages that are already open pick up new results within 2 minutes.

Scores (they also decide tie-breaks, so please enter them):
  - Football, basketball, kho-kho, kabaddi: "3-1" etc. The order of the numbers does not matter.
  - Walkover / technical forfeit: "W/O". Football counts it as 2-0 (rulebook: +2 goal
    difference), basketball as 20-0 (FIBA forfeit).
  - Volleyball: always write the sets, e.g. "2-1"; pool points are 3/2/1/0 by sets.
    Add the set scores for the point ratio: "2-1 (25-20, 18-25, 15-11)".
  - Carrom: boards and board points, e.g. "2-1 (25-18, 12-25, 25-20)". Teams level on
    points are split by total point difference across all boards (rulebook).
  - Kabaddi: the scores decide a circular three-way tie (rulebook).
  - Cricket: any text, e.g. "142/6 v 120/9".

Athletics: write the athlete names. The Best Athlete award (gold 5, silver 3,
bronze 1; ties by golds, silvers, bronzes) is worked out from them.

After each update open admin.html, "Check" tab. It lists mistakes such as a
wrong code, a winner who is not playing in that match, a draw where draws are
not allowed, the same athlete twice in one event, or a typing mistake in the
file (that line is skipped and the rest still works). These warnings are shown
only on the device used for entering results.


TIES THE ORGANISERS DECIDE
--------------------------
The site applies the rulebook tie-breaks:
  Football    goal difference, goals scored (then fair play / penalties: organisers)
  Basketball  point difference
  Volleyball  set ratio, point ratio, then the match between two level teams
  Kabaddi     results between the level teams, then point difference among them
  Carrom      total board-point difference
  Cricket and kho-kho: the rulebook gives no tie-break.
If teams are still level where it matters (who goes through), the Check tab says
so and the next round stays empty until you set the organisers' order in the
"Pool order" tab (or add the POOL_ORDER line it shows you).


TIME CHANGES
------------
The 15 Dec revision moved football matches 2, 3, 9 and 15 from 15 Dec to 16-18 Dec.
Their new times are not in the documents, so the site shows them as "Moved".
In admin.html click "Moved: set the new time" on those rows (or "Change time" on
any other match), choose the day and start time, and publish. In results.js this is:
    RESCHEDULE(2, "2026-12-17", "09:00", "10:15");


PUTTING IT ONLINE (free)
------------------------
  - GitHub Pages: make a repository, upload all files and folders as they are,
    then Settings > Pages > deploy from the main branch. To update results,
    open js/results.js on GitHub, click the pencil, edit (or paste the text
    copied from admin.html > Publish), and commit.
  - Netlify Drop: drag the whole folder onto the page. Drag it again after
    replacing results.js.
  - Any college web server: copy the folder.
  - Without internet: double-click index.html.

If you used the earlier version: replace all files. Your old js/results.js still
works with the new site (keep it instead of the empty one if it has results).


GOOD TO KNOW
------------
  - Points (rulebook): basketball, cricket, football, kabaddi, kho-kho and volleyball
    1000/800/600/400 (boys and girls alike); carrom 500/400/300/200; each athletics
    event 100/80/60/40; March Past 800/640/480/320.
  - Gold and silver go to the two finalists, bronze and 4th to the bronze-match teams.
  - "Playing now" and "Up next" use Indian time. To see the site as it will look
    at another time, add ?now=2026-12-20T15:00 to the address.
  - Site title, footer note and refresh time are at the top of js/config.js.
