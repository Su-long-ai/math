# A08: repeated first-prime color — exact local structure and a monochromatic countermodel

Status: **PROVED classification / obstruction.**

A08.7 shows that different prime colors are CRT-independent even on a
shared-root rectangle.  The first genuinely coupled case is repeated use of
the **same** first prime.

There is one unavoidable structure, but it is much weaker than the usual
pointwise degeneracy guesses:

1. a connected \(p\)-colored root-pair component synchronizes one same-sign
   pair-score potential modulo \(p\);
2. on a \(p\)-monochromatic rectangle the chord-score residues form an
   additive parallelogram;
3. after the main score-collision deletion, a fixed full mark \((p,r)\)
   forms a **matching** in the root-pair graph.

In particular a fully monochromatic generic rectangle may still have
\[
\mathcal D\ne0,\qquad
\Delta_\square R\ne0,\qquad
\xi\ne0.
\]
So repeated prime color does not force any of those known bad branches.

## 1. The exact \(p\)-colored component potential

For an outer pair
\[
U=(x,w)
\]
and inner pair
\[
V=(y,z),
\]
put
\[
\Sigma_P(U)=P(x)+P(w),\qquad
\Sigma_P(V)=P(y)+P(z).
\]

An edge \(e=(U,V)\) marked by prime \(p\) satisfies
\[
p\mid t_e
=
P(x)-P(y)-P(z)+P(w),
\]
hence exactly
\[
\boxed{
\Sigma_P(U)\equiv\Sigma_P(V)\pmod p.
} \tag{1}
\]

Therefore every connected component of the subgraph formed by \(p\)-marked
edges has one residue
\[
S\in\mathbf F_p
\]
such that
\[
\Sigma_P(W)\equiv S\pmod p
\]
for every pair vertex \(W\) in that component.

This is the first unavoidable cross-edge relation created by prime reuse.
It is only a one-coordinate potential synchronization.

## 2. The edge chord-score residue is a row-minus-column potential

For one \(p\)-marked edge define its chord-score residue
\[
r_e
\equiv
P(x)-P(y)
\equiv
P(z)-P(w)
\pmod p.
\tag{2}
\]

On a \(p\)-monochromatic rectangle
\[
(U_0,V_0),(U_0,V_1),(U_1,V_0),(U_1,V_1),
\]
write
\[
r_{ij}=r(U_i,V_j).
\]
Then directly from (2),
\[
r_{ij}=P(x_i)-P(y_j),
\]
so
\[
\boxed{
r_{00}-r_{01}-r_{10}+r_{11}=0\pmod p.
} \tag{3}
\]

Thus the first-prime score colors themselves obey a genuine rectangle
parallelogram law inside one prime.

They need not be equal.  In fact the explicit example below has four distinct
\(r_{ij}\).

## 3. A fixed full mark \((p,r)\) is a matching

The main first-prime cleanup retains a root set whose \(P\)-values are
pairwise distinct modulo \(p\).

Fix an outer pair
\[
U=(x,w)
\]
and a full mark \((p,r)\).  If an adjacent edge
\[
(U,V),\qquad V=(y,z),
\]
has that mark, then
\[
P(y)\equiv P(x)-r\pmod p,
\]
\[
P(z)\equiv P(w)+r\pmod p.
\]
Because retained \(P\)-values are injective, \(y\) and \(z\) are uniquely
determined if they exist.

Hence the \((p,r)\)-colored root-pair graph has outer degree at most one.
The symmetric argument gives inner degree at most one.  Therefore

\[
\boxed{
G_{p,r}\text{ is a matching.}
} \tag{4}
\]

Consequences:

- there is no two-edge common-neighbor path with the same full mark
  \((p,r)\);
- there is no \((p,r)\)-monochromatic root-pair rectangle;
- any rectangle argument must mix different score residues \(r\), even if
  the prime \(p\) is fixed.

This is a sharp structural obstruction to a naive monochromatic-\((p,r)\)
DRC or C4 strategy.

## 4. Explicit fully monochromatic generic rectangle

The matching statement does **not** prevent a rectangle whose four edges use
the same prime and four different score residues.

Take
\[
p=101
\]
and pair vertices
\[
U_0=(101,1),\qquad
U_1=(2,93),
\]
\[
V_0=(3,18),\qquad
V_1=(4,51).
\]
All eight integer roots are distinct.

Modulo \(101\), all four pair vertices have the same pure-cube pair-score
potential:
\[
x^3+w^3\equiv1\pmod{101}.
\]
Hence all four cross edges are \(101\)-marked.

