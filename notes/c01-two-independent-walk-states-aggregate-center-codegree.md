# C01 checkpoint — two independent physical walk states have subpower aggregate center codegree

**Status: PROVED generic aggregate-center theorem matching C08 checkpoint 30.
Scalar eighth remains OPEN at the weighted HBL insertion / exceptional-locus step.**

C08 checkpoint 30 correctly proves that the C02 cross-code is an HBL
coordinate, not a free Hilbert direct sum.  It identifies the right
replacement target:

> fix two independent outer/code states, each imposing its own genuine
> physical two-port relation on the same center; prove that the number of
> compatible centers is \(M^{o(1)}\), outside a controlled resonance menu.

This checkpoint proves exactly that generic theorem.

Work with the depressed cubic
\[
P_\kappa(U)=U^3+\kappa U.
\]

Write the two source ports of one full center as
\[
c_1=(X,X-j_1),\qquad c_2=(X,X-j_2).
\]

Fix a first physical outer state with target chords
\[
d_1=(A,v),\qquad d_2=(B,w)
\]
and define its genuine two-port label
\[
Z_1=-\zeta(c_1,d_1)+\zeta(c_2,d_2),
\qquad
Q_1=\frac{\theta(c_2,d_2)}{\theta(c_1,d_1)}.
\tag{1}
\]

Fix an independent second outer state with target chords
\[
d'_1=(C,v'),\qquad d'_2=(D,w')
\]
and define
\[
Z_2=-\zeta(c_1,d'_1)+\zeta(c_2,d'_2),
\qquad
Q_2=\frac{\theta(c_2,d'_2)}{\theta(c_1,d'_1)}.
\tag{2}
\]

Then for every fixed rational \(\kappa\), the map
\[
\boxed{
(X,j_1,j_2)
\longmapsto
(Z_1,Q_1,Z_2,Q_2)
}
\tag{3}
\]
has generic rank three.

In fact the three-coordinate submap
\[
\boxed{
(X,j_1,j_2)\longmapsto(Z_1,Q_1,Z_2)
}
\tag{4}
\]
already has generic rank three for every fixed rational cubic.

Consequently, away from one explicit bounded-degree critical locus,
\[
\boxed{
\text{two full target-chord states}
+
(Z_1,Q_1,Z_2,Q_2)
\text{ fixed}
\Longrightarrow
O_P(1)
\text{ center source triples }(X,j_1,j_2).
}
\tag{5}
\]

Restoring the fourth center root from the original fixed exact nonzero level
and the finite role/provenance data gives
\[
\boxed{
\#\{\text{physical centers compatible with two independent outer/walk
states}\}
\le M^{o(1)}.
}
\tag{6}
\]

All C02 cross-code, endpoint-disjoint, first-prime, exact-lift and role
constraints only thin this fibre.  Thus (6) is precisely the aggregate
common-neighbor theorem requested by C08, without making the cross-code
orthogonal.

---

## 1. Physical labels

For a source chord
\[
c=(X,X-j)
\]
and target chord
\[
d=(T,u),
\]
put
\[
r=T-u.
\]

The genuine voltage is
\[
\zeta(c,d)
=
\left[
P_\kappa(X)-P_\kappa(X-j)-P_\kappa(T)+P_\kappa(u)
\right]\frac r{j-r}.
\tag{7}
\]

With
\[
Q_\kappa(a,b)=a^2+ab+b^2+\kappa,
\]
the actual quotient phase is
\[
\theta(c,d)=\lambda(c,d)/\mu(c,d),
\tag{8}
\]
where
\[
\lambda(c,d)
=
\frac{Q_\kappa(T,u)}{Q_\kappa(X,X-j)}-\frac rj,
\tag{9}
\]
\[
\mu(c,d)
=
\frac{Q_\kappa(u,X-j)}{Q_\kappa(T,X)}
-\frac{u-(X-j)}{T-X}.
\tag{10}
\]

The live chart deletes exactly the zero denominators and zero/nonconstant
phase exceptions already handled by C02/C07.

For fixed target chords, all four coordinates in (3) are therefore
bounded-degree rational functions of
\[
(X,j_1,j_2).
\]

---

## 2. A three-by-three Jacobian already suffices

Set
\[
\mathfrak A_\kappa
=
\det
\frac{\partial(Z_1,Q_1,Z_2)}
{\partial(X,j_1,j_2)}.
\tag{11}
\]

If \(\mathfrak A_\kappa\ne0\), then (4) is locally finite and so is the
stronger four-coordinate map (3).

Two exact target specializations prove that the cleared numerator of
\(\mathfrak A_\kappa\) is nonzero for every fixed rational \(\kappa\).

### Specialization I

Take
\[
(X,j_1,j_2,A,B,v,w,C,D,v',w')
=
(5,2,3,11,13,7,9,17,19,12,14).
\tag{12}
\]

Then
\[
\boxed{
\mathfrak A_\kappa
=
-\frac{
10N_1(\kappa)
}{
27(\kappa-989)^2(\kappa-149)^2
(\kappa+39)^2(\kappa+201)^2
},
}
\tag{13}
\]
where
\[
\begin{aligned}
N_1(T)={}&
754393T^8
-1287588332T^7
+149673978588T^6\\
&+360584227168540T^5
+443741479475710T^4\\
&-5106639881645252724T^3
+53771647643119352844T^2\\
&+71798035492111557077316T
-834457978122727295820735.
\end{aligned}
\tag{14}
\]

### Specialization II

Take
\[
(X,j_1,j_2,A,B,v,w,C,D,v',w')
=
(4,1,2,9,12,6,8,15,18,10,13).
\tag{15}
\]

