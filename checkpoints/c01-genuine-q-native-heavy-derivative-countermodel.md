# C01 checkpoint — genuine q-native cubic countermodel to any one-prime derivative-incidence closure

**Status: PROVED route-termination theorem for purely q-native incidence.  The genuine cubic one-port map itself admits linear-size clean fixed-derivative fibres once the literal p-row / nonzero-integer-h / CRT-lift constraints are forgotten.  Therefore the current heavy \((e,U,b)\) fibre cannot be bounded by a theorem using only the mod-q derivative equations, q-column injectivity, and root privacy.  Scalar eighth remains OPEN at the two-prime characteristic-zero coupling.**

The current terminal arithmetic object is

\[
\#\{R\in\mathcal B:
R+U\in\mathcal B,\ 
F_e(R+U)F_e(R)^{-1}=b\}
=
K^{1-o(1)},
\]

where

\[
F_e=(\zeta_e,\nu_e)
\in
G_q=\mathbf F_q\times\mathbf F_q^\times.
\]

A tempting successor is to prove a direct finite-field incidence bound for
the fixed derivative fibre.

This checkpoint shows that such a theorem is false unless it uses the
**integer/two-prime provenance** of the synchronized strip.

Take the pure cubic

\[
P(X)=X^3
\]

over any sufficiently large prime

\[
q\equiv11\pmod{12}.
\]

Then the cube map is a permutation of \(\mathbf F_q\).

Fix one live source chord \(e\) for the genuine one-port B04/B09 map
\(F_e(d)\).  There exist

- one nonidentity group element
  \[
  b\in G_q;
  \]
- one nonzero q-score translation
  \[
  U\in\mathbf F_q^\times;
  \]
