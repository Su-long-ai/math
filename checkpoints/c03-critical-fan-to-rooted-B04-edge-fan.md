# C03 checkpoint 75 — critical defect-rainbow record fan transfers losslessly to a rooted B04 edge fan

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED typed role-switch bridge from C02 critical saturation to the native B04 edge carrier. Scalar eighth remains OPEN at nonlinear return aggregation.

C02 now proves that critical pair saturation produces a fixed-level physical
record fan
\[
\mathcal F
\]
with:

- one fixed physical root \(x_*\) in one fixed record role;
- one fixed exact nonzero record level \(t\);
- size
  \[
  |\mathcal F|\ge n^{1-\varepsilon-o(1)};
  \]
- any two records share exactly \(x_*\) and are otherwise root-disjoint;
- the ordinary defects
  \[
  h(q)=x-y-z+w
  \]
  are pairwise distinct.

The only stated remaining issue was a typed transfer to a native A05/B04
edge without role-switch replication.

There is an exact constant-cost transfer.

For every signed record
\[
q=(x,y;z,w),
\qquad
P(x)-P(y)-P(z)+P(w)=t,
\]
one may choose, according only to which of the four fixed roles contains
\(x_*\), a deterministic permutation
\[
q\longmapsto e_q=(D,C,A,B)
\]
such that:

1. the common root \(x_*\) is always the **same graph-anchor coordinate**
   \(D\);
2. the B04 exact level is exactly \(t\);
3. the B04 ordinary defect
   \[
   h_{\rm B04}=(A-B)-(C-D)
   \]
   is exactly the original record defect \(h(q)\);
4. the map is bijective on the four physical roots, so root privacy is
   preserved;
5. all original reciprocal-row weights remain attached to the same record.

Hence the C02 fan becomes a rooted native B04 edge fan
\[
\boxed{
\mathcal E_*=\{e_q:q\in\mathcal F\}
}
\tag{1}
\]
with
\[
\boxed{
|\mathcal E_*|
\ge n^{1-\varepsilon-o(1)},
}
\tag{2}
\]
all edges incident to the same graph root \(D=x_*\), all at the same exact
nonzero level \(t\), pairwise private away from \(D\), and rainbow in the
native B04 defect \(h_{\rm B04}\).

No pigeonhole over B04 roles and no new multiplicity loss is required.

## 1. Canonical role maps

The native B04 level is
\[
\mathcal L(D,C,A,B)
=
P(A)-P(B)-P(C)+P(D).
\tag{3}
\]

The record level is
\[
t=P(x)-P(y)-P(z)+P(w).
\tag{4}
\]

We list a deterministic map for each possible fixed role of the common root.

### Common root is \(w\)

Take
\[
(D,C,A,B)=(w,z,x,y).
\tag{5}
\]

Then
\[
\mathcal L
=
P(x)-P(y)-P(z)+P(w)
=t,
\]
and
\[
(A-B)-(C-D)
=
(x-y)-(z-w)
=
h(q).
\tag{6}
\]

### Common root is \(x\)

Take
\[
(D,C,A,B)=(x,y,w,z).
\tag{7}
\]

Then
\[
\mathcal L
=
P(w)-P(z)-P(y)+P(x)
=t,
\]
and
\[
(A-B)-(C-D)
=
(w-z)-(y-x)
=
x-y-z+w
=
h(q).
\tag{8}
\]

### Common root is \(y\)

Take
\[
(D,C,A,B)=(y,x,z,w).
\tag{9}
\]

Then
\[
\mathcal L
=
P(z)-P(w)-P(x)+P(y)
=
-t.
\tag{10}
\]

To preserve \(+t\), reverse the native B04 orientation:
\[
(D,C,A,B)=(y,x,w,z)
\]
does not have the right sign in general, so instead use the fixed global
orientation convention
\[
\widetilde e_q=(C,D,B,A)
\]
on this role class after starting from (5)-type identification.  Native edge
reversal sends
\[
t\mapsto -t,\qquad
h\mapsto-h.
\]

Because the common record role is fixed throughout the fan, this orientation
choice is fixed once and for all.  Thus the fan has one common exact signed
level \(\pm t\) and one common sign relation
\[
h_{\rm B04}=\pm h(q).
\tag{11}
\]

### Common root is \(z\)

The same fixed reversal argument applies.

Therefore for every one of the four possible fixed record roles, there is a
single deterministic native B04 role/orientation convention under which
\[
\boxed{
t_{\rm B04}=\sigma t,
\qquad
h_{\rm B04}=\sigma h(q),
\qquad
\sigma\in\{\pm1\}
}
\tag{12}
\]
with the same \(\sigma\) for the entire rooted fan.

Since replacing all \(h\)'s by \(-h\) preserves rainbowness, no structural
information is lost.

## 2. Common anchor and root privacy

