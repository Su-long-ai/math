# Main integrator — lawful half-power × half-power closure on the regular-codegree C4 critical sector

**Status: PROVED reduction for the regular modular-codegree / nonzero exact-critical-curve sector.**  The first half-power is finite-field and uses the globally root-injective B09 principal graph; the second half-power is characteristic-zero and uses the exact Jacobian-critical fixed-score curve.  No modular congruence is promoted to an integer equation.  The unrestricted scalar eighth remains OPEN only on the intersection of the modular dimension-two rank-one escape with the exact Jacobian-critical/prefix carrier (plus already-separated denominator charts).

This repairs the invalid first cut in
\`successor-c4-critical-two-curve-high-book-reduction.md\`.

---

## 1. Top-dyad transition scale

Fix the original hard switch
\[
D=t_0
\]
on the top private-\(C_4\) dyad
\[
U\asymp n^2.
\]

Let
\[
\mathcal E_D
\]
be the retained physical fixed-\(D\) transition family.

The exact transition re-pairing / block-offset theorem gives
\[
\boxed{
N:=|\mathcal E_D|
=
M^{o(1)}R_D
=
M^{o(1)}U.
}
\tag{1}
\]

Thus on the top dyad
\[
\boxed{
N=n^{2+o(1)}.
}
\tag{2}
\]

The bank-first theorem places this same family on a globally \(p\)-root-injective native prime
\[
p\asymp n,\qquad p\mid D.
\]

---

## 2. First half-power: the lawful modular principal-graph cut

Let
\[
G_{p,\rm prin}
\]
be the literal B09 principal graph on \(\mathcal E_D\):
\[
E\sim F
\iff
\mathcal H_{\rm B09}(E,F)=1\pmod p.
\]

On the **regular-codegree sector**, every pair of reference transitions has common-principal degree
\[
O_P(n)
\]
by the corrected root-injective two-reference theorem.

Therefore Kővári–Sós–Turán/wedge counting gives
\[
\boxed{
e(G_{p,\rm prin})
\ll_P
N^{3/2}n^{1/2}+N.
}
\tag{3}
\]

Using (2),
\[
e(G_{p,\rm prin})
\ll
n^{7/2+o(1)}.
\tag{4}
\]

The unrestricted ordered transition-pair choice has scale
\[
N^2=n^{4+o(1)}.
\]

Hence the literal modular principal selector supplies the **lawful**
\[
\boxed{
n^{-1/2+o(1)}
}
\tag{5}
\]
saving on this sector.

No exactification of
\[
\mathcal H_{\rm B09}=1\pmod p
\]
is used.

---

## 3. Root-disjoint second pairing and its high books

Fix one principal edge
\[
(E_{02},E_{13})
\]
from the first root-disjoint pairing.

All four matching-0 source roots are now exposed.

On the surviving superwide/high-book branch, the second root-disjoint pairing
\[
(E_{03},E_{12})
\]
comes from two genuine rooted private transition books.

The existing six-book theorem gives, after the paid low-book alternatives, that both relevant books may be taken with
\[
\boxed{
B_{03},B_{12}
\ge
n^{3/2-o(1)}
}
\tag{6}
\]
at the top dyad, apart from the already-paid exceptional smallest-turn option.

Choose one of the two second-pair transitions, say \(E_{03}\), freely from its retained high book and keep \(E_{12}\) unread.

All physical prefix data on which the universal critical polynomial depends are now fixed.

---

## 4. Second half-power: exact Jacobian-critical curve

The only simultaneous-principal branch not already paid by generic codimension two lies on the characteristic-zero Jacobian carrier
\[
\boxed{
\mathfrak J_{\rm hol}=0.
}
\tag{7}
\]

Fix the exact nonzero physical score of the unread transition \(E_{12}\), and use its genuine raw transition coordinates
\[
(A,B,D).
\]

Eliminate the finite four-root moment cover from the exact equation (7).

This gives a bounded-degree **integer** polynomial
\[
\boxed{
G_{\rm crit}(A,B)
}
\tag{8}
\]
whose coefficients are fixed by the already-exposed physical prefix.

Every critical completion satisfies
\[
G_{\rm crit}(A,B)=0
\]
over the integers.

### Nonzero norm polynomial

If
\[
G_{\rm crit}\not\equiv0,
\]
the fixed-score exact transition-curve theorem gives
\[
\boxed{
\#\{E_{12}\text{ in the rooted book}:
\mathfrak J_{\rm hol}=0\}
\le
M^{o(1)}n.
}
\tag{9}
\]

Compared with (6),
\[
\frac{M^{o(1)}n}{B_{12}}
\le
\boxed{
n^{-1/2+o(1)}.
}
\tag{10}
\]

This is the second lawful half-power.

### Identically-zero norm polynomial

If
\[
G_{\rm crit}\equiv0,
\tag{11}
\]
the exposed prefix lies on the stricter characteristic-zero coefficient carrier obtained by vanishing all coefficients of (8).

No saving is claimed there.

---

## 5. Product ledger on the regular sector

On the branch satisfying simultaneously

1. regular two-reference modular codegree for the first principal graph;
2. nonzero exact critical norm polynomial for the unread second-pair transition,

the two savings are taken at different, legally ordered stages:

- (5) counts the first root-disjoint principal transition pair globally in the finite-field root-injective graph;
- (10) counts one unread transition in the second root-disjoint pairing after the first pair and the other second-pair transition are physically exposed.

Therefore they multiply:
\[
\boxed{
n^{-1/2+o(1)}
\cdot
n^{-1/2+o(1)}
=
n^{-1+o(1)}.
}
\tag{12}
\]

This is exactly the missing top-dyad power in the short private-\(C_4\) principal ledger.

The second cut does not reuse the finite-field codegree argument and the first cut does not invoke the characteristic-zero curve theorem.

---

## 6. Exact remaining short-C4 fork

The regular/noncritical sector is therefore target-safe.

Any surviving top-dyad double-principal critical population must lie in the union of:

### A. Modular codegree escape

For some pair of principal reference transitions, the common-neighbour variety contains a live dimension-two component
\[
\Sigma_p
\]
with the rank-one B09 normal form
\[
U(a)V(b)=\kappa
\pmod p.
\tag{13}
\]

### B. Exact critical norm degeneracy

After the first principal edge and one second-pair transition are exposed,
\[
G_{\rm crit}\equiv0.
\tag{14}
\]

This is a fixed finite list of characteristic-zero coefficient equations in the exposed prefix.

Hence the genuinely live short residual is sharpened to
\[
\boxed{
\text{dimension-two modular rank-one B09 escape}
\quad\cap/\cup\quad
\text{stricter exact Jacobian-prefix carrier},
}
\tag{15}
\]
with the generic complement already paid.

The most difficult branch is their intersection.

---

## 7. Why the two-reference theorem is used globally, not as a fake local curve

The first \(n^{-1/2}\) does **not** say that one principal congruence cuts one high book from \(n^{3/2}\) states down to \(n\).

That statement is false/unsupported.

Instead, (3) controls the total number of principal edges among the
\[
N=n^{2+o(1)}
\]
fixed-\(D\) transition vertices.

This is exactly where the root-injective two-reference codegree theorem is strong enough:
\[
N^{3/2}n^{1/2}/N^2
=
n^{-1/2+o(1)}.
\]

The high-book \(n^{-1/2}\) is used only for the separate exact Jacobian curve.

---

## 8. Successor on the true residual

Do not revisit generic principal incidence.

Work only on:

1. the modular rank-one component (13), while retaining the exact repaired source score
   \[
   q(E)=-\beta(E)
   \]
   and A1's native repair reciprocity; or
2. the coefficient-identically-zero exact carrier (14).

A high-value bridge would show that a power-rich family satisfying both forces

- a second native divisor / exact selector;
- a fixed-score finite continuation on the repaired rows;
- or a new characteristic-zero coupling between the rank-one \(U,V\) functions and the repaired block-offset coordinate.

**Main scalar eighth remains OPEN.**
