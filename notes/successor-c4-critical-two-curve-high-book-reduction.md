# Private C4 critical principal carrier: two sequential fixed-score curve cuts pay the generic high-book critical sector

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** **CORRECTED / NOT A TWO-CURVE CLOSURE.** The second cut using the characteristic-zero Jacobian carrier is lawful. The first proposed cut from the literal principal equation is only a congruence modulo the frozen native prime and cannot be fed into the characteristic-zero fixed-score curve theorem. Therefore the claimed product \(n^{-1/2}\times n^{-1/2}\) is withdrawn. This note is retained as an audit of the exact proof-order obstruction.

This note combines four already-proved facts:

1. on the top long/short hard sector, all but at most one retained rooted
   transition book on each shore have size
   \[
   B\ge n^{3/2-o(1)};
   \]
2. at one fixed nonzero physical shore score, every supplied bounded-degree
   curve in the genuine raw transition plane contains only
   \[
   M^{o(1)}n
   \]
   actual private transition blocks;
3. the two root-disjoint literal B09 principal equations are generically
   independent;
4. every oversized dependence failure lies on the fixed characteristic-zero
   Jacobian carrier
   \[
   \mathfrak J_{\rm hol}=0.
   \]

The point is that one should not try to make the principal equations reduce
the source-\(\mu\) or D-free label support.  Instead, use them **sequentially
as fixed-score curve cuts in two distinct high books**.

## 1. First high-book cut from one literal principal equation

Fix one root-disjoint B09 pairing
\[
T=(a,b),\qquad T'=(a',b')
\]
inside the physical hollow \(C_4\).

Expose all physical data of \(T\), the exact nonzero transition score
\[
D=d(b)-d(a),
\]
the hard scalar, role colours and every already-read physical anchor.