The edge tuples in \(+--+\) order are
\[
(101,3,18,1),
\]
\[
(101,4,51,1),
\]
\[
(2,3,18,93),
\]
\[
(2,4,51,93).
\]

For these four edges, the generic residue invariants
\[
(h,q,R,\Delta,\mu,1+3\mu^2)
\]
are respectively
\[
(81,72,18,93,21,11),
\]
\[
(47,10,98,96,57,52),
\]
\[
(74,38,31,72,75,9),
\]
\[
(40,77,98,78,42,41)
\pmod{101}.
\]
Thus every edge satisfies the current generic first-prime conditions.

The four chord-score residues are
\[
(r_{ij})
=
\begin{pmatrix}
74&37\\
82&45
\end{pmatrix}.
\tag{5}
\]
They are all distinct, and
\[
74-37-82+45=0\pmod{101},
\]
exactly as predicted by (3).

## 5. The monochromatic rectangle is not in any known degenerate branch

Over the integers, the four edge labels are

\[
(h_{ij})=
\begin{pmatrix}
81&47\\
74&40
\end{pmatrix},
\]
\[
(q_{ij})=
\begin{pmatrix}
9869&7585\\
8320&6036
\end{pmatrix},
\]
and
\[
(t_{ij})=
\begin{pmatrix}
1024443&897587\\
798506&671650
\end{pmatrix}.
\]
All four scalar labels are divisible by \(101\), and the usual rectangle
mixed differences of \(t,h,q\) vanish.

A04's intrinsic rectangle determinant is
\[
\boxed{
\mathcal D=-16490\ne0.
} \tag{6}
\]

The mixed resultant is
\[
\boxed{
\Delta_\square R=-192620\ne0.
} \tag{7}
\]

For the outer pair-pair \((U_0,U_1)\), the fixed common-neighbor shift is
\[
(\Delta t,\Delta h,\Delta q)
=
(225937,\ 7,\ 1549).
\tag{8}
\]
As forced by same-prime reuse,
\[
101\mid\Delta t.
\]
But the pure-cube shifted-normal-form resonance parameter is
\[
\xi=3\Delta q=4647\equiv1\pmod{101},
\]
so
\[
\boxed{\xi\ne0.} \tag{9}
\]

The two common-neighbor resultant differences are
\[
168556,\qquad361176,
\]
and are unequal.

Thus even an all-four-edges same-prime rectangle can lie simultaneously in:

- the intrinsic nondegenerate branch;
- the nonzero mixed-resultant branch;
- the shifted-A03 nonresonant branch;
- a genuinely varying resultant-difference family.

## 6. What repeated prime color really forces

For a \(p\)-colored connected component, the unavoidable local information is
precisely the pair-potential synchronization (1).

On a monochromatic rectangle it also gives the additive chord-score relation
(3).

What it does **not** force pointwise:

- equal chord-score residues;
- determinant zero;
- mixed resultant zero;
- shifted resonance \(\xi=0\);
- constant resultant difference;
- a short local resultant menu.

The explicit \(p=101\) rectangle refutes all of these stronger guesses at
once.

## 7. Strongest surviving replacement

The full mark \((p,r)\) being a matching has an important strategic
consequence.

A04's huge root-pair rectangle reservoir cannot be found **inside one
\((p,r)\) row**.  A rectangle at fixed prime necessarily mixes score residues
\(r\).

Therefore any successful first-prime rectangle argument must exploit the
**signed distribution across many \(r\)-rows of the same prime**, while
retaining the additive potential relation (3).

This is exactly consistent with A01's warning: forgetting the common
pair-score residue too early and taking absolute values destroys the only
new color-specific structure.

The correct target is not a monochromatic-\(r\) C4.  It is a vector/signed
dispersion theorem across the \(r\)-matching rows inside a common
\(p\)-potential component.

## 8. Next A08 target

Quantify how many \(r\)-rows a dense \(p\)-colored component must occupy and
how their matching edges can form rectangles.

Immediate questions:

1. can a \(p\)-colored component with \(E\) generic edges concentrate on
   \(o(E^{1/2})\) score residues \(r\)?
2. what is the exact multiplicity of one \(r\) inside a fixed same-sign
   pair-score potential \(S\)?
3. does the rectangle relation (3), together with the matching property,
   force additive energy in the set of occupied \(r\)'s or instead force
   expansion?

Any false candidate should be attacked by exact finite-field enumeration
before being promoted to the main proof.
