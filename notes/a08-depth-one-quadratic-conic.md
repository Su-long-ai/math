# A08: critical-height depth-one quadratic conic with tiny rows

Status: **PROVED exact finite counterexample stress test in the dangerous A07 depth-one / small-gcd branch.**

This is the first A08 construction that simultaneously has:

- a genuinely non-affine (quadratic) fixed-level root family;
- critical height \(M\asymp n^2\);
- a first prime \(p\mid t\) with \(v_p(t)=1\);
- A07 primitive gcds \(g=h=1\);
- globally injective physical cube scores after bounded conflict thinning;
- tiny exact score rows;
- linearly many distinct active rows for one fixed carry.

It still reaches only the linear scale. More importantly, its A07 projective slope fibres remain bounded, which identifies a more precise missing ingredient.

## 1. Quadratic fixed-level family

Start with the classical quadratic four-cube identity
\[
P^3+Q^3=x^3+w^3-y^3-z^3,
\]
where, for a parameter \(r\),
\[
\begin{aligned}
x&=2(P+Q)r^2+4Qr+Q,\\
w&=2(P+Q)r^2+4Qr-P+2Q,\\
y&=2(P+Q)r^2-(P-3Q)r-P,\\
z&=2(P+Q)r^2+(P+5Q)r-P+2Q.
\end{aligned}
\]

Set
\[
P=b,\qquad Q=1-b,\qquad P+Q=1,
\]
and shift \(r=2b+u\). The four roots become
\[
\boxed{
\begin{aligned}
x_b(u)&=2u^2+4bu+4u+7b+1,\\
y_b(u)&=2u^2+4bu+3u+5b,\\
z_b(u)&=2u^2+4bu+5u+7b+2,\\
w_b(u)&=2u^2+4bu+4u+5b+2.
\end{aligned}
}
\tag{1}
\]
They satisfy the exact identity
\[
\boxed{
x_b(u)^3-y_b(u)^3-z_b(u)^3+w_b(u)^3
=3b^2-3b+1.
}
\tag{2}
\]

Choose
\[
b=400,\qquad
\boxed{p=3b^2-3b+1=478801,}
\]
which is prime and \(p\equiv1\pmod3\). Thus the fixed level is exactly \(t=p\), so
\[
\boxed{v_p(t)=1.}
\]

All four roots are positive for \(1\le u\le b\), and
\[
x_b(u),y_b(u),z_b(u),w_b(u)=O(b^2)=O(p).
\]
The raw parameter count is \(b\), so the physical root count is \(n\asymp b\) and
\[
M\asymp b^2\asymp p\asymp n^2.
\]

## 2. Exact first-prime cleaning and critical-height certificate

Start with all \(u\in\{1,\ldots,400\}\). Delete the one parameter at which the exceptional-slope numerator vanishes, and form a conflict graph joining two parameters if:

1. any of their four cube-score residues collide modulo \(p\); or
2. their designated active-row residues \(x_b(u)^3-y_b(u)^3\bmod p\) collide.

A deterministic minimum-current-degree greedy independent set retains \(392\) parameters. Let \(\mathcal A\) be the four roots from every retained parameter.

The exact physical root set has
\[
\boxed{
n=1568,\qquad M=955205,\qquad
M/n^2=0.38851202949291963.
}
\]
All \(1568\) roots have distinct cube-score residues modulo \(p\).

Using **all** \(n(n-1)=2457056\) ordered physical chords, the exact score strip has:

- \(476040\) nonzero score rows;
- row sizes \(1\)–\(17\);
- no duplicate exact score values inside any row;
- \(3155200\) nonzero exact carries with at least one row witness.

The full carry audit gives
\[
\boxed{
R_p(p)=R_p(-p)=1560,
}
\]
and every other nonzero carry has support at most \(8\). Every one of the \(1560\) active rows at \(t=p\) has a four-distinct-root witness.

The \(1560\) witnesses have:

