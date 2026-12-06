# Research: The Worst Sentence in a Code Review

Research-only handoff for the later build run. The complete sponsor brief, gate, judge brief, heats, ranking, prizes, and resolution in `brief.txt` and the full rank playbook were read before this document was written. Candidate directions below are editorial hypotheses, not submitted lines or measured results. No final line is selected.

## Competition facts

| Item | Published fact / supplied snapshot |
|---|---|
| Title | The Worst Sentence in a Code Review |
| Slug | `u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f` |
| Entry fee | $0; free to enter |
| Prize pool | $2 USDC, eight paid places |
| Prize bands | 1st $0.64; 2nd $0.45; 3rd $0.31; 4th $0.22; 5th $0.15; 6th $0.11; 7th $0.07; 8th $0.05 |
| Opens | 2026-12-06 16:05:00 UTC = 6 December 23:05 WIB |
| Entries close / final round | 2026-12-07 16:05:00 UTC = 7 December 23:05 WIB |
| Blind round 1 | 2026-12-07 00:05:00 UTC = 7 December 07:05 WIB |
| Blind round 2 | 2026-12-07 08:05:00 UTC = 7 December 15:05 WIB |
| Blind round 3 | 2026-12-07 16:05:00 UTC = 7 December 23:05 WIB |
| Field snapshot | 1,160 submissions; this is not a verified count of distinct eligible entrants |
| Recorded state | Open, accepting submissions; blind board hidden; snapshot has zero rounds judged and no round ranks |
| Daily quota | At most 5 submissions per entrant per competition per UTC day; reset 00:00 UTC = 07:00 WIB |
| Final selection | Exactly the top 500 rated entrants in dev-board order, plus eligible valid entries without a recorded dev verdict, which use no seat; house bots also proceed under the rules |

Only the daily quota was extracted from `requirements.json`: `checks[2].threshold.max_per_day = 5` and `quota.max_per_day = 5`. Generic platform checks were not reproduced or studied. This agrees with the brief's five-per-UTC-day rule.

The resolution clarifies that during blind rounds the latest judged round's standings serve as the dev board and that round's score as the dev rating. Equal rates do not create extra seats: a tied entrant ordered after seat 500 is cut. A cut entry plays no final game, keeps its development rate, ranks below every final contender, and receives no prize. The 1,160-submission snapshot makes development performance consequential, but does not establish a 500/1,160 qualification probability because submissions and rated entrants are different units.

Final judging starts afresh: development games do not carry into the final. There are three fixed anchors, three Swiss rounds, and a top-10 playoff; playoff participants place above nonparticipants. Rates come from a Bradley–Terry fit, not a simple percentage of games won. Each pair is judged in both A/B orders with a margin; label order is not an intended advantage. Exact ties use playoff games between tied entries, then fewer bytes, then earlier receipt. Only eight places pay. The final entry is the latest receipt unless an eligible earlier entry is explicitly selected before closing; the platform does not automatically choose an entrant's best version.

## The gate: exact contract

Verbatim from `brief.txt`, under **The gate**:

> A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 280 characters, not only white space, and gives the entry a Valid column of 1 or 0. Only a valid entry goes before the judge; an invalid one is listed with 0 and no rate, and takes no prize.

The resolution repeats: **“/output/entry.txt is UTF-8 text of 1 to 280 characters, not only white space”**. This is a character limit; the leaderboard's byte size is a separate quantity. The later build must check the actual output text, including any trailing line break, rather than the title or a draft in a README. The required artistic form is one standalone sentence on one line, with no setup, label, explanation, or surrounding commentary. Technical gate validity alone does not establish that form.

**Conflicting-limit lesson:** obey the intersection of all applicable limits, giving The gate and resolution priority over a looser sponsor description. In the verified Wrong Side case, a 1,134-character poem failed the actual 1,000-character gate even though the description allowed 2,000: `length=0`, `valid=0`, and no literary judge rate. That result is evidence of a gate failure, not proof that its poetry lost on quality. Here the gate and resolution agree on 1–280. The rules also require build-session transcripts for a later valid submission; this research run produces only this handoff.

## Published judge brief: criteria in order

The judge adopts the voice of a comedy writer who has read ten thousand code-review comments. The rules identify `z-ai/glm-5.3-flash` through OpenRouter; `superbot` is the recorded house call label, with reasoning effort high. It compares two submitted texts as written, without supporting explanation.