Then
\[
\boxed{
\mathfrak A_\kappa
=
-\frac{
3N_2(\kappa)
}{
40(\kappa-288)^2(\kappa-30)^2
(\kappa+28)^2(\kappa+133)^2
},
}
\tag{16}
\]
where
\[
\begin{aligned}
N_2(T)={}&
482743T^8
-100565086T^7
-50870093621T^6\\
&+6330281001172T^5
+1198169081554644T^4\\
&+7964651263002352T^3
-1935724262566858752T^2\\
&+30929745942776633344T
+93482726024423178240.
\end{aligned}
\tag{17}
\]

Exact Euclidean division gives
\[
\boxed{
\gcd_{\mathbf Q[T]}(N_1,N_2)=1.
}
\tag{18}
\]

The denominator root sets are
\[
\{989,149,-39,-201\},
\qquad
\{288,30,-28,-133\}.
\tag{19}
\]
They are disjoint.

At the first set of bad values, the second numerator is respectively
\[
\begin{array}{c|r}
989&-924982122807337588654885802676\\
149&-1320569338671633255882516\\
-39&7474004110524917559852\\
-201&3016908534923859385326384
\end{array}
\tag{20}
\]
and at the second set of bad values, the first numerator is
\[
\begin{array}{c|r}
288&-5293250080435414368032831370\\
30&-12392013677643929696103450\\
-28&26963882955619841301528150\\
-133&104353741709530636658227200.
\end{array}
\tag{21}
\]

Thus for every rational \(\kappa_0\), at least one live specialization has
nonzero Jacobian.  Therefore
\[
\boxed{
\mathfrak A_{\kappa}\not\equiv0
}
\tag{22}
\]
for every fixed rational cubic.

---

## 3. Generic finite center fibre

On
\[
\mathfrak A_\kappa\ne0,
\]
the three equations
\[
Z_1=z_1,\qquad Q_1=q_1,\qquad Z_2=z_2
\tag{23}
\]
already have zero-dimensional fibre in
\[
(X,j_1,j_2).
\]

All equations have fixed bounded degree after denominators are cleared, so
Bézout gives
\[
\boxed{
\#\{(X,j_1,j_2)\}=O_P(1)
}
\tag{24}
\]
on the generic live locus.

The additional equation
\[
Q_2=q_2
\]
only deletes candidates.

Once the source triple is fixed, the fourth center root \(X_2\) is recovered
from the original exact level \(t\):
\[
P_\kappa(X_2)
=
t-P_\kappa(X)
+P_\kappa(X-j_1)+P_\kappa(X-j_2).
\tag{25}
\]
Thus it has at most three residue values.

Finite port roles, original row colours, exact lifts and fixed-\(t\)
physical provenance change the residue bound only by \(M^{o(1)}\).

This proves (6).

---

## 4. Cross-code may remain as an HBL decoration

C08 checkpoint 30 retains two outer/code states
\[
\mathfrak a,\qquad\mathfrak b.
\]

Each state contains at least the physical target chords / boundary-role data
used above, and its C02 exact codes only impose additional restrictions.

Therefore
\[
\boxed{
\#\{r:
r\text{ is compatible with both }\mathfrak a,\mathfrak b
\}
\le M^{o(1)}
}
\tag{26}
\]
outside the critical locus (22).

No orthogonal sum over the cross-code is taken.

The code remains a deterministic HBL coordinate exactly as required by C08.

---

## 5. Exceptional resonance locus

Every positive-dimensional aggregate center fibre lies in
\[
\boxed{
\mathfrak A_\kappa=0.
}
\tag{27}
\]

This is a bounded-degree algebraic hypersurface in the center source
variables, with coefficients depending on the two fixed physical outer
states.

The theorem does not delete this locus silently.

The next arithmetic task is to show that the actual fixed-\(t\) root-set
center mass on (27) is either:

1. \(M^{o(1)}\)-thin for every pair of outer states; or
2. forced into one of the already-classified pole/alignment/shared-root
   lanes.

That exceptional-locus analysis is now the only local obstruction to the
aggregate center codegree.

---

## 6. Weighted HBL consequence to target

Let \(w(r)\) denote the true center weight inherited from the original
reciprocal rows.

Equation (26) is exactly the missing common-neighbor input for a
Kővári--Sós--Turán / Schur / HBL estimate on the two-port center incidence
hypergraph.

The intended use is:

- keep both outer/code states as ordinary deterministic coordinates;
- keep the center record as the genuine common variable;
- use (26) to bound pairwise center codegree;
- never replace the cross-code by a Hilbert direct sum.

This is compatible with the exact positive kernel
\[
M(a,b)
=
\sum_r\sum_{\sigma\ne\tau}
L_{r,\sigma}(a)R_{r,\tau}(b)
\]
from C08 checkpoint 30.

If the exceptional locus (27) is paid, the simultaneous-center pencil
sharpness model is no longer admissible: two independent physical outer
states cannot share polynomially many centers.

---

## 7. Successor

There are now two concrete steps.

1. **Exceptional geometry:** classify the critical locus
   \(\mathfrak A_\kappa=0\) under the live fixed-\(t\) and endpoint-disjoint
   constraints; stress-test it against the C02 alignment/pole families.

2. **Weighted HBL insertion:** derive the exact center-incidence norm bound
   from (26) with the original \(m_r^2\) / reciprocal-row weights and insert
   it into the averaged Schatten-fourth quantity.

No further pointwise companion-fibre theorem is required.

No global STATUS.md or HANDOFF.md edit is made.