- and a family of
  \[
  \boxed{\gg q}
  \]
  pairs of q-native level-zero four-root records
  \[
  (R_i,R_i')
  \]
such that

1. all \(8\) roots in different selected pairs are globally disjoint over
   \(\mathbf F_q\);
2. the base q-score columns \(C_i\) are distinct;
3. \(R_i\) has upper/lower pair score \(C_i\);
4. \(R_i'\) has upper/lower pair score \(C_i+U\);
5. the selected target chord of \(R_i\) is \(d_i\), that of \(R_i'\) is
   \(d_i'\);
6. the **actual cubic physical labels** satisfy
   \[
   \boxed{
   F_e(d_i')F_e(d_i)^{-1}=b
   }
   \]
   for every \(i\).

Thus the one-prime analogue of the heavy derivative fibre has size
\(\asymp q\), the maximum root-private scale.

The construction is not an abstract assignment of labels: \(F_e\) is the
real cubic voltage/quotient-phase map.

What is deliberately absent is exactly the synchronized strip's extra
arithmetic:

- one fixed second-prime p-row;
- one common **literal nonzero integer** level h with \(q\mid h\);
- one canonical integer CRT-lift sequence.

Hence those are indispensable inputs to any closing theorem.

---

## 1. Positive-density image of the genuine one-port map

Let \(\mathcal D_q\) be the live target-chord domain for one fixed live
source chord \(e\), after deleting

- repeated endpoints;
- voltage denominator zero;
- zero/constant phase charts;
- the fixed finite exceptional boundary menu.

Then

\[
|\mathcal D_q|=q^2-O(q).
\]

The integrated all-boundary one-port theorem gives a uniform absolute fibre
bound:

\[
\boxed{
\#\{d\in\mathcal D_q:F_e(d)=g\}\le D_0
}
\tag{1}
\]

for one absolute constant \(D_0\) (the current crude theorem gives
\(D_0\le32\)).

Therefore the image

\[
L=F_e(\mathcal D_q)\subset G_q
\]

satisfies

\[
\boxed{
|L|\ge D_0^{-1}(q^2-O(q))
\gg q^2.
}
\tag{2}
\]

Since

\[
|G_q|=q(q-1)\asymp q^2,
\]

the physical label image has positive density in the whole one-port label
group.

---

## 2. A nontrivial physical group shift has quadratic overlap

For \(a\in G_q\) put

\[
I(a)=|L\cap aL|.
\]

Group averaging gives

\[
\sum_{a\in G_q}I(a)=|L|^2.
\tag{3}
\]

The identity shift contributes only

\[
I(1)=|L|=O(q^2).
\]

By (2), the total in (3) is \(\gg q^4\).  Hence, for sufficiently large q,
some

\[
\boxed{b\ne1}
\]

satisfies

\[
\boxed{
I(b)\gg q^2.
}
\tag{4}
\]

For each label in \(L\cap bL\), choose one pair of live target chords

\[
(d,d')
\]

with

\[
F_e(d')=bF_e(d).
\tag{5}
\]

Because each chord has one label, the chosen left chords are distinct and
the chosen right chords are distinct.

Thus (4) supplies \(\gg q^2\) genuine physical one-port correspondence
pairs with the same nontrivial derivative value \(b\).

---

## 3. Extract linearly many chord-pairs with disjoint endpoint roots

Each pair \((d,d')\) uses at most four field roots.

Fix one field root \(x\).

There are only \(O(q)\) target chords containing \(x\), since the other
endpoint is free.

For each such chord \(d\), equation (5) prescribes the target label
\(bF_e(d)\), and the fibre bound (1) gives only \(O(1)\) possible \(d'\).

The same bound holds when \(x\) occurs in \(d'\).

Hence one field root belongs to at most

\[
O(q)
\]

of the correspondence pairs from (4).

A greedy matching in this four-uniform endpoint hypergraph therefore
extracts

\[
\boxed{
\mathcal M=\{(d_i,d_i')\}_{i=1}^{cq}
}
\tag{6}
\]

for one fixed \(c>0\), with all four chord endpoints pairwise disjoint across
different \(i\).

---

## 4. Pure cubic lets every live chord sit in any q-score column

Write

\[
d_i=(x_i,y_i).
\]

For an arbitrary q-score

\[
C\in\mathbf F_q,
\]

a q-native level-zero record using \(d_i\) as its selected cross chord has
upper pair

\[
(x_i,w_i)
\]

and lower pair

\[
(y_i,z_i)
\]

with

\[
x_i^3+w_i^3=C,
\qquad
y_i^3+z_i^3=C.
\tag{7}
\]

Because \(q\equiv2\pmod3\), the cube map is bijective.  Therefore (7)
determines unique companions

\[
w_i=\sqrt[3]{C-x_i^3},
\qquad
z_i=\sqrt[3]{C-y_i^3}.
\tag{8}
\]

So, apart from finitely many collision values of \(C\), **every** live chord
can be embedded in a genuine four-root level-zero record at **every**
q-score column.

The same applies to

\[
d_i'=(x_i',y_i')
\]

at score

\[
C+U.
\]

---

## 5. Choose one nonzero score translation U uniformly

For one chord-pair \((d_i,d_i')\), the only way a companion root from the
first record can coincide identically in \(C\) with a companion root from
the second record is for \(U\) to equal one of the finitely many cubic-score
differences

\[
x_i'^3-x_i^3,\quad
x_i'^3-y_i^3,\quad
y_i'^3-x_i^3,\quad
y_i'^3-y_i^3.
\tag{9}
\]

There are \(O(1)\) bad values of \(U\) per chord-pair.

Average (9) over all \(U\in\mathbf F_q^\times\).
Some nonzero

\[
\boxed{U}
\tag{10}
\]

is bad for only \(O(1)\) pairs in \(\mathcal M\).

Delete those pairs.

We retain

\[
\gg q
\]

root-disjoint chord correspondences for which there is no
C-independent cross-record companion collision.

---

## 6. Greedily choose distinct score columns and all companion roots

We now choose distinct q-scores

\[
C_1,C_2,\dots
\]

and form records

\[
R_i=R(d_i,C_i),
\qquad
R_i'=R(d_i',C_i+U).
\]

Suppose \(t\) record-pairs have already been selected.

There are only \(O(t)\) used field roots.

For a new chord-pair:

- asking one of its four new companion roots to equal one prescribed used
  root fixes at most one value of \(C\), by the cube bijection;
- asking a new companion to equal one of its own fixed chord endpoints also
  excludes only \(O(1)\) values of \(C\);
- the C-independent cross-companion collisions were already removed in
  Section 5;
- requiring \(C\) to be different from the previous base columns excludes
  only \(t\) more values.

Thus at stage \(t\) only

\[
O(t)
\]

values of \(C\) are forbidden.

There is one additional issue: a chord endpoint of a future pair may equal a
companion root already chosen earlier.  But the chord matching (6) makes
each field root occur in at most one future chord-pair.  Hence every used
companion root can invalidate at most one remaining pair.  Each selected
record-pair therefore discards only \(O(1)\) future chord-pairs for this
reason.

Taking the initial constant \(c\) in (6) small enough, the greedy process
continues for

\[
\boxed{c_1q}
\tag{11}
\]

steps with one fixed \(c_1>0\).

At the end:

- all q-score columns \(C_i\) are distinct;
- all roots of all records \(R_i,R_i'\) are globally disjoint;
- every record has q-native level zero;
- every pair has the same q-score translation \(U\);
- every selected chord-pair has the same physical derivative \(b\).

This proves the claimed linear-size q-native heavy derivative fibre.

---

## 7. Why this is a genuine obstruction to direct F_q incidence

The construction uses all of the following:

- the actual cubic \(P=X^3\);
- the actual B04/B09 one-port map \(F_e=(\zeta,\nu)\);
- nontrivial fixed physical derivative \(b\);
- fixed nonzero score translation \(U\);
- distinct q-score columns;
- global root privacy.

So none of those hypotheses can by itself imply a sublinear
\[
O(q^{1-c})
\]
fixed-derivative fibre.

The construction violates exactly the arithmetic which is invisible in one
q-field:

1. its level is only
   \[
   h\equiv0\pmod q,
   \]
   not one common nonzero literal integer h;
2. it does not put all records in one fixed second-prime p-row pair;
3. it has no single canonical integer CRT lift sequence tying the chosen
   columns together.

Therefore any valid closing theorem must visibly use at least one of these
integer/two-prime constraints.

---

## 8. Relation to the divisor chart

This countermodel also explains the preceding modulus audit.

The four-/eight-divisor normal forms remember exact integer divisibility,
whereas the q-native derivative equation remembers only the field label.

A pure q-field incidence theorem sees examples like Sections 1--6 and cannot
distinguish them from a synchronized integer strip.

So the divisor provenance is not decorative: it is exactly the information
which must be coupled back into the field equation.

But, as already audited, that coupling cannot be done by saying
"the mod-q numerator factor forces a common private integer prime."

The remaining theorem has to be genuinely mixed:

\[
\boxed{
\text{mod-q physical derivative relation}
+
\text{literal p/q CRT score-lift structure}.
}
\]

---

## 9. Updated P0

The following routes are now separately ruled out:

- pure CRT/BSG/matching combinatorics without the cubic map — formal
  Latin-Sidon countermodel;
- pure mod-q cubic derivative incidence without literal CRT arithmetic —
  this genuine q-native cubic countermodel;
- direct outside-mask gcd contradiction from a mod-q derivative equation —
  modulus-scope audit.

Therefore the live theorem must couple the two structures before projection.

The narrow target is:

> on one fixed nonzero literal-h, fixed-p-row synchronized strip, prove that
> the q-native one-port map cannot realize a linear fixed-\((U,b)\)
> correspondence while respecting the common integer CRT lift sequence,
> unless the records lie on one bounded-degree characteristic-zero carrier.

No global STATUS.md / HANDOFF.md edit is made.
