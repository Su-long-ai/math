# A06 — the split elliptic r=2 face pair forces a second numerator pitch

Status: **PROVED exact arithmetic lemma; the residual coefficient-height branch remains open.**

Continue from `a06-split-r2-numerator-square-pitch.md` and
`a06-split-infinity-elliptic-normal-forms.md`.

Use the split one-place r=2 notation
[
s=\alpha u+\beta,\qquad
u=\psi-G_2(x),\qquad
\alpha=A/D,\quad \beta=B/D,
]
with (G_2,R_1\in\mathbb Z[x]), (deg G_2=2),
(deg R_1\le1), and (gcd(A,B,D)=1).
For the two face coordinates write their anti-invariant expansions
[
k_b=A_b(x)+(b_b+c_bx)\psi,qquad
k_v=A_v(x)+(b_v+c_vx)\psi,
]
where (A_b,A_v\in\mathbb Q[x]) have degree at most three.

The carrier score identity gives the two exact coefficient relations
[
d_b b_b+d_v b_v=-d_u\alpha\ne0,qquad
d_b c_b+d_v c_v=0.                                      	ag{1}
]
The second anti-invariant direction is nonzero in the rank-two case.
Consequently the two vectors ((b_b,c_b)) and ((b_v,c_v))
are linearly independent: otherwise (1) would force the first
left-hand side to vanish.  In particular
[
\Delta_0=b_b c_v-b_v c_b\ne0.                           	ag{2}
]

Choose one positive integer (T) clearing the denominators of
(A_b,A_v,b_b,c_b,b_v,c_v), and put
[
F_b(x)=T(b_b+c_bx),qquad
F_v(x)=T(b_v+c_vx),qquad
\Delta=T^2\Delta_0\in\mathbb Z\setminus\{0\}.
]

For an actual integer point, (T(k_j-A_j(x))=F_j(x)\psi\in\mathbb Z).
Since
[
\psi=G_2(x)+m/A,qquad m=Ds-B,
]
and (F_j(x)G_2(x)\in\mathbb Z), we obtain
[
A\mid F_b(x)m,qquad A\mid F_v(x)m.                     	ag{3}
]
Let (g=\gcd(|A|,|m|)).  Then (|A|/g) divides both
(F_b(x)) and (F_v(x)).  But for two integer linear polynomials
the gcd of their values divides their resultant:
[
F_v'(x)F_b(x)-F_b'(x)F_v(x)=\Delta.
]
Therefore
[
oxed{\frac{|A|}{g}\mid |\Delta|,qquad
       g\ge\frac{|A|}{|\Delta|}.}                       	ag{4}
]

The earlier square-pitch argument also gives (A_\sharp\mid m),
hence (A_\sharp\mid g).  As before, (gcd(g,D)=1):
a common prime would divide (A,D,m), and then (B=Ds-m),
contradicting (gcd(A,B,D)=1).  Thus
[
Ds\equiv B\pmod g
]
has one residue class, and
[
oxed{
g\ge\max\left(A_\sharp,\frac{|A|}{|\Delta|}\right),\qquad
\#C(\mathbb Z)_{\rm actual}
\ll1+\frac{L_u}
{\max(A_\sharp,|A|/|\Delta|)}.
}                                                               	ag{5}
]
For each allowed (s), the quadratic equation in (x) has at most
two roots, as in the preceding note.

## Interpretation

This is stronger than the single congruence (m^2\equiv0\pmod A):
the two independent face-coordinate anti-invariant forms force a
nonzero integer resultant (Delta), and the actual short coordinate
lies in one progression modulo a divisor (g) of (A) that is at
least both (sqrt{|A|}) and (|A|/|\Delta|).

It closes the subrange (|A|\ge L_u|\Delta|) with (O(1)) points,
and gives a quantitative saving below that threshold.  The remaining
case is where the cleared face resultant (|\Delta|) is itself too
large relative to (|A|/L_u).  No claim is made that polynomial height
alone makes (Delta) subpower; controlling that resultant or using
its large coefficient in a second curve estimate is the next task.

The rank-drop case (Delta=0) is not a hidden exception: it contradicts
the rank-two split r=2 score relations (1), and belongs to the already
separated anti-invariant rank-one branch.
