# B03 checkpoint 04 — exact turn vector decodes any fixed-length clean path

**Status: PROVED exact physical fibre bound.**

The three-edge decoder used in checkpoint 03 extends to every fixed path length (kge3): once all consecutive exact turn increments are fixed, the whole physical path has only (M^{o(1)}) lifts. No graph anchor or absolute midpoint label has to be fixed.

This closes one scope issue for the new A05 common-boundary theta. Each theta arm has a near-injective exact turn-vector label.

## 1. Setup

Let (Pinmathbf Z[X]) be the fixed cubic, restricted to the retained positive tail on which (P) is injective. Let
[
e_i=(X_{i-1},X_i,c_i,d_i),
qquad i=1,ldots,k,
]
be a traversal-labelled clean physical path of fixed length (kge3), with signed exact edge levels
[
P(X_{i-1})-P(X_i)-P(c_i)+P(d_i)=t_i,
qquad t_iin{t,-t},quad t
e0.
	ag{1}
]
All physical roots appearing in the path are distinct.

For consecutive edges define the exact turns
[
oxed{
D_i=P(d_i)-P(c_{i+1}),
qquad i=1,ldots,k-1.
}
	ag{2}
]
On the current A05 clean cycle/path support these are nonzero; in the prescribed-turn construction they are also (p)-units and can carry an auxiliary modulus.

Use the standard binary cubic-difference bound
[
#{(u,v)in A^2:P(u)-P(v)=D}le M^{o(1)}
	ag{3}
]
uniformly for every fixed nonzero integer (D) of polynomial height.

## 2. Decode all inner companion pairs

Fix the signed levels (t_i) and the exact vector
[
(D_1,ldots,D_{k-1}).
]
For each (i), equation (2) and (3) leave only (M^{o(1)}) possibilities for the ordered pair
[
(d_i,c_{i+1}).
]
Because (k) is fixed, all
[
d_1,ldots,d_{k-1},qquad
c_2,ldots,c_k
]
are therefore recovered with total multiplicity (M^{o(1)}).

## 3. Decode the internal graph path

For every middle edge (2le ile k-1), its two companions (c_i,d_i) are now known. Equation (1) fixes the graph-edge score
[
G_i
:=P(X_{i-1})-P(X_i)
=t_i+P(c_i)-P(d_i).
	ag{4}
]
This integer is nonzero: otherwise injectivity of (P) would give
(X_{i-1}=X_i), contradicting cleanliness.

Hence (3) gives only (M^{o(1)}) choices for each ordered graph pair
[
(X_{i-1},X_i),qquad 2le ile k-1.
]
Requiring the adjacent pairs to share the same graph vertices only reduces the count. Thus the entire internal graph string
[
X_1,ldots,X_{k-1}
]
has (M^{o(1)}) possibilities.

## 4. Decode the two boundary edges

For the first edge, (X_1,d_1) are known. Rearranging (1),
[
P(X_0)-P(c_1)
=t_1+P(X_1)-P(d_1)=:L_0.
	ag{5}
]
Again (L_0
e0), because (L_0=0) would imply
(X_0=c_1) by injectivity, forbidden on a clean path. Therefore
((X_0,c_1)) has only (M^{o(1)}) possibilities.

For the last edge, (X_{k-1},c_k) are known and
[
P(d_k)-P(X_k)
=t_k-P(X_{k-1})+P(c_k)=:L_k.
	ag{6}
]
The value is nonzero because (d_k
e X_k). Hence
((d_k,X_k)) also has only (M^{o(1)}) possibilities.

Combining the fixed number of divisor fibres proves

[
oxed{
#{	ext{clean length-}k	ext{ physical paths with fixed }
(t_i)_{i=1}^k, (D_i)_{i=1}^{k-1}}
le M^{o(1)}.
}
	ag{7}
]

No endpoint, midpoint, row, or absolute (Sigma)-label is needed for this fibre bound.

## 5. Why (kge3) matters

For (k=2), fixing the single turn (D_1) recovers
((d_1,c_2)), but the common graph root (X_1) remains free before the two boundary equations are completed. The direct argument gives only an (O(nM^{o(1)})) bound.

The first genuinely self-locking case is (k=3), exactly the decoder already used by B03/B07. Checkpoint 04 shows that no new power loss appears for longer fixed arms.

## 6. Interfaces

### A05 polynomial common-boundary theta

The new A05 theta has
[
L=n^{chi+o(1)}
]
pairwise internally root-private arms of one fixed length (k), all in the same exact ((p,t,T,eta)) cell. Equation (7) implies that these arms realize at least
[
oxed{n^{chi-o(1)}}
]
distinct exact turn vectors.

Thus the common-boundary family is not merely a graph multiplicity phenomenon: it carries polynomially many genuinely different exact arithmetic path codes.

### B04 exact path holonomy

For each arm, the physical B04 path map and its exact all-unity voltage are determined once the path itself is fixed. Therefore one exact turn vector supports only (M^{o(1)}) possible path maps/voltages.

This direction is one-way: many distinct turn vectors need not imply many distinct voltages. A separate fibre or hypersurface argument is still required for that conclusion.

### B07 weighted external paths

Checkpoint 11's (n^{1+gamma-o(1)}) external paths already used the (k=3) instance. Equation (7) allows the same near-injectivity for any fixed longer external path chosen from a packed cycle.

## 7. Next

Combine the near-injective exact turn vector with checkpoint 03's modular
[
(D_i,Q_i)
]
hypersurface avoidance.

The next sharp target is: for one exact path invariant (J) (begin with B04's all-unity voltage), show that the equation (J=lambda) pulls back to a **nonzero** bounded-degree condition on a bounded number of turn coordinates on every nonexceptional common-boundary component. Then the theta's polynomially many exact turn vectors can be converted into polynomially many invariant values.

No such invariant-fibre theorem or scalar-eighth closure is claimed here.
