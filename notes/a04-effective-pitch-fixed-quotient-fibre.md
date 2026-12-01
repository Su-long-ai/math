# A04: effective-pitch refinement of the fixed scalar-quotient fibre

Status: **PROVED.**

The earlier physical rich-fan theorem gave the uniform bound
[
#{V:k_U(V)=k}
ll n^{5/3+o(1)}
]
for one fixed outer pair (U) and one fixed nonzero scalar quotient
[
k=rac{T(U)-T(V)}{p(V)}.
]

That bound used only the worst cubic-root intersection with an arithmetic
progression.  Keeping the actual congruence pitch of the fixed cubic gives
the sharper estimate
[
oxed{
#{V:k_U(V)=k}
ll
n^{1+o(1)}
left(
1+
rac{n^{2/3}|k|^{1/3}}{Q_0(|k|)}
ight),
}
	ag{1}
]
where
[
Q_0(q)
=
prod_{ell^eVert q}
ell^{max(0,lceil(e-v_ell(a))/3ceil)}
	ag{2}
]
for (P(X)=aX^3+cdots).

Thus the old (n^{5/3}) fibre occurs only in the maximally ramified
cube-powerful regime (Q_0(k)asymp |k|^{1/3}).

For squarefree-like quotients the fibre is essentially linear.

## 1. Fixed quotient gives a score progression

Fix
[
U=(u,w),qquad T_U=P(u)+P(w),
]
and a nonzero integer (k).

For every retained neighbor
[
V=(y,z)
]
with quotient (k),
[
T(V)=T_U-kp(V),
qquad
p(V)asymp P_0=n^{2-o(1)}.
]

Ignoring primality only enlarges the set.  Thus all possible (T(V)) lie
in one arithmetic progression
[
mathcal P_{U,k}
=
b+k{0,1,dots,L-1}
	ag{3}
]
with
[
Lll P_0=n^{2+o(1)}.
	ag{4}
]

## 2. Fix one inner root

Fix (yin A).  Then
[
P(z)inmathcal P_{U,k}-P(y).
	ag{5}
]

Every such (z) satisfies one cubic congruence
[
P(z)equiv b_ypmod{|k|}.
]
By the cubic congruence-lane theorem, its integer solutions occupy at most
[
M^{o(1)}
]
residue classes modulo
[
Q_0(|k|).
	ag{6}
]

At the same time the score values in (5) occupy a real interval of length
[
ll |k|L.
]
For a fixed cubic, the preimage in the root coordinate is the union of
(O_P(1)) intervals of total length
[
ll_P
1+(|k|L)^{1/3}.
	ag{7}
]
This is the global cubic-growth bound; turning points only change the fixed
constant number of intervals.

Intersecting (7) with the congruence lanes (6),
[
#{zin[1,M]:
P(z)inmathcal P_{U,k}-P(y)}
ll
M^{o(1)}
left(
1+
rac{(|k|L)^{1/3}}{Q_0(|k|)}
ight).
	ag{8}
]

Summing over the (n) choices of (y),
[
oxed{
#{V:k_U(V)=k}
ll
M^{o(1)}n
left(
1+
rac{(|k|L)^{1/3}}{Q_0(|k|)}
ight).
}
	ag{9}
]

Using (L=n^{2+o(1)}) yields (1).

## 3. Effective cube-free expansion factor

Define
[
oxed{
mathcal E(k)
=
rac{Q_0(|k|)}{|k|^{1/3}}.
}
	ag{10}
]
Then (1) becomes
[
oxed{
#{V:k_U(V)=k}
ll
n^{1+o(1)}
left(
1+rac{n^{2/3}}{mathcal E(k)}
ight).
}
	ag{11}
]

The quantity (mathcal E(k)) measures how far the modulus is from the
worst cubic-power ramification.

Ignoring the finitely many primes dividing the leading coefficient, write
the canonical cube decomposition
[
|k|=r^3s^2t,
]
with (s,t) squarefree and pairwise coprime.  Then, up to fixed coefficient
factors,
[
Q_0(k)=rst
]
and
[
mathcal E(k)
asymp_P
s^{1/3}t^{2/3}.
	ag{12}
]

So (mathcal E(k)) is exactly a cube-free-kernel expansion factor.

## 4. Squarefree quotients have linear physical fibre

If (k) is squarefree, then
[
Q_0(|k|)
gg_P
|k|.
]
Therefore
[
mathcal E(k)
gg_P
|k|^{2/3}.
]

On the genuine rich fan, the previous A04 trimming gives
[
|k|ge n^{1-o(1)}.
]
Hence
[
mathcal E(k)
ge
n^{2/3-o(1)}.
]
Equation (11) gives
[
oxed{
#{V:k_U(V)=k}
le
n^{1+o(1)}
qquad
(k	ext{ squarefree}).
}
	ag{13}
]

More generally the same conclusion holds whenever
[
mathcal E(k)ge n^{2/3-o(1)}.
]

## 5. Support consequence on a physical rich fan

Let a fixed outer row (U_i) have
[
H=n^{2-o(1)}
]
common inner neighbors in a rich fan.

For any threshold (E), restrict to quotient values satisfying
[
mathcal E(k)ge E.
]
Equation (11) gives a per-value fibre at most
[
n^{1+o(1)}
left(1+rac{n^{2/3}}Eight).
]

If this sector itself has (n^{2-o(1)}) neighbors, its quotient support is
at least
[
oxed{
n^{1-o(1)}
left(1+rac{n^{2/3}}Eight)^{-1}.
}
	ag{14}
]

In particular, a near-full squarefree-like sector forces
[
oxed{
n^{1-o(1)}
}
	ag{15}
]
different quotient values on that one row.

This is much stronger than the unconditional
(n^{1/3-o(1)}) row support.

## 6. Strategic split

The physical quotient problem now has a clean local arithmetic dichotomy.

### Expanded cube-free kernel

If
[
mathcal E(k)
]
is large, each fixed quotient has a much smaller physical fibre.  The
squarefree-like endpoint is essentially linear.

### Cube-powerful quotient

The only way to retain the old
[
n^{5/3+o(1)}
]
fixed-(k) fibre is to have
[
Q_0(k)asymp |k|^{1/3},
]
i.e. most of the quotient lies in cube-powerful prime exponents.

Thus the remaining obstruction is no longer “large quotient” in general.
It is specifically a **cube-ramified quotient lift**.

This interfaces directly with A09's two-digit polynomial-quotient
description and with A04's derivative/root-lane ramification notes.
