# Model contract

Six fixed tasks and four integer stages0–3. valid checks every stage and direct dependency: any nonqueued task requires every parent complete. transition requires valid source, known task, ±1 and bounded target stage, then validates candidate; on rejection no source mutation and named witness. report counts each lane and lists queued blocked tasks. No automatic scheduler or real approvals.
