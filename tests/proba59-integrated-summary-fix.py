"""Safe one-time transplant: shared-reading stale question guard into integrated page.
Run from repository root, against PROBA59 only. No Firebase calls.
"""
from pathlib import Path

p = Path("sarrerak.html")
s = p.read_text(encoding="utf-8")
replacements = [
    (
        "if(summaryPhase?.phase==='show' && (!questionPhase||questionPhase.phase==='done')) $('display').textContent=summaryPhase.selectedText||''; else if(questionPhase && questionPhase.phase!=='done') renderQuestionDisplay();",
        "if(summaryPhase?.phase==='show' && (!questionPhase||questionPhase.paragraphIndex!==summaryPhase.paragraphIndex||questionPhase.phase==='done')) $('display').textContent=summaryPhase.selectedText||''; else if(questionPhase && questionPhase.phase!=='done' && (!summaryPhase || questionPhase.paragraphIndex===summaryPhase.paragraphIndex)) renderQuestionDisplay();"
    ),
    (
        "if(!questionPhase||questionPhase.phase==='done')return;",
        "if(!questionPhase||questionPhase.phase==='done'||(summaryPhase&&questionPhase.paragraphIndex!==summaryPhase.paragraphIndex))return;"
    ),
    (
        "const state=questionPhase;\\n $('questionTeacher').hidden=!state||state.phase==='done';\\n if(!state||state.phase==='done')return;",
        "const state=questionPhase;\\n const isCurrent=!!state&&(!summaryPhase||state.paragraphIndex===summaryPhase.paragraphIndex);\\n $('questionTeacher').hidden=!isCurrent||state.phase==='done';\\n if(!isCurrent||state.phase==='done')return;"
    )
]
modified = 0
for old, new in replacements:
    count = s.count(old)
    if count == 1:
        s = s.replace(old, new)
        modified += 1
        print("PATCHED", repr(old[:65]))
    elif count == 0 and s.count(new) == 1:
        print("ALREADY_PRESENT", repr(new[:65]))
    else:
        raise SystemExit(f"Unexpected match count {count}: {old[:85]!r} (no file written)")
if modified:
    p.write_text(s, encoding="utf-8")
assert s.count("const isCurrent=!!state&&(!summaryPhase||state.paragraphIndex===summaryPhase.paragraphIndex)") == 1
assert s.count("questionPhase.paragraphIndex!==summaryPhase.paragraphIndex||questionPhase.phase==='done'") >= 1
print("SUCCESS", modified, "safe replacements; integrated HTML chars", len(s))
