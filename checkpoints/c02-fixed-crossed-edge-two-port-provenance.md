# C02 checkpoint — fixed physical crossed edge has only subpower two-port provenance

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED bounded-charge role-switch theorem. Scalar eighth remains OPEN.

C02 checkpoint 23 maps one ordered endpoint-disjoint Cartesian atom
\[
(r,s)
\]
from a genuine fixed-\((p,t_0)\) cell to a deterministic crossed B04 edge.
C03 checkpoint 35 correctly warns that a later common-boundary graph theta
must not be identified with a chord-transition matrix rectangle.

The present checkpoint isolates a different issue:

> does the two-port role-switch itself create a large forward copy map from
> original covariance atoms to one physical crossed edge?

It does not.

For a fixed physical crossed edge, the original center record and the
original outer record are each recovered up to \(M^{o(1)}\) choices by one
binary cubic-difference fibre.  Thus the role-switch is bounded-charge.
Any large prefix load appearing later is genuine path extension/reuse, not
hidden provenance multiplicity of the active physical edge.

## 1. Fixed-\(t_0\) record cell

Work in the same cell as C04 checkpoint 12 and C02 checkpoint 23.

Every retained original record has exact level
\[
P(x_1)+P(x_2)-P(y_1)-P(y_2)=t_0,
\qquad t_0\ne0.
\tag{1}
\]

After one fixed finite role choice, a center record is written
\[
r=(x,x_2;\,y_1,y_2).
\tag{2}
\]
The two source ports are
\[
\pi_1(r)=(x,y_1),
\qquad
\pi_2(r)=(x,y_2).
\tag{3}
\]

For one neighbor record
\[
s=(a,a_2;\,v,v_2)
\tag{4}
\]
in the selected roles, the deterministic two-port map chooses one
positive-negative outer chord
\[
d=(a,v)
\]
and forms the physical crossed B04 transition
\[
\boxed{
e=(D,C,A,B)=(x,a,v,y_i)
}
\tag{5}
\]
for one port \(i\in\{1,2\}\).

All role choices are from an absolute finite menu.

## 2. Fixing the crossed edge fixes the center port and outer chord

Fix the **physical ordered edge**
\[
e=(x,a,v,y).
\tag{6}
\]

If (6) arises from port \(i\), then necessarily
\[
\pi_i(r)=(x,y)
\tag{7}
\]
and the selected outer chord is
\[
d=(a,v).
\tag{8}
\]

Thus the only missing roots of the center record are one positive root and
the unused negative root; the only missing roots of the outer record are
the complementary positive/negative pair.

## 3. Center-record completion is a fixed nonzero cubic-difference fibre

Assume for definiteness that \(i=1\), so
\[
r=(x,x_2;\,y,y_2).
\]
Equation (1) gives
\[
\boxed{
P(x_2)-P(y_2)
=
t_0-P(x)+P(y)
=:L_r.
}
\tag{9}
\]

If \(L_r=0\), then on the retained monotone/injective physical tail
\[
x_2=y_2,
\]
contradicting the four-distinct record condition.  Hence every actual
completion has
\[
L_r\ne0.
\]

For a fixed nonzero integer \(L\), the binary cubic-difference equation
\[
P(u)-P(v)=L
\tag{10}
\]
has only
\[
M^{o(1)}
\]
ordered physical solutions: \(u-v\) divides a fixed polynomial-height
integer after the standard cubic factorization, and each fixed difference
leaves a quadratic equation.

Therefore
\[
\boxed{
\#\{r:\text{fixed }t_0,\ \pi_i(r)=(x,y)\}
\le M^{o(1)}.
}
\tag{11}
\]

The same argument applies to port 2.

## 4. Outer-record completion is independently subpower

The outer record (4) satisfies
\[
P(a)+P(a_2)-P(v)-P(v_2)=t_0.
\]
Hence
\[
\boxed{
P(a_2)-P(v_2)
=
t_0-P(a)+P(v)
=:L_s.
}
\tag{12}
\]