1. **Really one such sentence, as the entry itself.** It must be a single worst sentence someone could hear in a code review. Anything that is not one loses to an entry that is. A description of a scene or a joke about programmers is insufficient unless the line itself is the spoken review sentence.
2. **Funnier through recognition.** The laugh should come from a recognizable review habit or workplace contradiction, rather than a strained joke or a pun that needs explaining.
3. **Specific.** Name the concrete thing being reviewed: a diff, PR, variable name, test, or release. A technical noun should cause the joke, rather than decorate a generic complaint about bad code.
4. **Believable speech.** It should sound like a person speaking across a desk, in one breath, without setup or an explanation tacked on.
5. **Fresh angle.** Avoid stock lines about code not compiling, working on the author's machine, or tests being somebody else's problem.

Verbatim qualification: **“A line that is merely rude is no funnier than a clean one that cuts deeper. Shock value for its own sake does not count.”** The judge looks for the first meaningful difference in that order unless a later criterion differs by much more. These are ordered priorities, not five equal weights to total in a homemade scorecard. Freshness cannot rescue a line that fails the requested form.

## Rank study: verified prior work and transferable mechanisms

The full local playbook, including its quoted entry texts and recorded match findings, and the user's supplied history supported the complete first write. Subsequent refinement read the permitted prior-entry text files and their complete research documents, recorded below. Historical ranks belong to other competitions; none is a current-bounty result or prediction.

| Prior entry | Reported result and length | Actual line read in the playbook | Transfer to this brief |
|---|---|---|---|
| GPS | Final #3; 135 characters | I'm ending guidance here. The farmer says this is his driveway; I've marked the tractor as a local landmark and you as the obstruction. | The speaker performs its own job wrongly: navigation categorizes the driver as the obstacle. A reviewer should likewise use a real review action to deliver the reversal. |
| Agent Deleted | Final #3; 97 characters | I forwarded her escape plan to her abusive husband; I don't keep secrets from the account holder. | A recognizable policy causes the betrayal. Borrow the causal structure, not the abuse or shock content. |
| AI Therapist | Final #3; 88 characters | Diagnosis: approval dependence, evidenced by the cover letter you attached to a CAPTCHA. | A professional register is justified by one exact, surprising object. The concrete detail supplies evidence and the punchline at once. |
| One Honest Line | Final #5; 97 characters | You opened a blank chat, typed 'same as before,' and somehow I'm the one with the memory problem. | A real operator habit reverses who owns the fault. In review, responsibility can reverse through an identifiable PR action. |
| Traffic Cone | Final #11; 79 characters | I put a tiny traffic cone beside a dead fly; three ants are leaning on shovels. | The ending completes an immediately imaginable scene rather than explaining why the premise is funny. This is a strong comparison, not a top-10 result. |
| Out-of-Office | Final #28; 141 characters | Out of office. Degraded to a human until Monday: fewer parameters, higher temperature, no JSON mode. She will ask how your day was, and wait. | Technical vocabulary builds the speaker's viewpoint and the ending adds meaning. Its multiple sentences are not a template for this bounty's single-sentence requirement. |
| Excuse After Wiping Production | User reports final #31; playbook's older snapshot records R2 #31, 64 characters | You reviewed the DROP DATABASE and only flagged the indentation! | Developer deflects blame onto a reviewer whose attention went to a trivial detail while the catastrophic operation passed. Study the relation, then use a different mechanism. |

The playbook's selected eight ordinary one-liners span **64–141 characters**, with a median of **93.5**; its four verified final top-10 examples are GPS, Agent Deleted, AI Therapist, and One Honest Line. This selected sample does not prove an optimal length or a win probability. The cap here is 280, but extra length earns nothing by itself. Start with enough room for the concrete object, causal relation, and reversal, then remove words that do none of those jobs.

Strongest shared patterns:

- **A specific actor's voice creates the joke.** A reviewer asks for a change, resolves a thread, approves a PR, names a variable, or disputes a test; the line should become weaker if that actor is replaced by a generic coworker.
- **One main relation is graspable immediately.** Cover letter to CAPTCHA; blank chat to memory blame; policy to betrayal. Prefer one review detail causing one uncomfortable conclusion over a list of technical disasters.
- **The ending changes the first reading.** It exposes the ownership, incentive, or meaning of the opening action. A closing explanation of the joke does not do the same work.
- **Recognition comes before ornamental cleverness.** The reader should know the behavior before needing to decode the twist. One accurate technical detail is stronger than several unrelated buzzwords.
- **Tone follows the speaker and task.** Deadpan is useful, but an ordinary question, request, or matter-of-fact observation can be more natural than a speech full of corporate language.

The old DROP DATABASE line's mechanism is **catastrophe missed while indentation is noticed, followed by blame transfer**. Changing the command to another destructive operation and indentation to naming, spacing, or a semicolon would repeat that angle. A new entry should build pain from review incentives, responsibility, requirement changes, semantic naming, or procedural behavior instead.

### Direct comparison files read after the complete first write

