# A07 — adaptive low-degree algebraic pair immunity on a bad fixed level

**Status: PROVED as a sharp corollary of the main-branch ordinary/square curve theorem.**

This note packages a useful quantifier for the generic fixed-level workstream.

Let
\[
f(u)=u^3+\kappa u
\]
be the depressed fixed cubic, and fix a nonzero scalar level \(\tau\). For every four-distinct record write its ordinary and square defects as
\[
(h,q)
\]
and its four-point resultant as \(R\). The exact level surface is
\[
\boxed{
12R=W_\tau(h,q)
:=h^4+4\kappa h^2+3q^2-4\tau h.
}
\tag{1}
\]

## 1. Any genuine bounded-degree partner variety is target-sized

Fix an arbitrary first record \(r\) on the level. After seeing \(r\), choose any nonzero real polynomial
\[
F_r(H,Q,\mathscr R)
\]
of bounded total degree. It may depend arbitrarily on the entire first record and on the exact common scalar level.

For partner records, substitute the exact surface equation:
\[
G_r(H,Q)
=
F_r\!\left(H,Q,\frac{W_\tau(H,Q)}{12}\right).
\tag{2}
\]

If
\[
G_r\not\equiv0,
\]
then \(G_r=0\) is a bounded-degree curve in the partner ordinary/square defect plane. The main-branch theorem ordinary-square-curve-cuts-at-fixed-cubic-level.md gives
\[
\boxed{
\#\{r':F_r(h',q',R')=0\}
\ll_{P,D,\eta}M^\eta n.
}
\tag{3}
\]

This remains uniform when the supplied coefficients are real: the occupied integer evaluations admit a polynomial-height rational relation by bounded minors, exactly as in the parent curve theorem.

The only way (3) does not apply is
\[
G_r\equiv0.
\tag{4}
\]
Then the proposed partner relation vanishes identically on the entire fixed-level resultant surface. It is not a genuine exceptional cut at all.

Thus there is a clean dichotomy:

\[
\boxed{
\text{bounded-degree algebraic pair condition}
=
\text{surface identity}
\quad\text{or}\quad
O(M^\eta n)\text{ partners per first record}.
}
\tag{5}
\]

## 2. Polynomially many adaptive exceptions are still avoidable on a bad level

Assume a hypothetical bad nonzero level contains
\[
m\ge n^{1+\delta}
\]
four-distinct records.

For every first record \(r\), supply an arbitrary menu
\[
F_{r,1},\ldots,F_{r,J}
\]
of bounded-degree partner relations, each non-identical after the substitution (2). By (3), the total number of ordered pairs caught by all menus is
\[
\ll M^\eta J n m.
\tag{6}
\]

Therefore for every fixed \(\xi>0\), if
\[
J\le n^{\delta-\xi},
\]
then after epsilon reassignment
\[
M^\eta Jnm=o(m^2).
\tag{7}
\]

Consequently the quadratically abundant A07 generic-pair reservoir may be chosen to avoid **all** these adaptive low-degree algebraic exceptions simultaneously.

This is much stronger than deleting a fixed global menu: the menu may be chosen independently after each first record is known.

## 3. Immediate examples

The dichotomy applies to any bounded-degree relation in any two of
\[
(H,Q,\mathscr R)
\]
and, more generally, to any three-label relation whose substitution into (1) is nonzero.

Examples include:

* \(Q=q_0\) and \(Q=-q_0\), which pointwise remove A03's \(X^2=X'^2\) branch after depression;
* \(H=h_0\), or any bounded-degree relation between \(H\) and \(Q\);
* any bounded-degree curve in \((H,\mathscr R)\) or \((Q,\mathscr R)\);
* any first-record-dependent tangent, secant, conic, quartic, determinant, or discriminant condition expressible as a bounded-degree polynomial in the partner \((H,Q,\mathscr R)\), unless it contains the whole exact surface.

So a successful closure of a genuinely bad fixed level cannot consist merely of predicting one, or even \(n^{\delta-\xi}\), bounded-degree exceptional varieties per record.

## 4. What survives

This immunity does **not** address relations involving the partner's individual roots in a way that is invisible in \((H,Q,R)\), nor relations whose degree grows with \(n\), nor global incidence statements involving many records simultaneously.

Those are precisely the plausible remaining mechanisms:

1. root-provenance / endpoint incidence;
2. high-occupancy diagonals in A03's nondegenerate pair code;
3. genuinely collective rectangle/cycle structure;
4. arithmetic conditions not cut out by a bounded-degree algebraic variety over the defect/resultant coordinates.

This is why the current A07 successor targets abundance and provenance rather than another isolated low-degree algebraic obstruction.
