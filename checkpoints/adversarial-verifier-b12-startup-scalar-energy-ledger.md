# Adversarial verifier — the B12 two-label startup support is the original scalar-energy ledger unless the private restrictions are retained

**Audited main:** B12 full \((1,2,3)\)-moment transition word through main
\`beb18aadaaaa450a03eacb9d61588d914e8ff9ed\`.

**Status:** exact startup counting identity + projection-order no-go.  The first two full labels are a genuine improvement because they recover the ancestor hard scalar \(t\), but their unrestricted physical support is, up to the standard subpower fixed-label fibre, exactly the one-turn scalar-energy ledger
\[
\sum_d r(d)R_d^2.
\]
Therefore a proof which tries to bound the startup support using only represented edges/secants is circular.  The missing saving must already use the two-shore high-book masks, hollow corner, hard-\(U\) selection, or another multi-turn restriction.

---

## 1. Physical meaning of the first two full labels

Write the three consecutive complementary witness scores
\[
d_j=P(u_j)-P(v_j),
\qquad j=0,1,2.
\]

For the first two transition labels
\[
L_0=\Xi_1-\Xi_0,
\qquad
L_1=\Xi_2-\Xi_1,
\]
their cubic coordinates are
\[
[L_0]_3=d_1-d_0=-H_0,
\tag{1}
\]
\[
[L_1]_3=d_2-d_1=G_1.
\tag{2}
\]

Here
\[
H_0=X_1-X_0=P(a_1)-P(a_0),
\]
\[
G_1=Y_1-Y_0=P(b_1)-P(b_0).
\]

Thus the first two labels describe the genuine three-edge prefix
\[
X_0-Y_0-X_1-Y_1
\]
with represented marks
\[
d_0=t-X_0+Y_0,
\]
\[
d_1=t-X_1+Y_0,
\]
\[
d_2=t-X_1+Y_1.
\tag{3}
\]

B12 proves that one fixed pair \((L_0,L_1)\) has only \(M^{o(1)}\) actual
six-witness-root lifts, and then recovers
\[
X_0,X_1,Y_0,Y_1,d_0,d_1,d_2
\]
with only \(M^{o(1)}\) ambiguity.  Hence it recovers
\[
t=d_0+X_0-Y_0.
\tag{4}
\]

The projection order in (4) is real: \(t\) is available only **after**
\((L_0,L_1)\) have been selected.

---

## 2. Exact unrestricted startup count

Let
\[
r(v)
=
\#\{(x,y)\in A^2:P(x)-P(y)=v\},
\]
and
\[
R_\Delta
=
\sum_x r(x)r(x-\Delta).
\tag{5}
\]

Ignore endpoint conflicts, holes, hard-dyad membership and high-book masks.
Keep only the literal requirements that

- \(d_0,d_1,d_2\) have actual witness pairs;
- \(H_0=d_0-d_1\) has an actual ordered shore root pair;
- \(G_1=d_2-d_1\) has an actual ordered shore root pair.

Let \(\mathfrak S_{\rm start}\) be the number of such ordered physical
startup configurations, counting all actual root representations.

Fix the middle mark
\[
d=d_1.
\]

The number of left choices \((d_0,a_1,a_0)\) is
\[
\begin{aligned}
\sum_{d_0}
r(d_0)\,r(d_0-d)
&=
R_d.
\end{aligned}
\tag{6}
\]

The sign convention is harmless because \(r(-v)=r(v)\).

Similarly, the number of right choices \((d_2,b_1,b_0)\) is
\[
\sum_{d_2}
r(d_2)\,r(d_2-d)
=
R_d.
\tag{7}
\]

The middle witness pair has
\[
r(d)
\]
choices.  Therefore
\[
\boxed{
\mathfrak S_{\rm start}
=
\sum_d r(d)R_d^2.
}
\tag{8}
\]

This is an exact identity before privacy/hole restrictions.

---

## 3. It is the original scalar-energy scale

For every nonzero cubic difference,
\[
r(d)\le M^{o(1)}
\]
by the fixed nonzero binary cubic divisor theorem.

Hence
\[
\boxed{
\mathfrak S_{\rm start}
\le
M^{o(1)}
\sum_dR_d^2.
}
\tag{9}
\]

The right side is exactly the original unrestricted scalar eighth-energy
ledger, up to the standard subpower factor.

This is the same quantity already exposed by the one-turn triangle identity
in B5.  B12 has not made that energy disappear; it has identified the
precise two-label prefix at which it reappears.

So the implication
\[
\text{“count first two full labels by representedness alone”}
\]
returns the original theorem one is trying to prove.

---

## 4. Fixed-label rigidity makes support counting genuinely equivalent

The no-go is stronger than merely saying that physical tuples are numerous.

B12 proves that a fixed nonzero full transition label
\[
L=(A,B,D)
\]
has only \(M^{o(1)}\) adjacent four-root lifts.

For a fixed pair
\[
(L_0,L_1),
\]
the shared middle witness pair is then fixed up to \(M^{o(1)}\), and the two
shore secants in (1)--(2) have only \(M^{o(1)}\) actual root lifts once their
nonzero cubic differences are fixed.

Thus, on the endpoint-private branch,
\[
\boxed{
\#\{\text{physical startup configurations in a selected family}\}
\le
M^{o(1)}
\#\{\text{realized }(L_0,L_1)\text{ pairs}\}.
}
\tag{10}
\]

The reverse inequality is trivial because each realized label pair has at
least one physical lift.

Therefore startup-label support and physical startup count agree to
subpower precision on any retained private family.

One cannot hope that a huge physical startup family collapses many-to-one
onto a tiny \((L_0,L_1)\) support; B12's own fixed-label theorem rules out
that escape.

---

## 5. The exact restricted object that can still save a power

For the actual long-necklace residual, not every shore secant is allowed.

Both shores have high rooted-book product, every turn is hollow, and the
ancestor lies in the hard \(R_t\asymp U\) dyad.

Let
\[
\mathcal H_X(d_0,d)
\]
be the indicator/weight that the actual \(X\)-shore root pair representing
\[
H=d_0-d
\]
belongs to the retained high-book/private/hollow state, and define
\[
\mathcal H_Y(d_2,d)
\]
analogously.

The correct startup quantity is therefore a **restricted convolution**
\[
\boxed{
\mathfrak S_{\rm start}^{\rm priv}(U)
=
\sum_d r(d)\,
A_X(d)\,
A_Y(d),
}
\tag{11}
\]
where schematically
\[
A_X(d)
=
\sum_{d_0}
r(d_0)\,r(d_0-d)\,
\mathcal H_X(d_0,d),
\tag{12}
\]
\[
A_Y(d)
=
\sum_{d_2}
r(d_2)\,r(d_2-d)\,
\mathcal H_Y(d_2,d).
\tag{13}
\]

Dropping the masks gives
\[
A_X(d),A_Y(d)\le R_d
\]
and hence returns (8).

Thus the entire startup problem is now a concrete question:

> prove that the simultaneous two-shore high-book/hollow/hard-\(t\) masks
> remove a fixed power from the product of the two \(R_d\)-sized
> convolutions.

This is the same kind of genuinely restricted convolution demanded by B10,
now localized exactly at the first two full labels.

---

## 6. Dyadic graph ledger shows the familiar one-\(n\) deficit

The density-preserving cycle extraction at one hard level
\[
R_t\asymp U
\]
produces a simple/split graph with

- \(O(n)\) vertices;
- \(M^{-o(1)}U\) physical edges;
- average and maximum degree
  \[
  d\asymp U/n
  \]
  up to subpower constants.

Hence one level contains at most
\[
M^{o(1)}n d^3
\tag{14}
\]
oriented three-edge prefixes.

The number of levels in the dyad is at most
\[
{n^4\over U}
=
{n^3\over d}
\tag{15}
\]
from
\[
\sum_tR_t\le n^4.
\]

Thus the completely graph-theoretic startup support across the dyad is at
most
\[
\boxed{
M^{o(1)}n^4d^2.
}
\tag{16}
\]

After a three-edge prefix is fixed, a simple maximum-degree-\(O(d)\) graph
has at most
\[
M^{o(1)}d^{2\ell-4}
\]
ways to choose the remaining intermediate edges of a closed \(2\ell\)-walk;
the final closing edge is then only an existence test.

This yields the baseline
\[
M^{o(1)}n^4d^{2\ell-2}.
\tag{17}
\]

The desired necklace budget is
\[
M^{o(1)}n^3d^{2\ell-2}.
\tag{18}
\]

So after B12's correct projection order, the purely graph/startup ledger is
still short by **exactly one factor \(n\)**.

This matches the old compact-Sidon obstruction at \(d\asymp n\), where the
code count exceeds the target by one factor \(n\).

---

## 7. Strong corrected startup target

The vague instruction “control the support of the first two labels” can now
be replaced by a numerically exact target.

It is enough to prove, on the actual selected hard-dyad private carrier,
\[
\boxed{
\#\{(L_0,L_1)\text{ startup pairs}\}
\ll
M^{o(1)}n^3d^2.
}
\tag{19}
\]

Equivalently, by (10), prove the same scale for the physical restricted
startup configurations.

Then maximum-degree continuation from the recovered \(t\) gives
\[
M^{o(1)}
n^3d^2\,d^{2\ell-4}
=
M^{o(1)}
n^3d^{2\ell-2},
\]
which is exactly the target scale.

Equation (19) is one factor \(n\) stronger than the unconditional graph
ledger (16), and representedness alone cannot prove it because of (8)--(9).

---

## 8. Verifier verdict

**PROVED**
\[
\boxed{
\mathfrak S_{\rm start}
=
\sum_d r(d)R_d^2
}
\]
for unrestricted physical first-two-label startup configurations.

**PROVED**

On retained private families, B12 fixed-label rigidity makes startup label
support equivalent to physical startup count up to \(M^{o(1)}\).

**PROVED**

The regularized hard-graph baseline is
\[
M^{o(1)}n^4d^2,
\]
while the exact sufficient startup target is
\[
M^{o(1)}n^3d^2.
\]

**FALSE SHORTCUT**

Use only the facts that the first three graph edges and the two shore
secants are genuinely represented.  That collapses to the original scalar
energy.

**LIVE LONG-NECKLACE P0**

Obtain the missing factor \(n\) in (19) from the simultaneous two-shore
high rooted books, genuine hollow corner(s), or a two-turn characteristic-
zero relation.  After that factor is won, B12's recovery of \(t\) makes the
rest of the cycle a genuine degree-\(d\) continuation problem.

The unrestricted necklace budget remains OPEN.