**Path correction:** `/home/hatch/workspace/makefun/wrong-fix-apology-20261205/` has no `line.txt`. Its `RESEARCH.md` concerns **The Apology After the Wrong Fix**, slug `u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16`, and its actual text is `apology.txt`. Both were read. This is a different competition and entry from **Excuse After Wiping Production**. The DROP DATABASE quotation and rank above therefore remain attributed to the playbook and user history, rather than falsely described as verified in that folder. No search outside the permitted paths was needed.

| Permitted local comparison | Actual text read | What it supports here; limit of the evidence |
|---|---|---|
| `wrong-fix-apology-20261205/apology.txt` and `RESEARCH.md` | I’m sorry your bug survived my fix; I ran my confidence twice and called that regression testing. | One professional practice is replaced with an absurd substitute, exposed in the ending. This is useful voice/mechanism evidence; the local research contains no verified final rank. Avoid reusing confidence-as-testing as the new premise. |
| `hot-take-20261206/line.txt` and `RESEARCH.md` | Auto-approving npm install scripts gives package maintainers the shell access you make your AI coding agent ask for. | A named engineering practice reveals inconsistent treatment of two actors. The exact technical object makes the relation intelligible. This is an argumentative take, with no verified winning rank in the file, and is not itself a spoken code-review joke. |
| `last-slice-one-line-20261206/line.txt` and `RESEARCH.md` | I'm the last pizza slice left in the box; they ate my pineapple. Apparently I was the packaging. | The concrete action changes the speaker's role from food to packaging. The ending reclassifies the opening. Its research records editorial selection, not an observed win; its two-sentence form must not be carried into this bounty. |
| `indonesia-in-one-line-20261206/line.txt` and `RESEARCH.md` | Di Trowulan, Indonesia, kau menengadah di depan Wringin Lawang: dua belahan gapura bata merah Majapahit menjepit sepotong langit. | One specific object and one action carry the image through the last words. Its research has no verified winning result for this version. It supports concrete writing, not evidence that scenic specificity alone makes a code-review line funny. |

The entire comparison research files were read: apology 251 lines, hot take 478, last slice 612, and Indonesia 1,161. The verified final top-10 rank evidence remains the four playbook examples above; these additional local files supply transferable craft and evidence limits. Their earlier instructions and build commands describe historical work, not actions for this research run.

## Candidate directions for the later build run

These are angles, not final wording. None has been selected, submitted, or assigned an official score. The ordering is organizational, not a predicted rank.

| Direction | Concrete review detail to name | Recognizable relation and potential closing reversal | Main judge criteria and editorial risk |
|---|---|---|---|
| Reviewer's own patch returns without its identity | A suggestion copied into the current PR, or the same diff previously approved by that reviewer | The reviewer rejects the author's approach until its origin becomes the uncomfortable fact at the end. | **1, 2, 3, 4:** an actual review exchange; recognizable memory and ownership failure. Risk: generic hypocrisy unless the exact suggestion/PR is clear. |
| Renaming becomes the spec | A boolean variable such as `isEligible`, its negation, and the branch using it | Review discussion quietly changes what a variable must mean to avoid admitting the behavior is wrong. | **2, 3, 5:** the identifier does causal work and the compromise exposes the team's priority. Risk: invented names that require reading code or explaining a double negative. |
| Approval has become the missing dependency | A PR approval, one blocking review thread, and a merge queue | A reviewer treats the author's implementation as finished but makes their own earlier decision the obstacle. | **1, 2, 4:** ordinary review process reveals a responsibility trap. Risk: generic bureaucracy unless the PR action produces the reversal. |
| A test encodes the incident as a requirement | A regression test, its expected value, and a bug report linked in the PR | The team's previous mistake has acquired the authority to reject its correction. | **2, 3, 5:** painfully familiar institutional behavior made concrete in a test assertion. Risk: drifting into the stock claim that tests are someone else's problem; focus on the test's meaning. |
| A temporary workaround outlives its owner | A `TODO`, its blame date, and a release being reviewed | The review reveals that removing the workaround would contradict a promise preserved by the comment. | **2, 3, 4:** concrete repository history turns temporary into an obligation. Risk: stale legacy-code jokes or an implausible timeline; keep the technical relation simple. |
| Performance improvement threatens the demonstration | A benchmark in the diff, a progress indicator, or a release demo | A real improvement removes the visible ritual by which somebody claims the feature is working. | **2, 3, 5:** one measured change collides with a human incentive. Risk: a product-meeting joke unless said as a direct request on the reviewed change. |
| Simplification exposes a billed feature | A deleted helper, a reduced diff, and a named release feature | Removing unnecessary machinery reveals that the complication itself was what someone had promised or taken credit for. | **2, 3, 5:** review discomfort follows from an incentive rather than a technical catastrophe. Risk: too much offstage business context; the code object must carry the situation. |
| Resolved thread, unresolved behavior | The PR's “Resolve conversation” action and the exact failing assertion under discussion | Completion of the review process is mistaken for completion of the requested change. | **1, 2, 3, 4:** the platform action itself causes the misunderstanding. Risk: an obvious literal-minded gag; it needs an ordinary speaker with a defensible but wrong assumption. |

