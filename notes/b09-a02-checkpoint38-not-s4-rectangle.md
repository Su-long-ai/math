# B09/A02 — checkpoint-38 common-boundary word is not an ordinary S4 rectangle

**Branch:** `research/b09-a02-moving-denominator-scalar-source-20261204-v2`  
**Status:** PROVED role/projection-order no-go.  The target-adjacent one-character (O(n^6)) theorem cannot directly replace the (n)-degree in C04 checkpoint 38.

C04 checkpoint 38 uses the genuine common-boundary four-word
[
e_1=(c_1,d_1),qquad
e_2=(c_2,d_2),qquad
e_3=(ar c_2,ar d_2),qquad
e_4=(ar c_1,ar d_1).
	ag{1}
]

The first two transitions form one two-port walk, the last two the second.
The two walks share the ordered graph boundary ((a,b)).  Thus
[
d_1capar d_1
i a,qquad
d_2capar d_2
i b.
	ag{2}
]

The one physical character imposes
[

u(e_1)^{epsilon_1}

u(e_2)^{epsilon_2}

u(e_3)^{epsilon_3}

u(e_4)^{epsilon_4}=1.
	ag{3}
]

By contrast, the ordinary one-character (S_4) rectangle theorem is for
[
(c_1,d_1), (c_2,d_1), (c_2,d_2), (c_1,d_2),
	ag{4}
]
or a role-reversed version.  Its decisive feature is **cross reuse of the
same two source chords at both target chords**.

The common-boundary word (1) contains no transitions
[
(c_1,ar d_1),qquad
(ar c_1,d_1)
	ag{5}
]
and no physical identity forces
[
ar c_1=c_2,qquad ar c_2=c_1.
	ag{6}
]

Therefore the fact that (d_1,ar d_1) (or (d_2,ar d_2)) share a real
root does not turn (3) into the standard (S_4) holonomy equation.

In particular, the theorem
[
#{H_	heta=1, d_1cap d_2
earnothing}ll n^6
]
from
`b09-a02-adjacent-target-one-character-fourth-trace.md`
is not a legal replacement for checkpoint 38's pair-state degree
[
nM^{o(1)}.
]

Checkpoint 38's free companion root is therefore a genuine one-dimensional
pair-state freedom at the level of one-character/common-boundary data.
Removing it requires an additional physical label, a weighted inverse such
as the rooted-load/shared-root route, or a different tensor flattening.

This no-go is independent of the correctness of the adjacent-target theorem;
it only fixes its legal placement.
