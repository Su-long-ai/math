# C02 checkpoint — reciprocal-row weighted short theta retains voltage diversity

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED weight-preserving selector-retention theorem. Scalar eighth remains OPEN.

This strengthens
\`checkpoints/c02-direct-chord-state-theta-voltage-retention.md\`.

The preceding checkpoint extracted
\[
L\gg N/n
\]
pairwise-private, pairwise-voltage-distinct common-boundary arms from an
unweighted chord carrier of size \(N\).

On the actual C08 hard level the stronger input is the reciprocal-row chord
measure from
\`checkpoints/c02-weighted-multilevel-voltage-diversity.md\`:
\[
m(c)
=
\frac1{N_{g(c)}}
\#\{c':(c,c')\text{ is an exact-}t\text{ record}\},
\tag{1}
\]
with
\[
\mu:=\sum_c m(c)=A_t,
\qquad
m(c)\le D=M^{o(1)}.
\tag{2}
\]

The hard level satisfies
\[
\mu\ge n^{1+\delta-o(1)}.
\tag{3}
\]

This checkpoint proves that the direct chord-state theta can be chosen while
retaining
\[
\boxed{\gg \mu/(Dn)}
\]
arms and, more importantly, an independent arm class carrying total original
reciprocal-row mass
\[
\boxed{\gg \mu/n}.
\]

Thus the voltage selector does not consume the row normalization.

## 1. Weighted local bucket bounds

The weighted voltage checkpoint already proves:

- one fixed physical endpoint:
  \[
  \sum_{c:x\in V(c)}m(c)\le 2Dn;
  \tag{4}
  \]
- one fixed gap:
  \[
  \sum_{c:J(c)=J_0}m(c)\le Dn;
  \tag{5}
  \]
- one fixed exact score:
  \[
  \sum_{c:W(c)=W_0}m(c)\le D^2.
  \tag{6}
  \]

It also proves the fixed-pair/fixed-voltage physical fibre
\[
\#\{c:
\mathcal H(c_1,c_2,c)=H_0\}\le 4n.
\tag{7}
\]

Using \(m(c)\le D\),
\[
\boxed{
\sum_{\mathcal H(c_1,c_2,c)=H_0}m(c)
\le 4Dn.
}
\tag{8}
\]

All estimates remain valid after the live endpoint-disjoint / row / exact
selector restrictions.

## 2. Choose two weighted-clean boundary chords

Choose any chord \(c_1\) with positive mass.

The total mass of chords which

- share either endpoint with \(c_1\);
- have the same gap as \(c_1\); or
- have the same exact score as \(c_1\)

is
\[
O(Dn)+O(D^2)=n^{1+o(1)}.
\tag{9}
\]

By (3), this is \(o(\mu)\).  Hence choose a second positive-mass chord
\(c_2\) outside these buckets.

Then
\[
V(c_1)\cap V(c_2)=\varnothing,
\quad
J_1\ne J_2,
\quad
W_1\ne W_2.
\tag{10}
\]

Delete from the remaining carrier every chord which is not clean relative
to either boundary chord in the same sense.

The surviving internal-chord set \(\mathcal C_0\) has weighted mass
\[
\boxed{
\mu_0:=\sum_{c\in\mathcal C_0}m(c)
=
\mu-O(Dn)
=
(1-o(1))\mu.
}
\tag{11}
\]

Every \(c\in\mathcal C_0\) gives the genuine common-full-boundary arm
\[
\mathcal P_c:\quad c_2\to c\to c_1
\tag{12}
\]
from the previous checkpoint.

Its oriented exact multi-level voltage is
\[
\mathcal V_{\rm arm}(c)
=
\Phi(c_1,c_2)-\mathcal H(c_1,c_2,c).
\tag{13}
\]

Therefore one prescribed arm-voltage value has the same physical fibre as
one prescribed \(\mathcal H\)-value and hence at most \(4n\) internal chords.

## 3. The arm-conflict graph has maximum degree \(O(n)\)

Put a graph on \(\mathcal C_0\).  Join \(c\ne c'\) when

1. \(c,c'\) share a physical endpoint; or
2. \(\mathcal V_{\rm arm}(c)=\mathcal V_{\rm arm}(c')\).

For one oriented chord \(c=(X,Y)\), all chords sharing \(X\) or \(Y\), in
either endpoint role, number at most
\[
4n.
\tag{14}
\]

By the fixed-voltage fibre,
its equal-voltage class has at most
\[
4n.
\tag{15}
\]

Hence
\[
\boxed{
\Delta_{\rm conf}\le 8n+O(1).
}
\tag{16}
\]

This is a **cardinality** degree bound, not merely a weighted-degree bound.
It is therefore strong enough to preserve positive reciprocal-row mass under
proper coloring.

## 4. A single independent color keeps \(\mu/n\) row mass

Greedily color the conflict graph with at most
\[
8n+1
\tag{17}
\]
colors.

Because the color classes partition \(\mathcal C_0\), one class
\(\mathcal A\) satisfies
\[
\boxed{
\sum_{c\in\mathcal A}m(c)
\ge
\frac{\mu_0}{8n+1}
=
\frac{\mu}{n^{1+o(1)}}.
}
\tag{18}
\]

Inside \(\mathcal A\):

- all internal chord root sets are pairwise disjoint;
- all exact arm voltages are pairwise distinct.

Since \(m(c)\le D\),
\[
\boxed{
|\mathcal A|
\ge
\frac{\mu_0}{D(8n+1)}
=
\frac{\mu}{Dn^{1+o(1)}}.
}
\tag{19}
\]

At most one member has zero arm voltage.  Delete it.

For the C08 hard level (3),
\[
\boxed{
\sum_{c\in\mathcal A}m(c)
\ge
n^{\delta-o(1)},
\qquad
|\mathcal A|
\ge
n^{\delta-o(1)}.
}
\tag{20}
\]

Thus both the number of arms and their original reciprocal-row mass are
polynomial.

## 5. The retained object

The family
\[
\{\mathcal P_c:c\in\mathcal A\}
\]
is a length-two chord-state
\[
\theta_{2,L},
\qquad
L=|\mathcal A|,
\]
with:

1. the same two **full physical boundary chords** \(c_2,c_1\);
2. pairwise disjoint internal full chords;
3. pairwise distinct nonzero exact multi-level arm voltages;
4. total inherited first-chord reciprocal-row mass
   \[
   \sum_{c\in\mathcal A}m(c)\ge n^{\delta-o(1)};
   \]
5. every original row color / exact level / primitive determinant /
   lifted-shift decoration still available.

For any two distinct arms \(c,c'\),
their closed two-arm return word has
\[
\mathcal V_{\rm return}
=
\mathcal V_{\rm arm}(c)-\mathcal V_{\rm arm}(c')
\ne0.
\tag{21}
\]

So the whole retained theta lies in the genuine nonzero-return branch.

## 6. Why this is stronger than weighted global voltage support

The earlier weighted theorem only guaranteed that the whole hard-level
measure sees
\[
n^{\delta-o(1)}
\]
different voltage values.

Equation (18) says substantially more:

> after fixing the **same two full boundary chords** and imposing pairwise
> internal root privacy, one can retain polynomial original reciprocal-row
> mass on arms whose voltage values are all different.

Hence no later proof may charge a power loss to:

- choosing common boundaries;
- selecting a short path carrier;
- internal-root privacy;
- or making the arm voltage injective.

All four operations together cost only the explicit factor \(O(n)\), and
the hard-level excess is superlinear by exactly the amount needed to survive
that factor.

## 7. Live successor

The remaining obstruction is signed.

On this weighted short theta, attach to each role-switched transition the
actual physical B09 quotient phase
\[
\nu=\lambda/\mu_{\rm B09}.
\]

The two-edge arm has one physical multiplicative path phase, and the actual
Mellin character compares these phases between arms.

C04's single-character common-boundary closing theorem already gives
subpower fourth-edge completion once a character holonomy is fixed, without
requiring an additive voltage projector.

The next theorem must use the **true scalar coefficients** carried by the
arms in (20) and show that the one-character trace cannot coherently
synthesize the whole polynomial nonzero-voltage family.

No new support, voltage-diversity, selector, or prefix theorem is needed.

No scalar-eighth closure is claimed.
