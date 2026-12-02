# B03 checkpoint 02 — global exact-lift recurrence and the pure-cube component

**Status.** Two new exact statements are proved:

1. For a fixed physical anchor, primitive direction, exact carry and exact lift pair, there are at most four ordered records, globally across all windows.
2. The entire \(K=0\) moving-exceptional locus has \(O_{P,\varepsilon}(nM^\varepsilon B+nB^2)\) actual records in one fixed nonzero exact-carry cell, where \(B=1+O_P(M/p)\). At the critical scale this is \(n^{1+o(1)}\).

The \(K\ne0\) unrestricted moving-slope count remains OPEN. No scalar-eighth closure is claimed.

## 1. Live source pins

- Owned branch at start of this pass: \`research/aux-b03-moving-exceptions\`, head \`cbe3d4f54215cb8d7be6246423e8ef51a1f020ea\`.
- Previous moving-curve checkpoint: \`auxiliary/B03/checkpoint-01-moving-genus-two-reciprocal-switch.md\`, blob \`df73e48334c3b02c295a9541be9103d19320b68e\`.
- Previous exact conic regression: \`auxiliary/B03/b03_moving_exceptional_curve.py\`, blob \`abd4241f9b9b6dd6887a41cd59b4d7da992c05f1\`.
- Shared conic input: \`notes/support-two-switch-conic.md\`, blob \`9ff18d6cc5e3b40ef6aa1f3b21135f8ff383b776\`.
- A03 bounded-degree tracker theorem: \`notes/a03-bounded-degree-resultant-trackers.md\`, blob \`03f2c217e28569ba64c928eb92161280ffdf95e4\`.
- A05 fully-rainbow cycle input: \`notes/a05-fully-rainbow-active-row-cycle.md\`, blob \`e2c5e6c073b13706410398e66483e02f7d44949c\`.
- Main integrator synthesis read at main head \`8a279420aef378703595a37ed0c59977c84c6c4e\`, synthesis blob \`89b16c39f430d792b23f27e8077649ea6559cd37\`.

All writes in this pass are confined to \`auxiliary/B03/\` on the owned branch.

## 2. Global fixed-anchor exact-lift-pair fibre is at most four

Let
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]
and write
\[
j=x-y,\quad j'=z-w,\quad
q=P[x,y],\quad q'=P[z,w],
\]
so
\[
P(x)-P(y)=jq,\qquad P(z)-P(w)=j'q',
\qquad t=jq-j'q'.
\]

Fix a physical integer anchor \(w\), a primitive integer direction
\((k,m)\) with \(km\ne0\), a nonzero exact carry \(t\), and exact lifts
\[
U=\frac{kj-mj'}p,\qquad
V=\frac{kq'-mq}p.
\]
The assertion is conditional only on these quantities being integral for the records under consideration.

**Theorem.**
\[
\boxed{
\#\{(x,y,z,w): (w,k,m,U,V,t)\text{ fixed}\}\le4.
}
\tag{B03.15}
\]
If \(U=0\), the sharper bound is at most two.

**Proof.** Take two records with the same labels. Subtracting their two lift equations and using \(\gcd(k,m)=1\), there are integers \(r,s\) such that
\[
\Delta j=mr,\quad \Delta j'=kr,\qquad
\Delta q=ks,\quad \Delta q'=ms.
\]
Subtract the exact carry equations:
\[
\begin{aligned}
0=\Delta t
&=r(mq-kq')+s(kj-mj')\\
&=p(Us-Vr).
\end{aligned}
\]
Thus
\[
Us=Vr. \tag{B03.16}
\]

The case \(U=V=0\) is impossible: the two lift equations would give
\(kj=mj'\) and \(kq'=mq\), hence \(t=0\).

If \(U=0\), then \(V\ne0\), so (B03.16) gives \(r=0\). Thus \(j,j'\)
are fixed, and the second lift fixes \(q\). For fixed \(j=x-y\), the
quantity
\[
q=a\frac{3(x+y)^2+j^2}{4}+b(x+y)+c
\]
is quadratic in \(x+y\), with nonzero leading coefficient. There are at
most two ordered pairs \((x,y)\).

If \(U\ne0\), (B03.16) gives
\[
kU\,\Delta q'=mV\,\Delta j'.
\]
Therefore \(kUq'-mVj'\) is constant on the entire label class. With
\(j'=z-w\) and \(w\) fixed,
\[
q'=a(j')^2+(3aw+b)j'+(3aw^2+2bw+c)
\]
is a genuine quadratic in \(j'\). Since \(kUa\ne0\), at most two
values of \(j'\) occur. For each one, \(z\) is fixed, the first lift
fixes \(j\), and the second lift fixes \(q\); there are at most two
ordered \((x,y)\) pairs. This gives four.

The argument is over the actual integers. It has no window parameter,
no height restriction and no finite-field incidence loss. \(\square\)

### Rooted strengthening: the lift-pair label is a genuine local-conflict color

The fixed-anchor theorem is only the \(w\)-slot case of a stronger
statement. Fix \((p,t)\), a primitive direction \((k,m)\), and the
exact pair \((U,V)\), but **do not fix the anchor**.

**Rooted theorem.** For any fixed physical integer \(r_0\), and any
one prescribed slot \(x,y,z,w\), at most four records with label
\[
\lambda=(k,m,U,V)
\]
can have that slot equal to \(r_0\). If \(U=0\), the bound is at
most two. Consequently, allowing \(r_0\) to occur in any of the
four slots, at most sixteen records of one label contain \(r_0\).

**Proof.** The difference calculation above gives
\[
Us=Vr.
\]
If \(U\ne0\), it follows that
\[
mU\,\Delta q=kV\,\Delta j,\qquad
kU\,\Delta q'=mV\,\Delta j'. \tag{B03.19}
\]
If \(x\) or \(y\) is fixed, \(q\) is a genuine quadratic in
\(j=x-y\), with leading coefficient \(a\). The first relation
places \((j,q)\) on a line, so there are at most two possible
\(j\)'s. For each one, the other endpoint of the first chord is
fixed; the two lift equations then fix \(j'\) and \(q'\). With
\(j'\) fixed, \(q'\) is quadratic in the remaining endpoint of
the second chord, so there are at most two completions.

If \(z\) or \(w\) is fixed, use the second relation instead:
\(q'\) is quadratic in \(j'\), so there are at most two \(j'\)'s;
the lift equations then fix \(j,q\), and the first chord has at
most two completions. This proves the bound four in every
prescribed slot.

If \(U=0\), then \(V\ne0\) and \(Us=Vr\) forces \(r=0\), hence
\(\Delta j=\Delta j'=0\). A fixed root in either chord fixes its
partner in that chord. The second lift then fixes the other
divided difference, and a fixed gap/divided-difference pair has
at most two endpoint lifts. The sharper bound two follows.
Finally \(U=V=0\) is impossible for \(t\ne0\), as shown above.
\(\square\)

Thus, at any physical root, a fixed label \(\lambda\) has local
multiplicity at most \(16\) across all four slots. **Unlike the
anchor-containing label \((w,k,m,U,V)\), this label omits \(w\)**
and is not automatically rainbow merely because a cycle is
physically endpoint-disjoint.

For A05's actual Janzer graph, the four roles are first split into
four disjoint root classes and the graph vertices are the (x)- and
(y)-classes. A graph vertex therefore occupies exactly one of the
two graph-edge slots, not both. The rooted theorem gives at most four
same-(lambda) records incident to that vertex. Hence the forbidden
edge relation
[
eapprox fquadLongleftrightarrowquad
(k,m,U,V)_e=(k,m,U,V)_f
]
has Janzer local parameter
[
oxed{s_{lambda}le4}
]
on the A05 graph (rather than the cruder all-slot bound (15)).
This is a genuine additional arithmetic color: it can be imposed
globally between any two graph edges with the same label, while the
rooted theorem supplies exactly the required per-edge/per-vertex
forbidden-relation bound. The extraction still has to be rerun with
this color.

**Common-anchor corollary.** Suppose the A05 extraction has produced
(mathcal C) edge-disjoint cycles through one graph vertex (v_*).
Each cycle uses a distinct edge incident to (v_*). Since a fixed
(lambda=(k,m,U,V)) can occur on at most four edges incident to
(v_*), the anchor edges of these cycles realize at least
[
oxed{|{lambda(C):Cinmathcal C}|ge |mathcal C|/4.}
]
Thus the (gg n^{gamma-o(1)}) cycles through a common anchor in the
main synthesis force (gg n^{gamma-o(1)}) distinct exact lift-pair
labels *at that same anchor*. This is the precise B03 input for the
B04 shared-anchor return-jet comparison; it does not by itself imply
that the return-jet scalar (chi) varies with (lambda).

A finite cross-anchor witness confirms that the label really can
repeat across moving anchors: for \(p=101,K=8,t=292698\), the
records
\[
(75,33,54,40),\qquad (82,40,75,61)
\]
have the same \((k,m,U,V,t)=(1,3,0,-207,292698)\). They have
different anchors \(w=40,61\), and the physical root \(40\) occurs
in different slots. The regression verifies both records and
the rooted multiplicity.

Summing the fixed-anchor theorem over the at most \(n\) anchors
also gives a global fibre bound \(4n\) for fixed
\((k,m,U,V,t)\). Within one fixed \((w,\alpha)\) branch, the
stronger anchored bound gives at least \(R/4\) distinct \((U,V)\)
pairs among \(R\) records; if only \(L\) values of \(U\) occur,
there are at least \(R/(4L)\) distinct \(V\)'s.

The earlier A08.17 and A08.20 controls remain compatible: one has
fixed direction and first lift but varying second lift; the other
has varying directions with a fixed lift pair and varying anchors.
The genuine two-record cell at \(p=1009,K=929,t=36324\) has common
\(w=13,\alpha=251\), but lift pairs \((3,-380)\) and \((2,-666)\);
collapsing to \((w,\alpha,t,U)\) would merge distinct physical
records.
## 3. The \(K=0\) component has a fixed-carry root-count bound

Use the integer normalization
\[
X=3ax+b,\qquad
27a^2P(x)=X^3+\kappa X+C_P,\qquad
\kappa=9ac-3b^2=9a^2K.
\]
Assume \(K=0\) over \(\mathbb Q\), so the normalized polynomial is
the pure cube \(F(X)=X^3\). Put \(C=27a^2t\ne0\). A fixed exact
carry is
\[
X_x^3-X_y^3-X_z^3+X_w^3=C. \tag{B03.17}
\]
The transformed root set has size \(n\), diameter \(O_P(M)\), and
each residue class modulo \(p\) contains at most
\[
B=1+O_P(M/p)
\]
actual transformed roots.

The moving exceptional equation reduces to
\[
3(\alpha^2+\alpha+1)W^2=0.
\]
It is the union of two components.

### 3.1 The component \(W=0\)

There are at most \(B\) actual anchors \(W\equiv0\pmod p\).
For fixed such \(W\) and fixed \(Z\), equation (B03.17) becomes
\[
X^3-Y^3=C+Z^3-W^3=:D.
\]
If \(D=0\), then \(X=Y\), excluded by the nonzero first chord.
If \(D\ne0\), write \(d=X-Y\). Then \(d\mid D\), and after
\(X=Y+d\) the remaining equation is quadratic in \(Y\). Hence
there are at most \(4\tau(|D|)\ll_{P,\varepsilon}M^\varepsilon\)
completions. Summing over \(O(B)\) anchors and \(n\) choices of \(Z\)
costs
\[
O_{P,\varepsilon}(nB M^\varepsilon).
\]

### 3.2 The component \(S(\alpha)=\alpha^2+\alpha+1=0\)

There are at most two such \(\alpha\)'s, and \(\alpha^3=1\),
\(\alpha\ne1\). The switched conic factors:
\[
\alpha\left(Y+\frac{\alpha r}{2}\right)^2
=\left(\frac r2+W\right)^2.
\]
Its two rational lines are exactly
\[
\boxed{X\equiv\alpha Z,\quad Y\equiv\alpha W\pmod p}
\]
and
\[
\boxed{X\equiv-\alpha W,\quad Y\equiv-\alpha Z\pmod p}.
\]

On the first line, fix \(W\) and the actual \(Y\). There are at most
\(B\) choices for \(Y\equiv\alpha W\pmod p\). Then
\[
X^3-Z^3=C+Y^3-W^3.
\]
A zero right side forces \(X=Z\), excluded; a nonzero right side
has at most \(4\tau(|D|)\) solutions by the same divisor argument.
The contribution is \(O_{P,\varepsilon}(nB M^\varepsilon)\).

On the second line, fix \(W\) and the actual \(X\), again at most
\(B\) choices. Then
\[
Y^3+Z^3=X^3+W^3-C.
\]
For nonzero right side, the factor \(Y+Z\) divides it and the
remaining equation is quadratic, giving at most \(4\tau(|D|)\)
solutions. If the right side is zero, then
\[
(Y+Z)(Y^2-YZ+Z^2)=0.
\]
The quadratic factor is positive definite over the integers and its
zero solution is excluded by \(y\ne z\). Thus \(Y=-Z\). The
congruence \(Y\equiv-\alpha Z\pmod p\) forces \(p\mid Z\), leaving
at most \(B\) choices for \(Z\). This contributes
\(O_{P,\varepsilon}(nB M^\varepsilon+nB^2)\).

Combining the two components,
\[
\boxed{
N_{K=0}(p,t)
\ll_{P,\varepsilon}
nB M^\varepsilon+nB^2.
}
\tag{B03.18}
\]
At the critical scale \(M/p=n^{o(1)}\), this is
\[
\boxed{N_{K=0}(p,t)\ll n^{1+o(1)}.}
\]
This closes the pure-cube \(K=0\) component for one fixed nonzero
exact carry. If \(K\ne0\) over \(\mathbb Q\), only finitely many
primes can make its numerator vanish modulo \(p\); those do not
affect the asymptotic \(p\to\infty\) branch.

## 4. A moving affine lane meets the \(K\ne0\) exceptional locus at most five times

This rules out a whole class of moving-anchor / moving-slope
counterexamples, not merely one fixed parameter line.

Take any affine line of four-root configurations over
\(\mathbb F_p\):
\[
x(s),y(s),z(s),w(s)\quad\text{all affine in }s.
\]
In depressed coordinates, put
\[
A(s)=x(s)-y(s),\quad
B(s)=z(s)-w(s),\quad
W(s)=w(s)+b/(3a).
\]
All three are affine polynomials, and on \(B(s)\ne0\) the slope is
\(\alpha(s)=A(s)/B(s)\).

For \(K\ne0\), the moving exceptional condition is
\[
3(\alpha^2+\alpha+1)W^2=K(\alpha^3-4).
\]
Clearing the denominator gives the polynomial
\[
\boxed{
G(s)=3\bigl(A(s)^2+A(s)B(s)+B(s)^2\bigr)W(s)^2B(s)
-K\bigl(A(s)^3-4B(s)^3\bigr).
}
\tag{B03.20}
\]
Its degree is at most five.

If the affine lane has more than five generic exceptional parameter
values, then \(G\) vanishes identically. The rational functions
\(\alpha(s)=A(s)/B(s)\) and \(W(s)\) then define a rational map
\[
\mathbb P^1\dashrightarrow
\mathcal E_K:\quad
3(\alpha^2+\alpha+1)W^2=K(\alpha^3-4).
\]
For \(p>5\) and \(K\ne0\pmod p\), the curve \(\mathcal E_K\) is the
smooth genus-two curve classified in checkpoint 01. A nonconstant
map from \(\mathbb P^1\) to a genus-two curve is impossible by
Riemann--Hurwitz. Hence both \(\alpha(s)\) and \(W(s)\) must be
constant.

Conversely, if both are constant and lie on \(\mathcal E_K\), the
fixed-\((W,\alpha)\) switched conic has zero discriminant and splits
into the two B03 ruling lines. If the original affine lane has more
than five actual exceptional records, its degree-two conic equation
also vanishes identically along the lane; hence that lane is one of
the two split components. Therefore:

**Affine-lane rigidity.** Any affine four-root lane with moving
anchor \(W\) or moving slope \(\alpha\) meets the generic \(K\ne0\)
moving-exceptional locus in at most five parameter values. The only
affine lanes that can be rich are the already-classified fixed-
\((W,\alpha)\) ruling lines.

The count is in the generic chart \(B(s)\ne0\),
\(\alpha(s)\ne0,1\). A pole or one of the excluded switch values is
handled separately. This result is independent of the exact-carry
equation, so it is a geometric obstruction before the integer lift
is imposed.

Regression: 1,000 random affine lanes for each of
\(p=101,103,107,109,127,151\), with nonzero \(K\), all had at most
five generic exceptional hits unless both \(W,\alpha\) were constant.
For each prime a constant ruling-parameter line on \(\mathcal E_K\)
was also checked and had all \(p\) parameter values. The exact
regression is in
\`auxiliary/B03/b03_fixed_anchor_lift_pair_checks.py\`.

**Scope:** this does not bound a union of many distinct fixed-
\((W,\alpha)\) ruling lines. It says that a single rich affine lane
cannot move its anchor or slope. The remaining K-nonzero problem is
to control how many such rulings one root set can support, including
non-affine cross-anchor reuse.

## 5. A quadratic-size aggregate family shows why exact \(t\) is essential

The \(K=0\) exceptional locus is not small when one sums over all
exact carries. This has a genuine root-supported construction.

Let \(q\ge2\) with
\[
p=q^2+q+1
\]
prime, and put
\[
B_0=\{1,\ldots,q-1\},\qquad
A=B_0\cup qB_0\cup(p-qB_0).
\]
The three role sets are pairwise disjoint. Thus
\[
n=|A|=3(q-1),\qquad M=p-q\asymp q^2\asymp n^2.
\]
Take \(P(X)=X^3\) and \(\alpha=q\pmod p\). Since
\(q^2+q+1=p\), we have \(\alpha^2+\alpha+1=0\).

For every distinct \(W,z\in B_0\), both records
\[
(qz,qW,z,W)
\quad\text{and}\quad
(p-qW,p-qz,z,W)
\]
are four-distinct actual roots in \(A\), lie on the two split
exceptional lines, and have nonzero exact carry divisible by \(p\).
For the first branch,
\[
t=(q^3-1)(z^3-W^3)
=(q-1)p(z^3-W^3)\ne0.
\]
For the second, divisibility by \(p\) follows from
\(q^3\equiv1\pmod p\); nonvanishing follows because
\(r\mapsto(p-qr)^3+r^3\) is strictly decreasing on
\(1\le r\le q-1\).

There are exactly
\[
2(q-1)(q-2)\sim\frac{2}{9}n^2
\]
such records across all carries. Thus no subquadratic estimate
can hold after summing over \(t\). The fixed-\(t\) divisor cut above
is essential, not a technical convenience.

Regression over
\[
q=14,15,17,20,24,27,33,38,41,50,54,57,59,62,66,69,71,75
\]
(all with \(q^2+q+1\) prime) passed. At \(q=75\):
\[
p=5701,\quad n=222,\quad M=5626,
\]
there are \(10,804\) records across \(10,704\) distinct exact carries,
with maximum fixed-carry multiplicity \(3\). The two per-anchor
divisor completions also pass in every tested case.

## 6. Regression and exponent ledger

New standard-library regression:
\`auxiliary/B03/b03_fixed_anchor_lift_pair_checks.py\`.

It checks:
- the fixed-anchor exact-lift-pair fibre on interval, geometric,
  quadratic-residue and random root sets for seven primes;
- the existing two-record \((p,t,w,\alpha)\) witness with both exact
  lift pairs retained;
- the \(W=0\pmod p\) pure-cube component with actual anchors \(p,2p\);
- both \(S(\alpha)=0\) split lines in the near-critical family above;
- the signed-divisor completion bounds on every tested
  anchor/endpoint slice.

The finite fixed-anchor lift-pair grid observed maximum label
multiplicity one (the theorem proves the absolute bound four).
The rooted-color checks observed at most sixteen records per
(label, physical-root) incidence; the separate cross-anchor witness
attains multiplicity two at root 40, with the same
\((k,m,U,V,t)=(1,3,0,-207,292698)\) label across anchors 40 and 61.
The \(K=0\) family reached \(0.2192\,n^2\) aggregate records at
\(q=75\), but only three records in its largest exact-carry fibre.
These tests validate the identities and constructions; the divisor
and fibre arguments above are the proofs.

## 7. Updated live frontier and next attack

**Closed in this checkpoint:** global recurrence of a fixed
\((w,k,m,U,V)\) label across windows; the entire \(K=0\) component
at one exact nonzero carry.

**Still open:** the unrestricted \(K\ne0\) moving-slope count.
The rooted exact-lift theorem gives a genuinely new arithmetic color
\((k,m,U,V)\) with constant local conflict parameter at most \(15\);
it does not yet show that the resulting rainbow cycle contradicts
the A01 signed phase or forces a common tracker.

Next:
1. Rerun A05's conflict/Janzer extraction with
   \((k,m,U,V)\) as an additional color of local parameter at most
   \(15\), retaining the exact transition sum \(\Sigma\) and the
   original \((p,t)\) cell. Do not substitute the anchor-containing
   label \((w,k,m,U,V)\), which is redundant on fully physical cycles.
2. On the resulting cycle, derive the cross-record compatibility of
   exact lift pairs across adjacent edges sharing a graph root.
   Test whether the cycle sum is a non-cocyclic observable or forces
   a common bounded-degree A03 pinned-resultant tracker.
3. On the \(K\ne0\) branch, either prove a charged two-anchor
   window/list estimate for the many distinct \((U,V)\) labels, or
   construct a superlinear root-supported fixed-\(t\) family.
4. Keep A08.17 and A08.20 as mandatory controls. Do not claim that
   a fixed direction or a fixed lift pair has a sublinear fibre;
   each can carry linear mass in its respective construction.

No scalar-eighth closure is claimed.