Keep the second transition \(T'\) unread.

After clearing the fixed clean-chart denominators, the principal condition
\[
H_1(T,T')=1
\tag{1}
\]
is a bounded-degree polynomial relation in the four roots of \(T'\).

Pass to the genuine full-moment raw coordinates of \(T'\):
\[
(A',B',D).
\]

For fixed nonzero \(D\), the standard four-root moment system has
bounded algebraic degree over \((A',B')\) away from the already-paid
degenerate charts.

Take the algebraic norm/resultant of the cleared numerator of (1) over this
finite moment cover.  This produces a bounded-degree polynomial
\[
\boxed{
F_{T}(A',B')
}
\tag{2}
\]
whose coefficients depend only on the already exposed physical prefix.

Every live physical principal completion satisfies
\[
F_T(A',B')=0.
\tag{3}
\]

There are two cases.

### Nonzero first norm polynomial

If
\[
F_T\not\equiv0,
\]
the fixed-score transition-curve theorem gives
\[
\boxed{
\#\{T'\text{ in the rooted book}:H_1(T,T')=1\}
\le
M^{o(1)}n.
}
\tag{4}
\]

If that unread book has size
\[
B'\ge n^{3/2-o(1)},
\]
the principal restriction saves
\[
\boxed{
\frac{M^{o(1)}n}{B'}
\le
n^{-1/2+o(1)}.
}
\tag{5}
\]

### Identically-zero first norm polynomial

If
\[
F_T\equiv0,
\tag{6}
\]
then one algebraic branch of the fixed-score transition cover is principal
for generic \((A',B')\).

The vanishing of all coefficients of \(F_T\) is a bounded-degree
characteristic-zero condition on the exposed reference transition \(T\) and
the physical prefix.

This is a stricter exact carrier.  It is **not** included in the generic
count below.

## 2. Move to the Jacobian-critical branch

Now suppose the first cut is nonzero and choose one surviving principal
completion \(T'\).

Restrict to the only branch not already handled by generic codimension two:
\[
\boxed{
\mathfrak J_{\rm hol}=0.
}
\tag{7}
\]

Choose a second physical transition book which is root-disjoint from the
first pairing and has size
\[
B''\ge n^{3/2-o(1)}.
\tag{8}
\]

Such a choice is available on the superwide/high-book top branch: all but at
most one physical turn on each relevant roster are above the
\(n^{3/2-o(1)}\) threshold, and the two crossed B09 pairings use root-disjoint
transition positions.

Expose all already selected data and all but the new transition \(S\) in
this second book.

## 3. Eliminate the critical Jacobian equation to one raw transition plane

The universal Jacobian numerator
\[
\mathfrak J_{\rm hol}
\]
is a fixed bounded-degree characteristic-zero polynomial in the physical
twelve-root variables after the standard B09 denominators are cleared.

For the unread transition \(S\), keep its exact nonzero physical score
\[
D_S
\]
fixed and use its raw coordinates
\[
(A_S,B_S,D_S).
\]

Take the algebraic norm/resultant of
\[
\mathfrak J_{\rm hol}
\]
over the finite fixed-\((A_S,B_S,D_S)\) four-root moment cover, with every
other physical root already exposed.

This gives a supplied bounded-degree polynomial
\[
\boxed{
G_{\rm crit}(A_S,B_S)
}
\tag{9}
\]
of polynomial height.

Every live physical completion on the critical branch satisfies
\[
G_{\rm crit}(A_S,B_S)=0.
\tag{10}
\]

Again there are two cases.

### Nonzero critical norm polynomial

If
\[
G_{\rm crit}\not\equiv0,
\]
the same fixed-score curve theorem gives
\[
\boxed{
\#\{S\text{ in the second high book}:
\mathfrak J_{\rm hol}=0\}
\le
M^{o(1)}n.
}
\tag{11}
\]

Relative to (8), this saves another
\[
\boxed{
n^{-1/2+o(1)}.
}
\tag{12}
\]

### Identically-zero critical norm polynomial

If
\[
G_{\rm crit}\equiv0,
\tag{13}
\]
then the Jacobian rank-drop carrier contains an entire generic
fixed-score raw transition component after the exposed prefix is fixed.

The vanishing of all coefficients of \(G_{\rm crit}\) is again a
bounded-degree characteristic-zero condition on the exposed prefix.

This is the exact residual carrier.

## 4. Sequential product gives the missing full power

On the branch where both norm polynomials are nonzero, the two selections are
made sequentially from two genuine high books.

The first principal equation costs at most
\[
M^{o(1)}n
\]
instead of \(B'\), and the critical equation costs at most
\[
M^{o(1)}n
\]
instead of \(B''\).

Therefore the relative factor is
\[
\boxed{
\frac{M^{o(1)}n}{B'}
\cdot
\frac{M^{o(1)}n}{B''}
\le
n^{-1+o(1)}.
}
\tag{14}
\]

This is exactly the one missing power in the top-dyad private-\(C_4\)
principal ledger.

No independence assumption between random labels is used: the second curve
is supplied only after the first physical transition has been chosen.

No modular congruence is promoted to characteristic zero: both curve
polynomials arise by algebraic elimination from already characteristic-zero
physical equations, with the principal equation reduced at the frozen native
prime only after the prefix is fixed.

## 5. Why the new double-principal fixture does not contradict this

The genuine fixture in
\`successor-c4-double-principal-label-projection-no-go.md\`
shows that on the generic double-principal tangent:

- source \(\mu\) remains rank two;
- target \(\mu\) remains rank two;
- connector corrections remain rank two;
- the D-free triple remains rank three.

The present argument never asks any of those label projections to lose
dimension.

It uses the actual principal hypersurface as a curve **after one transition
is fixed**, then uses the Jacobian-critical hypersurface as a second curve
after the first completion is exposed.

Thus it is compatible with the fixture.

## 6. Exact residual carrier

The only branch not paid by (14) is the union of two coefficient-vanishing
events:

1. \(F_T\equiv0\) for the first principal norm;
2. \(G_{\rm crit}\equiv0\) for the critical Jacobian norm.

Each event is defined by a fixed finite list of bounded-degree
characteristic-zero coefficient equations in an already exposed physical
prefix.

Therefore the entire remaining top principal branch is routed to
\[
\boxed{
\text{a stricter bounded-degree characteristic-zero prefix carrier.}
}
\tag{15}
\]

This is a substantially smaller target than the raw
\(\mathfrak J_{\rm hol}=0\) locus.

## 7. What remains to make this a full short-branch closure

Two bookkeeping items remain:

1. choose the two high books in the exact superwide \(C_4\) enumeration so
   that the outer choices match the existing target-scale ledger;
2. classify/pay the coefficient-identically-zero carrier (15), preferably by
   one of the existing D-free curved/Kummer, switched-level, or connector
   resultants.

The local exponent gain in the nonzero-norm sector is already the full
\(n^{-1+o(1)}\).

## 8. Guardrail

Do not replace the norm/resultant construction by the statement
“\(\mathfrak J_{\rm hol}=0\) is one equation, so it saves \(1/p\).”

The curve saving is legal only after:

- the exact physical transition score is fixed;
- all prefix data on which the curve coefficients depend are exposed;
- the unread four roots are retained through the finite full-moment cover;
- the resulting raw-plane polynomial is verified to be nonzero.

If it is identically zero, route to (15) rather than claiming a curve cut.


## 9. Correction: the first cut is modular, not an exact integer curve

The literal principal equation
\[
H_1=1
\]
is imposed only in \(\mathbf F_p\) at the native root-scale prime.

After elimination over the finite moment cover one obtains at best
\[
F_T(A',B')\equiv0\pmod p,
\]
not an exact characteristic-zero equality
\[
F_T(A',B')=0\quad\text{in }\mathbb Z.
\]

The fixed-score transition-curve theorem used in Sections 1 and 4 counts
actual integer transition blocks on a supplied **exact** bounded-degree raw
curve.  It does not turn one modular curve into \(O(n)\) integer lifts:
the raw moment coordinates may have many integer lifts of one residue.

Therefore equations (4)--(5) and the product saving (14) are not justified
by that theorem and are withdrawn.

The lawfully surviving part is Section 3:

- \(\mathfrak J_{\rm hol}=0\) is a genuine characteristic-zero polynomial
  carrier;
- after all prefix data and one exact nonzero transition score are fixed,
  elimination of \(\mathfrak J_{\rm hol}\) to that transition's exact raw
  plane gives either a nonzero exact curve, which the fixed-score curve theorem
  can pay, or an identically-zero stricter characteristic-zero carrier.

So one \(n^{-1/2+o(1)}\) high-book saving remains available from the
Jacobian-critical equation when its norm polynomial is nonzero.

The other half-power must come from a **lawful modular count on the
root-injective carrier** (for example the corrected two-reference B09
codegree/codimension-two theorem), not by pretending the principal
congruence is characteristic zero.
