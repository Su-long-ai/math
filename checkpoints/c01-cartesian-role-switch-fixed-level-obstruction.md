# C01 checkpoint 17 — direct Cartesian-wedge to one fixed-level role path is false

**Status: DISPROVED naive C04 Cartesian-to-A05 fixed-level gluing.**

C04 checkpoint 12 proposes the following high-value interface:

> start from a genuine same-\((p,t)\) Cartesian wedge
> \[
> s-r-u
> \]
> of three physical four-root records, keep the middle record \(r\) fixed,
> apply the B09/A01 role switch to the two atom edges, and try to obtain
> a bounded-multiplicity root-private short path inside one A05
> fixed-exact-level role graph.

The **direct** version of this statement is false.

Sharing the middle record gives a shared physical root after a role switch,
but it does not force the two role-switched records to have the same exact
scalar level.  Their exact levels are differences of signed chord scores.
For a generic three-record wedge the two finite level menus are disjoint.

An explicit critical-first-prime example is given below.

---

## 1. Exact chord-score bookkeeping

For a signed four-root record
\[
r=(x,y,z,w),
\qquad
P(x)-P(y)-P(z)+P(w)=t,
\tag{1}
\]
the positive slots are \(x,w\) and the negative slots are \(y,z\).

Let
\[
\mathcal S(r)
=
\{P(a)-P(b):
a\in\{x,w\},\ b\in\{y,z\}\}.
\tag{2}
\]

These are exactly the four positive-to-negative signed chord scores
available under the finite role/pairing choices of the four physical
roots.

Take two endpoint-disjoint same-\(t\) records \(r_0,r_1\).
Every B09/A01 role-switched four-root transition formed by taking one
signed chord from \(r_0\) and one signed chord from \(r_1\) has exact
level, up to orientation,
\[
\boxed{
\pm(\sigma_0-\sigma_1),
\qquad
\sigma_0\in\mathcal S(r_0),\
\sigma_1\in\mathcal S(r_1).
}
\tag{3}
\]

Thus define the complete direct role-switch level menu
\[
\mathcal D(r_0,r_1)
=
\{\pm(\sigma_0-\sigma_1):
\sigma_0\in\mathcal S(r_0),\
\sigma_1\in\mathcal S(r_1)\}.
\tag{4}
\]

If a wedge
\[
r_1-r_0-r_2
\]
is to map directly to two consecutive role-switched records in **one exact
level**, a necessary condition is
\[
\boxed{
\mathcal D(r_0,r_1)\cap
\mathcal D(r_0,r_2)\ne\varnothing.
}
\tag{5}
\]

The shared middle record alone gives no reason for (5).

---

## 2. Explicit pure-cubic counterexample

Take
\[
P(X)=X^3
\]
and
\[
\boxed{p=t=28729.}
\]
The number \(28729\) is prime.

Consider
\[
r_0=(13,5,7,30),
\]
\[
r_1=(21,2,17,29),
\]
\[
r_2=(25,12,14,26).
\tag{6}
\]

All twelve physical roots are distinct.

Direct calculation gives
\[
13^3-5^3-7^3+30^3=28729,
\]
\[
21^3-2^3-17^3+29^3=28729,
\]
\[
25^3-12^3-14^3+26^3=28729.
\tag{7}
\]

So all three records lie in the same genuine exact-\((p,t)\) cell, and
since \(t=p\) is prime the assigned first prime can be \(p\).

Their complete signed chord-score sets are
\[
\mathcal S(r_0)
=
\{1854,2072,26657,26875\},
\tag{8}
\]
\[
\mathcal S(r_1)
=
\{4348,9253,19476,24381\},
\tag{9}
\]
\[
\mathcal S(r_2)
=
\{12881,13897,14832,15848\}.
\tag{10}
\]

Therefore
\[
\begin{aligned}
\mathcal D(r_0,r_1)
=\{&
\pm2276,\pm2494,\pm7181,\pm7399,\\
&\pm17404,\pm17622,\pm22309,\pm22527
\},
\end{aligned}
\tag{11}
\]
while
\[
\begin{aligned}
\mathcal D(r_0,r_2)
=\{&
\pm10809,\pm11027,\pm11825,\pm12043,\\
&\pm12760,\pm12978,\pm13776,\pm13994
\}.
\end{aligned}
\tag{12}
\]