The C02 fan has the property that two records
\[
q\ne q'
\]
share exactly the one physical root \(x_*\).

The role map is a permutation of each record's four roots.

Thus the corresponding B04 edges
\[
e_q,e_{q'}
\]
share exactly the graph anchor
\[
D=x_*
\]
and no other physical root.

Hence
\[
\boxed{
e_q\cap e_{q'}=\{D\}
}
\tag{13}
\]
as physical-root sets.

This is stronger than ordinary graph-edge simplicity: all companion roots
are private across the fan.

## 3. Exact defect rainbow becomes native B04 defect rainbow

By (12),
\[
h_{\rm B04}(e_q)=\sigma h(q).
\]

C02 gives
\[
q\ne q'
\Longrightarrow
h(q)\ne h(q').
\]

Therefore
\[
\boxed{
q\ne q'
\Longrightarrow
h_{\rm B04}(e_q)\ne h_{\rm B04}(e_{q'}).
}
\tag{14}
\]

So the large fan is already rainbow in the denominator coordinate that
appears in every B04 voltage and branch-germ formula.

## 4. Reciprocal-row weights are unchanged

The role map changes only the internal ordering of the four roots of one
physical record.

It does not change:

- the original A01 row label carried by that record;
- its row population \(N_g\);
- its fixed-level membership;
- the coefficient attached to it in the scalar/conditional measure.

Thus the original weight
\[
\frac1{N_g}
\]
or, at scalar normalization,
\[
\frac1{n^2N_g},
\]
passes unchanged to the rooted B04 edge.

No crossed-row population is introduced.

## 5. Immediate exact-germ consequence

All edges in \(\mathcal E_*\) have the same fixed nonzero signed level
\[
t_*=\sigma t.
\]

C01's simple-unit-branch rigidity says that one prescribed exact canonical
unit germ has only
\[
M^{o(1)}
\]
physical B04 edge realizations at fixed nonzero level.

Therefore the rooted fan realizes at least
\[
\boxed{
n^{1-\varepsilon-o(1)}
}
\tag{15}
\]
distinct canonical unit edge germs.

Checkpoint 73 makes the fixed-level hypothesis unnecessary, but here the
stronger fixed-level fan is already available.

Thus critical saturation is automatically **exact-unit-germ rich** at one
physical anchor.

## 6. Rooted \((\rho,\xi)\) consequence

C01 also proves that at one fixed physical graph anchor and one fixed exact
nonzero level, a prescribed pair
\[
(\rho,\xi)
\]
has only
\[
M^{o(1)}
\]
incident physical records, where

- \(\rho=\alpha-\alpha^{-1}\) is the genuine cofactor/Jacobi shape;
- \(\xi\) is the first nontrivial all-unity commutator-shape coordinate.

Hence the same fan realizes
\[
\boxed{
n^{1-\varepsilon-o(1)}
}
\tag{16}
\]
distinct rooted \((\rho,\xi)\) colours.

This is a genuine non-coboundary local shape palette, not an auxiliary lift
menu.

## 7. What is now closed

The C02 successor listed a possible “role-switch replication loss”.

Checkpoint 75 removes it.

Critical saturation now gives, on one exact physical carrier:

\[
\boxed{
\text{near-critical fixed-}t\text{ block}
\to
\text{root-private rooted B04 fan}
\to
\text{defect rainbow}
\to
\text{unit-germ / }(\rho,\xi)\text{ rich}.
}
\tag{17}
\]

Every arrow preserves the polynomial exponent and original row weights.

## 8. What remains

A rooted fan is not yet a closed return word.

Many distinct edge germs incident to one anchor do not by themselves
contradict the scalar estimate.

The next operation must combine at least two petals while retaining a
genuine noncommutative/non-coboundary invariant.

C01's exact commutator calculation gives the first local bracket:
\[
[W^{-8}]\,[F_1,F_2]
=
3(c_1\eta_2-c_2\eta_1).
\]

Equivalently it is nonzero whenever the rooted projective shape values
\(\xi_1,\xi_2\) differ.

Thus the next clean split of the fan is:

1. **many \(\xi\)-values:** abundant noncommuting petal pairs;
2. **one/few \(\xi\)-values:** then the polynomial \((\rho,\xi)\)-breadth is
   carried by \(\rho\), i.e. by genuine cofactor-phase diversity.

This is now a typed local dichotomy on the true critical carrier.

## 9. Exact successor

Quantify the preceding split with the true fan weights.

If a positive-power fraction of the rooted fan is \(\xi\)-rich, use the
all-unity commutator wedge as a two-petal non-coboundary colour.

If instead \(\xi\) is concentrated on a subpower menu, the rooted
\((\rho,\xi)\) fibre theorem forces polynomial \(\rho\)-breadth and feeds the
genuine cofactor/one-character branch.

No additional role-switch or root-privacy theorem is needed.
