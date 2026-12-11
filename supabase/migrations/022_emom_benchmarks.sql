-- =====================================================================
-- 022: EMOM-Benchmarks (WODwell, Classic Benchmarks), 17 Stück.
-- Chelsea ist schon drin. Gruppe CrossFit, Merkmal Benchmark; Art und Geräte wie js/classify.js.
-- Gewichte in kg (♂/♀). Mehrfach ausführbar (legt nichts doppelt an).
-- =====================================================================

insert into workout_templates (title, workout, notes, tags)
select 'Macho Man', 'EMOM for as long as possible
3 power cleans (85/60 kg)
3 front squats (85/60 kg)
3 jerks (85/60 kg)', 'Score: Runden, bis eine Minute nicht mehr geschafft wird. Ben Bergeron, CrossFit New England. Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Langhantel', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Macho Man'));

insert into workout_templates (title, workout, notes, tags)
select 'Mikko''s Triangle', 'EMOM 39:00
Min 1: row
Min 2: SkiErg
Min 3: Assault bike
Min 4: rest
Same calories every working minute', 'Eine Kalorienzahl für alle Arbeitsminuten festlegen und jede Minute schaffen. 13 Runden. Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Rudergerät', 'Bike', 'SkiErg', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Mikko''s Triangle'));

insert into workout_templates (title, workout, notes, tags)
select 'Orbison', 'EMOM 20:00
4 burpees
6 air squats
8 sit-ups', 'Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Ohne Geräte', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Orbison'));

insert into workout_templates (title, workout, notes, tags)
select 'Death By …', 'EMOM for as long as possible
Min 1: 1 rep
Min 2: 2 reps
Min 3: 3 reps
etc.
Any movement', 'Übung frei wählen (z. B. Burpees, Thruster, Pull-ups). Jede Minute eine Wiederholung mehr, bis es nicht mehr geht. Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Leiter', 'Ohne Geräte', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Death By …'));

insert into workout_templates (title, workout, notes, tags)
select 'Death By Assault', 'EMOM for as long as possible
Ascending Assault bike calories
Min 1: 3 cal
Min 2: 6 cal
Min 3: 9 cal
etc. (+3 cal each minute)', 'Score: letzte geschaffte Minute. Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Leiter', 'Bike', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Death By Assault'));

insert into workout_templates (title, workout, notes, tags)
select 'Fortitude', 'Alternating EMOM 30:00 (15 rounds)
Even minutes: 15/12 cal row
Odd minutes: 15 burpees', 'Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Rudergerät', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Fortitude'));

insert into workout_templates (title, workout, notes, tags)
select 'Swole-Tel', 'EMOM 3:00
15 DB rows (2 × 12,5 kg)
10 push-ups
EMOM 3:00
10 DB rows (2 × 17,5 kg)
10 push-ups
EMOM 3:00
5 DB rows (2 × 20 kg)
10 push-ups
Then AMRAP 3:00
DB rows (2 × 12,5 kg)', 'Vier Teile, zusammen 12 Minuten. Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'AMRAP', 'EMOM', 'Kurzhanteln', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Swole-Tel'));

insert into workout_templates (title, workout, notes, tags)
select 'Optimus Prime', 'AMRAP 7:00
Wall balls (9/6 kg)
5 deadlifts (102,5/70 kg) at the top of each minute', 'Jede Minute zuerst 5 Deadlifts, Rest der Minute Wall Balls. Score: Wall Balls gesamt. Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'AMRAP', 'EMOM', 'Langhantel', 'Wall Ball', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Optimus Prime'));

insert into workout_templates (title, workout, notes, tags)
select 'Hang In There Partner', 'Partner EMOM 20:00
5 thrusters (42,5/30 kg)
5 burpees
While partner hangs from the pull-up bar', 'Abwechselnd: einer arbeitet, der andere hängt an der Stange. Lässt er los, wird erst weitergearbeitet, wenn er wieder hängt. Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Langhantel', 'Klimmzugstange', 'Benchmark', 'Partner']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Hang In There Partner'));

insert into workout_templates (title, workout, notes, tags)
select 'Thanksgiving Throwdown', 'EMOM 30:00
5 rounds of each movement:
5 front squats (75 % BW)
Rest 1 min
5 push presses (75 % BW)
Rest 1 min
5 muscle-ups
Rest 1 min
30 m sled push (200 % BW)
Rest 1 min
10 cal Assault bike
Rest 1 min', 'BW = Körpergewicht. Jede Übung 5 Runden, dazwischen 1 Minute Pause. Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Intervalle', 'Langhantel', 'Ringe', 'Bike', 'Schlitten', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Thanksgiving Throwdown'));

insert into workout_templates (title, workout, notes, tags)
select 'Bergeron Beep Test', 'EMOM for as long as possible
7 thrusters (34/25 kg)
7 pull-ups
7 burpees', 'Score: Runden, bis eine Minute nicht mehr geschafft wird. Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Langhantel', 'Klimmzugstange', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Bergeron Beep Test'));

insert into workout_templates (title, workout, notes, tags)
select 'Icon 6', 'EMOM 20:00
30 m sled push (+40/22,5 kg)
Max burpees in the remaining time', 'Score: Burpees gesamt. Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Max. Wdh.', 'Schlitten', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Icon 6'));

insert into workout_templates (title, workout, notes, tags)
select 'Assault-Con', 'EMOM 40:00 (4 rounds of 10 minutes)
Min 1: 500 m row
Min 2: 400 m run
Min 3: 1,6 km Assault bike
Min 4: 20 air squats
Min 5: 15 push-ups
Min 6: 10 pull-ups
Min 7–10: rest', 'Jede Übung startet zur vollen Minute, alle 10 Minuten eine neue Runde. Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Intervalle', 'Klimmzugstange', 'Rudergerät', 'Bike', 'Laufen', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Assault-Con'));

insert into workout_templates (title, workout, notes, tags)
select 'Ides of March', 'EMOM 23:00
Part A: 10 bench presses (85/42,5 kg)
Part B: 10 front squats (85/42,5 kg)
Part C: 10 pull-ups
Part D: 10 cal Assault bike
Rest 1 min after each part', 'Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Langhantel', 'Klimmzugstange', 'Bike', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Ides of March'));

insert into workout_templates (title, workout, notes, tags)
select 'Jump Around', 'Partner EMOM 15:00
Partner A: 8 alternating DB snatches (2 × 22,5/15 kg)
Partner B: 10 DB strict presses (2 × 22,5/15 kg)
Switch each minute
After every 3 minutes:
50 double unders each, together', 'Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Kurzhanteln', 'Springseil', 'Benchmark', 'Partner']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Jump Around'));

insert into workout_templates (title, workout, notes, tags)
select 'Half Chelsea', 'EMOM 15:00
10 pull-ups
15 push-ups
20 air squats', 'Wer aus der Minute fällt, macht 15 Minuten weiter und zählt die Runden. Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Klimmzugstange', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Half Chelsea'));

insert into workout_templates (title, workout, notes, tags)
select 'Harvest', 'EMOM 6:00
4 muscle-ups
20 wall balls (9/6 kg)', 'Quelle: WODwell (Classic Benchmarks).', array['CrossFit', 'EMOM', 'Ringe', 'Wall Ball', 'Benchmark']::text[]
 where not exists (select 1 from workout_templates where lower(title) = lower('Harvest'));

-- Kontrolle
select count(*) filter (where 'EMOM' = any(tags)) as emom_workouts, count(*) as workouts_gesamt from workout_templates;