- \(1560\) distinct exact gap pairs \((j,j')\);
- the same ordinary defect \(h_-=j-j'=1\);
- no vanishing first-prime generic invariant among \(j,j',h_-,q,R,\Delta,\Omega\), the exceptional-slope numerator, and the row residue.

Thus this is a depth-one, critical-height, tiny-row, generic family that reaches almost the full linear row scale.

## 3. A02 lifted-target split

For the \(1560\) selected four-distinct witnesses, the folding parameter \(m\) has distribution
\[
\boxed{
m=0:\ 1060,\qquad
m=1:\ 276,\qquad
m=-1:\ 224.
}
\]
Each of the three A02 lifted targets therefore has linear support, but none has superlinear support.

## 4. Exact row-normalized energy

Using all physical chords and the genuine reciprocal row weights,
\[
\boxed{
\sum_{t\ne0}W_p(t)^2
=
\frac{40163921299623287}
{166807788366541136855040}
}
\]
and numerically
\[
\boxed{
\sum_{t\ne0}W_p(t)^2
=
2.4077965239469297\times10^{-7}
=
0.5919866320892496\,n^{-2}.
}
\]
The common depth-one level has
\[
\boxed{
W_p(p)=\frac{3154031}{31642490880},
\qquad
nW_p(p)=0.1562936567400853.
}
\]
So the dangerous p-adic depth does not by itself make the normalized energy large.

## 5. Exact A07 primitive determinant audit

For every one of the \(1560\) four-distinct witnesses, use A07's pair-sum decomposition
\[
s=x+w,\qquad r=y+z,
\]
\[
a=x^2-xw+w^2,\qquad
c=y^2-yz+z^2.
\]
(Here \(c\) denotes the second quadratic cofactor, not the parameter \(b\).)

The exact identities are
\[
\boxed{s-r=1,\qquad sa-rc=p.}
\tag{3}
\]
For every selected witness,
\[
\boxed{
\gcd(s,r)=1,\qquad \gcd(a,c)=1,\qquad
p\nmid srac,\qquad D=sa-rc=p.
}
\tag{4}
\]
Thus A07's primitive decomposition has
\[
g=h=1,\qquad e=v_p(D)=1,\qquad D_*=1.
\]
This is precisely the depth-one, small-gcd branch singled out by A07.

### Why this example does not create a large projective slope fibre

The projective slope is
\[
\lambda(u)=s/r=1+1/r(u)\pmod p,
\]
where
\[
r(u)=y_b(u)+z_b(u)
=4u^2+8bu+8u+12b+2.
\]
For \(u,v\in[1,b]\),
\[
r(u)-r(v)
=(u-v)\bigl(4(u+v)+8b+8\bigr).
\tag{5}
\]
At \(b=400\), both factors are nonzero and strictly smaller than \(p\). Since \(p\) is prime, (5) shows that \(r(u)\bmod p\), and hence \(\lambda(u)\), is injective in \(u\).

The four role permutations attached to one parameter have the same \((s,r,a,c)\). Consequently the full \(1560\)-witness set has:

- \(392\) distinct projective slopes;
- maximum projective-slope fibre exactly \(4\);
- \(392\) distinct first transverse digits \(D_*(ra)^{-1}=(ra)^{-1}\bmod p\), again with multiplicity at most \(4\).

So even with \(e=1\) and \(g=h=1\), this quadratic family does **not** exploit the large lattice fibre allowed by A07's worst-case bound.

## 6. Larger-scale confirmation

The same construction also works at
\[
b=1008,\qquad p=3b^2-3b+1=3045169,
\]
where \(p\) is prime. After generic/root-score thinning and a final deletion of the few colliding orientation rows, \(996\) parameters remain:
\[
n=3984,\qquad M=6084293,\qquad
M/p=1.9980148885,\qquad M/n^2=0.3817939612.
\]
All four orientation row residues are distinct, giving
\[
R_p(p)\ge n=3984.
\]
Across all four orientations the A07 checks again give \(g=h=1\), \(D=p\), and no vanishing first-prime generic invariant. The \(996\) parameter slopes and first transverse digits are distinct, with each slope represented by at most four orientations.

This larger run is a designated-level/support certificate, not a full all-carry energy audit.

## 7. Updated A08 frontier

This closes the previous gap: A08 now has a non-affine, critical-height, depth-one family in the exact A07 small-gcd branch.

It still fails to be a counterexample to the target because the primitive projective slopes are nearly injective. The remaining dangerous configuration is now more specific:

> Find a critical-height depth-one fixed-level family in which many distinct physical records share one primitive projective slope \(\lambda=s_0/r_0\bmod p\) (or one first transverse digit), while retaining small \(g,h\), injective root scores, and a common A02 lifted target.

The present quadratic family has \(s-r=1\), which forces \(\lambda=1+1/r\) and makes the slope injective. Another root architecture must break that rigidity. If no such family exists, the A07 lattice bound should be combined with the physical root map to prove a subpower slope-fibre bound even when \(g=h=1\).

Regression:
experiments/a08_depth_one_quadratic_conic.py


## 8. Reproducibility status

The previously missing regression is now committed. It independently reconstructs the deterministic conflict graph and retained parameter set, scans all \(n(n-1)=2,457,056\) ordered physical chords, computes every nonzero exact carry and the full reciprocal-row-normalized energy, and checks one four-distinct witness in every \(p\)-active row. It also checks all A07 primitive invariants and the A02 lifted-target split.

Run:
python experiments/a08_depth_one_quadratic_conic.py
