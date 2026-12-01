# A09 — Lai--Wu saving survives the genuine first-prime coloring

Status: **PROVED direct colored residual reduction.**

This is the colored continuation of [a09-lai-wu-l8-defect-dispersion.md](a09-lai-wu-l8-defect-dispersion.md).

Let the retained marked four-root records be assigned to their genuine first
prime (p) as in A01/A02.  Write
[
m_{p,t,h}
]
for the number of retained records of color (p), scalar level (t), and
ordinary defect (h), and
[
m_{p,t}=sum_h m_{p,t,h}.
]

The first-prime assignment is a partition (or, in the harmless versions where
one record carries (M^{o(1)}) admissible first labels, it has only a
subpower overlap).  Hence for every fixed ((t,h)),
[
sum_p m_{p,t,h}^2
le
left(sum_p m_{p,t,h}ight)^2.
	ag{1}
]

A09 checkpoint 21, using Lai--Wu 2026, gives at the critical scale
(Masymp n^2)
[
sum_{t,h}
left(sum_p m_{p,t,h}ight)^2
ll
n^{5-ho+o(1)},
qquad
ho=rac1{23750}.
	ag{2}
]

Combining (1)--(2),
[
oxed{
sum_{p,t,h}m_{p,t,h}^2
ll
n^{5-ho+o(1)}.
}
	ag{3}
]

Thus the fixed-power Lai--Wu saving survives the genuine first-prime coloring
with no exponent loss.

## 1. Colored effective ordinary-defect support

For a nonempty colored scalar cell define
[
{mathsf H}_p(t)
=
rac{m_{p,t}^2}{sum_hm_{p,t,h}^2}.
	ag{4}
]
Then (3) is exactly
[
oxed{
sum_{p,t}
rac{m_{p,t}^2}{{mathsf H}_p(t)}
ll
n^{5-ho+o(1)}.
}
	ag{5}
]

A02's same-color heavy extraction already proves
[
oxed{
sum_{p,t}m_{p,t}^2
ge
n^{5+delta/2-o(1)}.
}
	ag{6}
]
This is the unweighted same-((p,t)) reservoir underlying A01's normalized
weighted lower bound.

Fix (eta>0) and put
[
K=n^{ho+delta/2-eta}.
	ag{7}
]
The same-color pair mass on cells with
[
{mathsf H}_p(t)le K
]
is bounded using (5):
[
egin{aligned}
sum_{{mathsf H}_p(t)le K}m_{p,t}^2
&=
sum_{{mathsf H}_p(t)le K}
{mathsf H}_p(t)
rac{m_{p,t}^2}{{mathsf H}_p(t)}
\
&le
K,n^{5-ho+o(1)}
\
&le
n^{5+delta/2-eta+o(1)}.
end{aligned}
	ag{8}
]

Compared with the forced lower bound (6), this is power-negligible.
Therefore the supercritical colored pair reservoir may be trimmed so that
[
oxed{
{mathsf H}_p(t)
ge
n^{ho+delta/2-o(1)}
}
	ag{9}
]
on every cell carrying a non-negligible part of that reservoir.

This is strictly stronger than the previous colored information: the
additional (n^ho) survives **inside the same first-prime cells**, not only
after forgetting (p).

## 2. Global colored ((p,t,h)) support

If the retained first-prime marked family has total record mass
[
H_{m mark}=n^{4-o(1)},
]
then Cauchy and (3) give
[
#{(p,t,h):m_{p,t,h}>0}
ge
rac{H_{m mark}^2}
     {sum_{p,t,h}m_{p,t,h}^2}
ge
n^{3+ho-o(1)}.
	ag{10}
]

Thus the new fixed-power spread is not an artifact of summing over colors:
[
oxed{
#operatorname{supp}(p,t,h)
ge n^{3+1/23750-o(1)}.
}
	ag{11}
]

## 3. Interface with the live zero-mode problem

A01's current continuation has localized any bad normalized colored energy to
tiny score-residue rows:
[
N_gle n^{delta/4+o(1)},
]
while one bad same-((p,t)) cell contains superlinearly many active rows.

Equation (9) adds an independent fact about the **same bad colored reservoir**:
a power-negligible part aside, a same-((p,t)) pair cell responsible for the
A02 lower bound must also use
[
n^{delta/2+ho-o(1)}
]
effective ordinary-defect values.

This does not yet identify A01's endpoint-transition gap (h) with the
four-root ordinary defect, so no chirp-frame saving is claimed automatically.
The correct next calculation is to push the record ordinary defect through
A01's pair-vertex/switching coordinates and determine whether the tiny-row
zero mode can retain such broad colored defect support.

## 4. Why this is a real residual reduction

Before Lai--Wu, the colored same-((p,t)) energy lower (6) was compatible
with effective defect support only (n^{delta/2-o(1)}), which vanishes as
(delta	o0).

Now the same reservoir necessarily has
[
n^{1/23750+delta/2-o(1)}
]
effective defect support.  The extra exponent is fixed independently of the
hypothetical violation size.

Therefore any endpoint model or inverse theorem which concentrates the
same-color heavy pair mass on fewer than (n^{1/23750-o(1)}) ordinary
defects is now unconditionally excluded.

## NEXT

1. Rewrite the four-root ordinary defect (h) in A01's current
   pair-vertex/chirp coordinates and test whether broad
   ({mathsf H}_p(t)) forces dispersion of the endpoint transition gaps.
2. Recompute A02's (eta=0) zero-mode after restricting to the
   (n^{ho+delta/2})-broad colored defect sector.
3. Audit Lai--Wu Proposition 2.8 directly on each colored defect subfamily;
   it is hereditary for arbitrary chord subsets and may preserve a further
   fraction of the fixed saving after row normalization.