These sets are disjoint:
\[
\boxed{
\mathcal D(r_0,r_1)
\cap
\mathcal D(r_0,r_2)
=
\varnothing.
}
\tag{13}
\]

Hence no finite chord-role choice and no orientation reversal can turn the
two atom edges
\[
(r_0,r_1),\qquad(r_0,r_2)
\]
into two role-switched four-root records with a common exact level.

The obstruction is exact-integer, not merely modular.

---

## 3. Critical-scale embedding

The counterexample is not forced outside the first-prime sparse-root
scale.

Take
\[
n=169.
\]
Then
\[
n^2=28561,
\qquad
p=28729=(1+o(1))n^2
\]
at the relevant exponent level.

The three records use roots only in \([1,30]\).
They can be embedded in a \(169\)-element physical root set on which
\[
x\mapsto x^3\pmod p
\]
is injective.

For example, among \(1,\ldots,169\) the only cubic-residue collision is
the pair \(83,112\).  Delete \(112\) and insert \(170\).  Then
\[
A=
(\{1,\ldots,169\}\setminus\{112\})\cup\{170\}
\]
has
\[
|A|=169
\]
and \(169\) distinct cubic residues modulo \(28729\), while containing all
twelve roots in (6).

Thus the example is compatible with the standard first-prime
score-injectivity cleanup and with
\[
p=n^{2+o(1)}.
\]

It is a structural obstruction, not an artifact of a tiny or bad prime.

---

## 4. General algebraic reason

Write one same-\(t\) record as two signed chord scores
\[
a_i,\qquad a_i-t.
\]
Even if one restricts to the two native perfect matchings, the possible
crossed exact levels between \(r_0\) and \(r_i\) are already
\[
\pm\bigl(a_0-a_i+\varepsilon t\bigr),
\qquad
\varepsilon\in\{-1,0,1\}.
\tag{14}
\]

Allowing all positive-negative role pairings only enlarges this to the
finite menu (4).

For two outer records \(r_1,r_2\), equality of one switched level from
each atom edge is therefore an **extra exact affine relation among their
chord scores**.  It is not a consequence of

- common original exact level \(t\);
- common assigned first prime \(p\);
- endpoint-disjointness;
- a shared middle record;
- distinct C02 codes.

A generic choice avoids every one of these finitely many affine
relations, exactly as (6)--(13) demonstrate.

---

## 5. What the role switch still gives

The role switch remains useful geometrically.

For one atom edge, if the middle record contributes a chord
\[
(x,y)
\]
and an outer record contributes
\[
(u,v),
\]
the crossed four-root record
\[
(x,y,u,v)
\]
may be represented in the switched row pairing by the graph chord
\[
(x,u)
\]
with companion chord
\[
(y,v).
\]

For two atom edges sharing the same middle chord, these switched graph
chords share the physical root \(x\).  So the wedge **does** create a
short physical-root path after a finite role choice.

What fails is the stronger property that its two edges lie in one common
exact-level A05 cell.

Thus the missing datum is now sharply identified:

\[
\boxed{
\text{physical root gluing is free; exact-level gluing is not.}
}
\tag{15}
\]

---

## 6. Correct successor

Do not use C04 checkpoint 12 as if a same-\(t\) Cartesian wedge
automatically becomes a same-\(t'\) A05 physical path.

There are three legitimate repairs.

### A. Multi-level path invariant

Extend the B03/B04 short-path decoder/voltage to a path whose consecutive
role-switched edges have possibly different exact levels
\[
\tau_1,\tau_2,\ldots,
\]
while retaining those exact levels as edge labels.

This is the cleanest direct use of the row-normalized Cartesian wedge.

### B. Prove a switched-level collision theorem

Show that a supercritical fraction of the weighted wedges satisfies
\[
\mathcal D(r,s)\cap\mathcal D(r,u)\ne\varnothing
\]
for one prescribed role pair, and control the multiplicity of the chosen
common switched level.

This requires genuinely new arithmetic; it cannot be inferred from the
shared center.

### C. Use the existing A05 theta independently

Keep the C04 wedge as a broad-code weighted carrier, but do not identify
it directly with the A05 fixed-level theta.  Instead prove a separate
mass-preserving transport of the broad C02 code into the already-extracted
A05 theta.

The present checkpoint rules out only the **naive direct fixed-level
gluing**, not these repaired routes.

No global STATUS.md or HANDOFF.md edit is made.
