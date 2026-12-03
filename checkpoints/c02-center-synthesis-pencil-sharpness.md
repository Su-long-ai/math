# C02 checkpoint — center synthesis can lose one factor n even at uniform boundary load

Issue: #23
Branch: research/c02-projected-fiber-energy
Status: PROVED abstract sharpness / typing obstruction. No physical counterexample is claimed.

The near-uniform two-port walk theorem gives a genuine center-retained collision saving of order n^{-2}. The new one-port cross-center curve theorem gives an n-scale codegree improvement on each physical port.

It is tempting to multiply these facts abstractly through X D Y.

That is not valid.

There is a simple center/boundary model with:
- uniform record weights,
- uniform boundary-root marginals,
- center-retained n^{-2} label collision,
- pairwise fixed-boundary source-curve codegree O(1),
but after center synthesis the label collision loses one factor n.

The remaining obstruction is a simultaneous two-port pencil of n centers through one boundary-pair/label cell.

## 1. Parameters

Let there be n physical boundary roots arranged cyclically.

Choose n ordered boundary pairs

beta_k=(k,k+1),  k mod n.

Thus every physical root occurs in exactly two selected boundary pairs.

Take

R=n^2

center states, split into n groups

C_k

of size n.

Give every walk atom the same weight w.

For every center r in C_k, create one retained two-port walk W_r with:
- ordered boundary beta_k;
- the same walk label ell_k=(Z_k,Q_k) for all r in C_k.

Take the ell_k distinct across k.

No other walk atoms are present.

## 2. Boundary-root load is perfectly uniform

There are n walks through each boundary pair beta_k.

Every physical root belongs to exactly two beta_k's.

Hence every boundary root supports exactly 2n walk incidences.

Thus the boundary-root marginal is completely uniform. Any positive root-load statistic formed only from first moments is at its Cauchy-minimal scale, up to constants.

So the coherence below is not caused by one heavy boundary root.

## 3. Center-retained walk-label collision has the desired n^{-2} saving

Retain the full center in the cell label:

(r,beta,ell).

Every such cell contains exactly one atom of weight w.

Therefore

C_ret
=
sum_{r,beta,ell} mu_{r,beta}(ell)^2
=
n^2 w^2.

The total walk mass is

P=n^2 w.

Hence

boxed:
C_ret/P^2 = n^{-2}.

This exactly matches the physical p^{-1} saving from the near-uniform C02 walk-label theorem.

## 4. Center synthesis loses one factor n

Now forget the center while retaining the actual boundary pair and walk label.

For each k the cell

(beta_k,ell_k)

contains n centers, so its mass is

n w.

There are n such cells.

Therefore the synthesized collision is

C_syn
=
n (n w)^2
=
n^3 w^2.

Relative to total mass,

boxed:
C_syn/P^2 = n^{-1}.

Thus center synthesis has lost exactly one factor n.

The full center-retained n^{-2} saving does not survive automatically.

## 5. One-port fixed-boundary curve codegree does not rule out the model

At one boundary root, the n centers in a group may be represented by n distinct source label curves all passing through one common physical label point.

Any two such curves intersect in only that one point.

Therefore:
- pairwise curve intersection is O(1);
- pairwise row codegree is O(1) at that boundary;
- no two curves share a component.

This is fully compatible with the one-port C02/C07 Bezout theorem.

The obstruction is a high column degree / pencil:
many source curves through one common label point.

So a K_{2,C}-type codegree theorem cannot by itself prevent the n-fold center synthesis loss.

## 6. The same model can be made symmetric on both ports

Assign to every center in C_k:
- one common left-port boundary/label point;
- one common right-port boundary/label point.

For each port separately, distinct source curves may still meet only at that selected point.

Thus both one-port curve families satisfy the O(1) pairwise-intersection theorem, while the same n centers form a simultaneous two-port pencil.

Therefore the two one-port n-scale Gram improvements are not abstractly independent. They cannot simply be multiplied across D without an additional theorem excluding or paying the simultaneous pencil.

## 7. Relation to the near-uniform B,J split

The model is intentionally only an operator/support sharpness example, not a genuine cubic root construction.

Nevertheless it captures the exact information retained by:
- near-uniform boundary first moments;
- center-retained L2 walk-label collision;
- pairwise fixed-boundary curve codegree.

All three can hold while one n factor is lost at synthesis.

Hence any proof of the final p^{-1}=n^{-2} gain needs one genuinely new physical input beyond these facts.

## 8. Exact residual

The obstruction may be stated as:

> many full center records r share one ordered boundary pair (a,b) and one physical two-port walk label (Z,Q), even though for each port separately their source label curves are distinct and pairwise meet only at the chosen label point.

Call this a simultaneous two-port center pencil.

A linear-size pencil is not excluded by Bezout and is consistent with the known matching boundary philosophy.

The next theorem must show one of:
1. a simultaneous pencil of size n^{1+eta} is impossible;
2. n many linear pencils cannot coexist on the same n-root support without spending B concentration / harmonic-row mass;
3. the exact cross-code / fixed-t center geometry forces a nonconstant extra invariant along the pencil and hence cancellation.

## 9. Consequence for current operator typing

The one-port cross-center codegree theorem remains valid and useful.

What fails is only the abstract implication

(one-port n^{-1}) x (one-port n^{-1})
=> two-port n^{-2}

without controlling simultaneous column pencils.

So the next operator should not be another Schur rearrangement.

It should measure the maximum weighted simultaneous two-port pencil load

Pi(a,b,Z,Q)
=
sum_{r: exists walk from r with boundary (a,b), label (Z,Q)}
m_r^2 * (relevant outer-record mass),

or an equivalent dyadic center multiplicity.

If Pi is sublinear by a fixed power, the two port gains multiply.
If Pi can be linear, its physical structure is the exact remaining inverse problem.