Again \(L_s=0\) would force
\[
a_2=v_2
\]
on the retained injective tail, forbidden by four-distinctness.  Thus
\(L_s\ne0\), and the same binary cubic-difference theorem gives
\[
\boxed{
\#\{s:\text{fixed }t_0,\text{ selected chord }(a,v)\}
\le M^{o(1)}.
}
\tag{13}
\]

The deterministic chord-selection rule from checkpoint 23 only deletes
candidates, so it does not enlarge this fibre.

## 5. Bounded-charge provenance theorem

Combining (11), (13), and the absolute finite role menu,
\[
\boxed{
\#\{(r,s,i):
\text{the two-port map sends }(r,s,i)\text{ to fixed }e\}
\le M^{o(1)}.
}
\tag{14}
\]

This remains true after imposing:
- original row colors;
- endpoint-disjointness;
- C02/A02/B03 exact codes;
- first-prime provenance;
- the random/deterministic port split;
- any additional support restriction.

Those conditions only delete preimages.

## 6. Exact reciprocal-row weights are also bounded-charge

Suppose the center and neighbor rows are restricted to one dyadic block
\[
N_{g(r)}\asymp G,
\qquad
N_{g(s)}\asymp H.
\tag{15}
\]

Each original ordered atom \((r,s)\) has the exact positive row weight
\[
\frac1{N_{g(r)}N_{g(s)}}.
\tag{16}
\]

Therefore (14) implies
\[
\boxed{
\sum_{\substack{(r,s,i)\mapsto e\\
N_{g(r)}\asymp G,\ N_{g(s)}\asymp H}}
\frac1{N_{g(r)}N_{g(s)}}
\le
\frac{M^{o(1)}}{GH}.
}
\tag{17}
\]

Without a dyadic restriction one still has the literal finite sum over only
\(M^{o(1)}\) row pairs; no crossed-row population is substituted for an
original row size.

At the normalized record-amplitude level
\[
b(q)=\frac1{n^2N_{g(q)}},
\]
the same statement gives subpower charge for the squared atom mass
\[
b(r)b(s)=\frac1{n^4N_{g(r)}N_{g(s)}}.
\tag{18}
\]

## 7. Consequence for the current prefix-load frontier

C01's prefix-load dichotomy studies a later quantity:
one physical crossed edge may belong to many different common-boundary
four-edge words.

Equation (14) shows that this later high load **cannot** be blamed on many
different original atom encodings of the same crossed edge.

Once a physical edge \(e\) is fixed, only \(M^{o(1)}\) choices of its:
- original center record,
- original outer neighbor,
- port role

survive.

Thus a high-load fixed-edge book must come from genuine variation in:
1. the **other** neighbor extending the fixed center record to a length-two
   walk; and/or
2. the second common-boundary walk completing the four-edge word.

This cleanly separates the remaining obstruction from the already-paid
role-switch multiplicity.

## 8. Relation to C03 checkpoint 35

C03 checkpoint 35 refutes a direct identification
\[
\text{graph-root theta}
=
\text{chord-transition }S_4\text{ rectangle}.
\]

The present theorem does not attempt that false realignment.

Instead it proves that choosing **one active physical transition** in the
theta word and pulling it back to the original fixed-\(t_0\) atom costs
only \(M^{o(1)}\).

Therefore C03's still-valid Hilbert-valued one-edge transform has no hidden
two-port copy loss at the active edge itself.  The sole new multiplicity on
its right-hand side is the genuine number of prefixes/extensions containing
that edge.

## 9. Successor

Attack that genuine extension load directly.

For a fixed provenance \((r,s,i)\), the remaining first-walk mass is
\[
\frac1{N_{g(r)}^2N_{g(s)}}
\sum_{\substack{u\text{ neighbor of }r\\
\text{opposite port}}}
\frac1{N_{g(u)}}.
\tag{19}
\]

So a high physical-edge book forces either:
- a large reciprocal-row neighbor load \(L(r)\) at one of only
  \(M^{o(1)}\) center records; or
- a large common-boundary partner bucket after the other neighbor is fixed.

This is the correct next weighted dichotomy.  A positive estimate that
simply replaces the last sum by the original covariance is circular; any
gain must use the broad exact code / voltage / phase structure already
attached to those extensions.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
