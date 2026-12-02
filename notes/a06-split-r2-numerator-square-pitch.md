# A06 — the split elliptic r=2 numerator congruence gives an exact short-axis pitch

Status: **PROVED arithmetic refinement; nontorsion branch not yet closed.**

This continues `a06-split-infinity-elliptic-normal-forms.md` and
`a06-split-r2-torsion-translation-cut.md`.  It does not assume the
relative translation point is torsion.

Consider the split one-place degree-two model
[
D_x=P+Q,qquad (s)_\infty=2P,qquad
s=\alpha u+\beta,quad \alpha\ne0,
]
with
[
u^2+2G_2(x)u-R_1(x)=0,qquad
\deg G_2=2,quad \deg R_1\le1,quad R_1\not\equiv0.
]

First rescale the anti-invariant generator by one fixed rational
constant so that (G_2,R_1\in\mathbb Z[x]).  This is harmless:
if (u'=c u), then (G_2'=cG_2), (R_1'=c^2R_1), and the slope
(alpha) is replaced by (alpha/c).  Write
[
\alpha=A/D,qquad \beta=B/D,qquad
D>0,qquad \gcd(A,B,D)=1,
]
and for an actual integer (s) put
[
m=Ds-B=A u\in\mathbb Z.
]
The exact integral equation is
[
m^2+2A G_2(x)m-A^2R_1(x)=0.                 	ag{1}
]

## 1. Square-pitch lemma

Reducing (1) modulo (A) gives
[
m^2\equiv0\pmod A.
]
Define the square-root modulus
[
A_\sharp=\prod_{p^{e}\parallel |A|}
p^{\lceil e/2\rceil}.
]
Then
[
oxed{A_\sharp\mid m,qquad A_\sharp\ge\sqrt{|A|}.}       	ag{2}
]

Moreover,
[
oxed{\gcd(A_\sharp,D)=1.}                                  	ag{3}
]
Indeed, if a prime (p) divided both, then (p\mid A,D), so
(p\nmid B) by (gcd(A,B,D)=1).  But
(m=Ds-B\equiv-B\not\equiv0\pmod p), contradicting
(A_\sharp\mid m).

Combining (2) and (3),
[
Ds\equiv B\pmod {A_\sharp}
]
has exactly one residue class.  Thus all actual short coordinates
in the entire coefficient interval lie in one progression:
[
oxed{
s\equiv D^{-1}B\pmod {A_\sharp},qquad
\#\{s\}\ll1+L_u/A_\sharp
\ll1+L_u/\sqrt{|A|}.
}                                                               	ag{4}
]

For each fixed (s), equation (1) is a polynomial of degree at most
two in (x).  If (m\ne0), its (x^2)-coefficient is
(2A m\operatorname{lc}(G_2)\ne0).  If (m=0), it reduces to
(-A^2R_1(x)=0), a nonzero polynomial of degree at most one.
Therefore
[
oxed{
\#C(\mathbb Z)_{\rm actual}
\ll 1+L_u/A_\sharp.
}                                                               	ag{5}
]

In particular, if (|A|\ge L_u^2), the entire split (r=2)
one-place curve contributes (O(1)) actual points, with no
torsion assumption.  More generally, if
(|A|\ge n^{2u-\delta}), its contribution is
(O(n^{\delta/2+o(1)})).

## 2. Refined rectangular bound inside the forced progression

Write (s=s_0+A_\sharp t).  The (t)-interval has length
(O(1+L_u/A_\sharp)).  Substituting into (1) leaves a genuine
(x^2t)-monomial with nonzero coefficient
[
2A\,A_\sharp\,\operatorname{lc}(G_2)D.
]
Consequently the unequal-box plane-curve estimate on an (x)-bin
of width (U=n^{h+o(1)}) gives
[
oxed{
\#C_{\rm bin}
\ll_\eta
n^\eta
\left(1+
n^{\frac{h(u-a)}{2h+u-a}+o(1)}
\right),qquad
a=\log_n A_\sharp,
}                                                               	ag{6}
]
with the trivial one-point-per-(t) bound
(O(1+n^{u-a})) also available.  Thus the per-bin exponent is at
most
[
\min\left(u-a,\frac{h(u-a)}{2h+u-a}\right)+o(1).
]

## 3. Exact scope and remaining branch

This is a genuine gain whenever the numerator (A) has a fixed
positive power of (n).  It is stronger than merely recording
(m^2\equiv0\pmod A): the coprimality argument proves that the
short coordinate itself occupies one residue class modulo
(A_\sharp), not a union of classes.

It does **not** close the small-numerator branch
[
|A|=n^{o(1)}
]
or, more generally, the range where (A_\sharp) is too small to
improve the current per-curve budget.  That branch must use the
denominator quadratic congruence from
`a06-split-infinity-elliptic-normal-forms.md`, the carrier's
primitive-face arithmetic, or a separate real-branch argument.
Do not infer an effective modulus from (D) without controlling
the content of that quadratic.