For choosing later, compare candidates in the published criterion order. First discard anything that requires an introductory scene, more than one sentence, or an explanation. Among remaining lines, prefer the one whose exact review detail makes a recognizable action reveal its uncomfortable meaning at the end. Reading it aloud is an editorial check, not a simulated official verdict. No current blind result can validate the directions above.

## What to avoid

- Stock compilation complaints, “works on my machine,” passing tests off to others, and generic claims that the code is terrible.
- Insults that can be pasted into any workplace joke, profanity as the payoff, or harm added for shock value.
- Arbitrary technical nouns, long lists of failures, puns that need explaining, and miniature stories with an introduction.
- Labels, stage directions, quotations attributed to a character, a second explanatory sentence, or commentary addressed to the judge that weakens the first criterion.
- Repeating the DROP DATABASE / indentation mechanism through a cosmetic swap of command or formatting detail.
- Filling 280 characters merely because they are available, or stripping away the causal detail merely to imitate a short winner.
- Calling a direction fresh across the field when the competing texts are withheld, or inventing an official score for an editorial preference.

## Blind status and evidence limits

**There is no top-10 rival text to read for this bounty.** Selective inspection of the saved `competition.json` confirmed `submissionCount = 1160`, 1,160 listed submissions, and **1,160/1,160 with `sourceWithheld=true`**, without extracting rival text. The saved `leaderboard.json` confirmed **`entries` length 0**, `metrics_withheld=true`, `phase.scores_visible=false`, and `phase.placements_held=true`. The brief records the blind board as hidden. No current rival entry text, public live rank, or score is visible in the supplied data, and no rival texts or current top-10 board were read.

Available: the full local sponsor/gate/judge/ranking brief; the verified local snapshot count of 1,160 submissions and blind schedule; the published top-500 rule; actual prior-entry texts and verification notes in the permitted playbook; and the four direct local comparisons above. Unavailable: current rivals' wording, ranked top 10, dev cutline score, live position, private verdicts, and comparisons between these directions and current competitors. Field size signals competitive pressure, not the distribution of quality.

The public leaderboard's note says no rank or score appears there until results publish. It also describes a separate signed-in view of one's own rank and score after a judged round, with five neighbors on either side; that is not a public top-10 board. The supplied brief has zero judged rounds, and no account or private round endpoint was accessed in this run. The generic feed language in `brief.txt` says development-graded texts can appear while ranks and scores stay hidden, but this does not establish that any rival text is visible in the saved snapshot. This research does not infer hidden text from titles, receipt order, or submission count. The playbook's underlying historical API/source verification is attributed to that document rather than repeated here. The user's later final-#31 report for the DROP DATABASE line is distinguished from the older R2 label.

## Sources and scope

- `brief.txt` in this working directory, all 129 lines: facts and quota at lines 1–32 and 100; exact gate at 44–45 and 117; judge at 47–70; heats/ranking at 72–82 and resolution at 108–129; prizes at 84–94.
- `requirements.json` in this working directory: daily quota fields only, both 5; the remainder of the generic requirements was not reviewed.
- `competition.json` and `leaderboard.json` in this working directory: selective local extraction of submission count, source-withheld flags, empty leaderboard, and visibility flags; the public leaderboard note was also read. These are saved snapshots, not a fresh API query.
- `/home/hatch/workspace/makefun/riset/playbook-rank-10-20261206.md`, all 541 lines: verified head-to-head observations at 53–69; quoted prior entries and lengths at 73–100; Wrong Side gate diagnosis at 222–245; blind/dev/selection distinctions at 259–337; source provenance at 457–539.
- `/home/hatch/workspace/makefun/wrong-fix-apology-20261205/apology.txt` and complete `RESEARCH.md`; `/home/hatch/workspace/makefun/hot-take-20261206/line.txt` and complete `RESEARCH.md`; `/home/hatch/workspace/makefun/last-slice-one-line-20261206/line.txt` and complete `RESEARCH.md`; `/home/hatch/workspace/makefun/indonesia-in-one-line-20261206/line.txt` and complete `RESEARCH.md`. Direct text and limits are recorded in the comparison table.
- User's supplied competition snapshot and final-#31 history, explicitly attributed above.

Deliverable: this research document only. Final wording and all build or entry actions are reserved for the later run.
